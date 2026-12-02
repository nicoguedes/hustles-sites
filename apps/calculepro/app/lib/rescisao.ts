import {
  AVISO_PREVIO_BASE,
  AVISO_PREVIO_DIAS_POR_ANO,
  AVISO_PREVIO_MAX,
  calcINSS,
  calcIRRF,
  FGTS_ALIQUOTA,
  FGTS_MULTA_ACORDO,
  FGTS_MULTA_SEM_JUSTA_CAUSA,
  FGTS_SAQUE_ACORDO,
} from '@/app/data/tributos';

export type TipoRescisao = 'sem-justa-causa' | 'pedido-demissao' | 'acordo' | 'justa-causa';
/** indenizado/trabalhado: aviso dado pelo empregador; nao-cumprido: empregado pediu demissão e não cumpriu. */
export type AvisoPrevio = 'indenizado' | 'trabalhado' | 'nao-cumprido';

const DAY = 86400000;

/** 'AAAA-MM-DD' → timestamp UTC (evita problemas de fuso/horário de verão). */
export function parseISODate(s: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isFinite(t) ? t : null;
}

const ymd = (t: number) => {
  const d = new Date(t);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() };
};

/** Soma meses mantendo o dia (limitado ao último dia do mês de destino). */
function addMonths(t: number, n: number): number {
  const { y, m, d } = ymd(t);
  const last = new Date(Date.UTC(y, m + n + 1, 0)).getUTCDate();
  return Date.UTC(y, m + n, Math.min(d, last));
}

/** Anos completos entre duas datas. */
export function anosCompletos(inicio: number, fim: number): number {
  let anos = 0;
  while (addMonths(inicio, 12 * (anos + 1)) <= fim + DAY) anos++;
  return anos;
}

/** Dias de aviso prévio proporcional (Lei 12.506/2011): 30 + 3 por ano completo, máx. 90. */
export function diasAvisoPrevio(anos: number): number {
  return Math.min(AVISO_PREVIO_BASE + AVISO_PREVIO_DIAS_POR_ANO * Math.max(0, anos), AVISO_PREVIO_MAX);
}

/** Avos de 13º no ano do término: mês com 15 dias ou mais de trabalho conta 1/12 (Lei 4.090/62, art. 1º, §2º). */
export function avos13(admissao: number, fim: number): number {
  const { y, m: mFim } = ymd(fim);
  let avos = 0;
  for (let m = 0; m <= mFim; m++) {
    const ini = Math.max(Date.UTC(y, m, 1), admissao);
    const end = Math.min(Date.UTC(y, m + 1, 0), fim);
    if (end >= ini && Math.round((end - ini) / DAY) + 1 >= 15) avos++;
  }
  return avos;
}

/** Avos de férias proporcionais do período aquisitivo em curso (fração ≥ 15 dias conta 1/12; CLT art. 146, par. único). */
export function avosFerias(admissao: number, fim: number): number {
  const inicioPeriodo = addMonths(admissao, 12 * anosCompletos(admissao, fim));
  let avos = 0;
  let cursor = inicioPeriodo;
  while (avos < 12 && addMonths(cursor, 1) - DAY <= fim) {
    avos++;
    cursor = addMonths(cursor, 1);
  }
  if (avos < 12 && Math.round((fim - cursor) / DAY) + 1 >= 15) avos++;
  return avos;
}

export interface RescisaoInput {
  salario: number;
  admissao: string;
  desligamento: string;
  tipo: TipoRescisao;
  aviso: AvisoPrevio;
  feriasVencidas: boolean;
  saldoFGTS: number;
  dependentes: number;
}

export function calcularRescisao(i: RescisaoInput) {
  const adm = parseISODate(i.admissao);
  const fim = parseISODate(i.desligamento);
  if (adm === null || fim === null) return { erro: 'Informe datas válidas de admissão e desligamento.' } as const;
  if (fim < adm) return { erro: 'A data de desligamento deve ser posterior à data de admissão.' } as const;

  const salario = Number.isFinite(i.salario) && i.salario > 0 ? i.salario : 0;
  const saldoFGTS = Number.isFinite(i.saldoFGTS) && i.saldoFGTS > 0 ? i.saldoFGTS : 0;
  const dependentes = Math.max(0, Math.floor(i.dependentes || 0));
  const salarioDia = salario / 30;
  const { tipo } = i;

  // Saldo de salário: dias trabalhados no mês do desligamento (mês comercial de 30 dias)
  const f = ymd(fim);
  const a = ymd(adm);
  const ultimoDiaMes = new Date(Date.UTC(f.y, f.m + 1, 0)).getUTCDate();
  let diasSaldo = f.d === ultimoDiaMes ? 30 : Math.min(f.d, 30);
  if (a.y === f.y && a.m === f.m) diasSaldo = Math.min(diasSaldo, f.d - a.d + 1);
  const saldoSalario = salarioDia * diasSaldo;

  // Aviso prévio proporcional
  const anos = anosCompletos(adm, fim);
  const diasAviso = diasAvisoPrevio(anos);
  const empregadorDaAviso = tipo === 'sem-justa-causa' || tipo === 'acordo';
  const avisoIndenizado = empregadorDaAviso && i.aviso === 'indenizado';
  let diasAvisoPagos = 0;
  if (avisoIndenizado) diasAvisoPagos = tipo === 'acordo' ? diasAviso / 2 : diasAviso;
  const avisoPrevio = salarioDia * diasAvisoPagos;

  // Desconto do aviso no pedido de demissão sem cumprimento (CLT, art. 487, §2º): 30 dias
  const descontoAviso = tipo === 'pedido-demissao' && i.aviso === 'nao-cumprido' ? salario : 0;

  // Projeção do aviso indenizado no tempo de serviço (CLT, art. 487, §1º; OJ 82 SDI-1 TST)
  const fimProjetado = avisoIndenizado ? fim + Math.round(diasAvisoPagos) * DAY : fim;

  // 13º proporcional e férias proporcionais (justa causa perde ambos)
  const temProporcionais = tipo !== 'justa-causa';
  const meses13 = temProporcionais ? avos13(adm, fimProjetado) : 0;
  const decimoTerceiro = (salario / 12) * meses13;
  const mesesFerias = temProporcionais ? avosFerias(adm, fimProjetado) : 0;
  const feriasProporcionais = (salario / 12) * mesesFerias;
  const tercoFerias = feriasProporcionais / 3;

  const feriasVencidasValor = i.feriasVencidas ? salario : 0;
  const tercoFeriasVencidas = feriasVencidasValor / 3;

  // FGTS: depósito do mês da rescisão (saldo, 13º e aviso indenizado) + multa
  const depositoRescisao = FGTS_ALIQUOTA * (saldoSalario + decimoTerceiro + avisoPrevio);
  const baseMulta = saldoFGTS + depositoRescisao;
  const multaFGTS =
    tipo === 'sem-justa-causa' ? baseMulta * FGTS_MULTA_SEM_JUSTA_CAUSA : tipo === 'acordo' ? baseMulta * FGTS_MULTA_ACORDO : 0;
  const saqueSaldo =
    tipo === 'sem-justa-causa' ? baseMulta : tipo === 'acordo' ? baseMulta * FGTS_SAQUE_ACORDO : 0;
  const totalFGTS = saqueSaldo + multaFGTS;

  // Descontos: INSS e IRRF em separado para saldo de salário e 13º.
  // Aviso prévio indenizado, férias indenizadas + 1/3 e multa do FGTS não sofrem INSS nem IRRF.
  const inssSaldo = calcINSS(saldoSalario);
  const inss13 = calcINSS(decimoTerceiro);
  const irSaldo = calcIRRF({ rendimentos: saldoSalario, inss: inssSaldo, dependentes });
  const ir13 = calcIRRF({ rendimentos: decimoTerceiro, inss: inss13, dependentes });
  const inss = inssSaldo + inss13;
  const irrf = irSaldo.irrf + ir13.irrf;

  const totalBruto =
    saldoSalario + decimoTerceiro + feriasProporcionais + tercoFerias + feriasVencidasValor + tercoFeriasVencidas + avisoPrevio;
  const totalDescontos = inss + irrf + descontoAviso;
  const totalLiquido = Math.max(0, totalBruto - totalDescontos);

  return {
    erro: null,
    anos,
    diasSaldo,
    saldoSalario,
    meses13,
    decimoTerceiro,
    mesesFerias,
    feriasProporcionais,
    tercoFerias,
    feriasVencidasValor,
    tercoFeriasVencidas,
    diasAviso,
    diasAvisoPagos,
    avisoPrevio,
    avisoProjetado: avisoIndenizado,
    descontoAviso,
    depositoRescisao,
    multaFGTS,
    saqueSaldo,
    totalFGTS,
    inss,
    irrf,
    totalBruto,
    totalDescontos,
    totalLiquido,
  } as const;
}
