'use client';

import { useEffect, useState } from 'react';

/* ------------------------------------------------------------------ */
/* Máscaras                                                            */
/* ------------------------------------------------------------------ */

export function onlyDigits(v: string): string {
  return v.replace(/\D/g, '');
}

/** Mantém dígitos e letras maiúsculas (CNPJ alfanumérico, IN RFB 2.229/2024, vigente desde jul/2026). */
function alnum(v: string): string {
  return v.toUpperCase().replace(/[^0-9A-Z]/g, '');
}

export function maskCpf(v: string): string {
  const d = onlyDigits(v).slice(0, 11);
  return d
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2');
}

/** CNPJ numérico ou alfanumérico: 12 caracteres alfanuméricos + 2 dígitos verificadores. */
export function maskCnpj(v: string): string {
  const raw = alnum(v);
  const base = raw.slice(0, 12);
  const dv = raw.slice(12).replace(/\D/g, '').slice(0, 2);
  const c = base + dv;
  let out = c.slice(0, 2);
  if (c.length > 2) out += '.' + c.slice(2, 5);
  if (c.length > 5) out += '.' + c.slice(5, 8);
  if (c.length > 8) out += '/' + c.slice(8, 12);
  if (c.length > 12) out += '-' + c.slice(12, 14);
  return out;
}

/** Decide entre CPF e CNPJ pelo tamanho/conteúdo digitado. */
export function maskCpfCnpj(v: string): string {
  const raw = alnum(v);
  if (raw.length <= 11 && /^\d*$/.test(raw)) return maskCpf(raw);
  return maskCnpj(raw);
}

export function maskCep(v: string): string {
  const d = onlyDigits(v).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

export function maskPhone(v: string): string {
  const d = onlyDigits(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/* ------------------------------------------------------------------ */
/* Validação                                                           */
/* ------------------------------------------------------------------ */

export function isValidCpf(v: string): boolean {
  const d = onlyDigits(v);
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const calc = (len: number) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10]);
}

/** Valida CNPJ numérico e alfanumérico (valor de cada caractere = código ASCII - 48). */
export function isValidCnpj(v: string): boolean {
  const c = alnum(v);
  if (c.length !== 14 || !/^[0-9A-Z]{12}\d{2}$/.test(c) || /^(\d)\1{13}$/.test(c)) return false;
  const val = (ch: string) => ch.charCodeAt(0) - 48;
  const calc = (len: number) => {
    const weights = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < len; i++) sum += val(c[i]) * weights[i];
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return calc(12) === Number(c[12]) && calc(13) === Number(c[13]);
}

export function docKind(v: string): 'cpf' | 'cnpj' | null {
  const c = alnum(v);
  if (c.length === 11 && /^\d+$/.test(c)) return 'cpf';
  if (c.length === 14) return 'cnpj';
  return null;
}

/** Mensagem de erro para um campo CPF/CNPJ (vazio = sem erro). */
export function docError(v: string, accept: 'cpf' | 'cnpj' | 'ambos' = 'ambos'): string | null {
  if (!v.trim()) return null;
  const kind = docKind(v);
  if (accept === 'cpf') return isValidCpf(v) ? null : 'CPF inválido';
  if (accept === 'cnpj') return isValidCnpj(v) ? null : 'CNPJ inválido';
  if (kind === 'cpf') return isValidCpf(v) ? null : 'CPF inválido';
  if (kind === 'cnpj') return isValidCnpj(v) ? null : 'CNPJ inválido';
  return 'Documento incompleto';
}

/* ------------------------------------------------------------------ */
/* Datas                                                               */
/* ------------------------------------------------------------------ */

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

export function formatDateLong(date: Date): string {
  const dia = date.getDate() === 1 ? '1º' : String(date.getDate());
  return `${dia} de ${MESES[date.getMonth()]} de ${date.getFullYear()}`;
}

/** "2026-12-02" (input type=date) -> "02/12/2026". Retorna '' para valores inválidos. */
export function isoToBR(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}

/**
 * Data de hoje por extenso, calculada só no navegador para evitar divergência de hidratação
 * (a página estática é gerada no build, em outra data).
 */
export function useTodayLong(): string {
  const [today, setToday] = useState('[data]');
  useEffect(() => {
    setToday(formatDateLong(new Date()));
  }, []);
  return today;
}

/* ------------------------------------------------------------------ */
/* Valor por extenso                                                   */
/* ------------------------------------------------------------------ */

const UNIDADES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CENTENAS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

function ate999(n: number): string {
  if (n === 0) return '';
  if (n === 100) return 'cem';
  const c = Math.floor(n / 100);
  const r = n % 100;
  const parts: string[] = [];
  if (c) parts.push(CENTENAS[c]);
  if (r) {
    if (r < 20) parts.push(UNIDADES[r]);
    else {
      const d = Math.floor(r / 10);
      const u = r % 10;
      parts.push(u ? `${DEZENAS[d]} e ${UNIDADES[u]}` : DEZENAS[d]);
    }
  }
  return parts.join(' e ');
}

function inteiroPorExtenso(n: number): string {
  if (n === 0) return 'zero';
  const grupos: number[] = [];
  let x = n;
  while (x > 0) {
    grupos.push(x % 1000);
    x = Math.floor(x / 1000);
  }
  const nomes: [string, string][] = [['', ''], ['mil', 'mil'], ['milhão', 'milhões'], ['bilhão', 'bilhões']];
  const partes: { texto: string; valor: number }[] = [];
  for (let i = grupos.length - 1; i >= 0; i--) {
    const g = grupos[i];
    if (!g) continue;
    let texto: string;
    if (i === 1 && g === 1) texto = 'mil';
    else if (i === 0) texto = ate999(g);
    else texto = `${ate999(g)} ${g === 1 ? nomes[i][0] : nomes[i][1]}`;
    partes.push({ texto, valor: g });
  }
  // Conector "e" antes do último grupo quando ele é < 100 ou centena redonda (ex.: mil e quinhentos)
  return partes
    .map((p, idx) => {
      if (idx === 0) return p.texto;
      const isLast = idx === partes.length - 1;
      return isLast && (p.valor < 100 || p.valor % 100 === 0) ? `e ${p.texto}` : p.texto;
    })
    .join(' ')
    .trim();
}

/** 1500.5 -> "mil e quinhentos reais e cinquenta centavos" */
export function valorPorExtenso(valor: number): string {
  if (!Number.isFinite(valor) || valor < 0) return '';
  const centavosTotal = Math.round(valor * 100);
  const reais = Math.floor(centavosTotal / 100);
  const centavos = centavosTotal % 100;
  const partes: string[] = [];
  if (reais > 0) {
    // "um milhão de reais", "dois milhões de reais"
    const de = reais % 1000000 === 0 ? ' de' : '';
    partes.push(`${inteiroPorExtenso(reais)}${de} ${reais === 1 ? 'real' : 'reais'}`);
  }
  if (centavos > 0) partes.push(`${inteiroPorExtenso(centavos)} ${centavos === 1 ? 'centavo' : 'centavos'}`);
  if (partes.length === 0) return 'zero real';
  return partes.join(' e ');
}

/** Remove pontuação final para encaixar texto livre no meio de uma frase. */
export function trimEndPunct(v: string): string {
  return v.trim().replace(/[\s.;,]+$/, '');
}

/** Nome de arquivo seguro: "001/2026" -> "001-2026". */
export function safeFilename(v: string): string {
  return (
    v
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase() || 'documento'
  );
}

/* ------------------------------------------------------------------ */
/* Consultas BrasilAPI (CORS liberado, sem chave)                      */
/* ------------------------------------------------------------------ */

export type CnpjInfo = {
  razaoSocial: string;
  nomeFantasia: string;
  endereco: string;
  cidade: string;
  uf: string;
  cep: string;
  situacao: string;
};

function titleCase(s: string): string {
  const lower = ['de', 'da', 'do', 'das', 'dos', 'e'];
  return s
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((w, i) => (i > 0 && lower.indexOf(w) >= 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

/** https://brasilapi.com.br/api/cnpj/v1/{cnpj} — dados públicos da Receita Federal. */
export async function lookupCnpj(cnpj: string): Promise<CnpjInfo> {
  const c = alnum(cnpj);
  const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${c}`);
  if (res.status === 404) throw new Error('CNPJ não encontrado na base da Receita Federal.');
  if (res.status === 429) throw new Error('Muitas consultas seguidas. Aguarde alguns segundos e tente de novo.');
  if (!res.ok) throw new Error('Não foi possível consultar o CNPJ agora. Preencha manualmente.');
  const d = await res.json();
  const logradouro = [d.descricao_tipo_de_logradouro, d.logradouro].filter(Boolean).join(' ');
  const cep = d.cep ? maskCep(String(d.cep)) : '';
  const cidade = d.municipio ? titleCase(String(d.municipio)) : '';
  const endereco = [
    [titleCase(logradouro), d.numero].filter(Boolean).join(', '),
    d.complemento ? titleCase(String(d.complemento)) : '',
    d.bairro ? titleCase(String(d.bairro)) : '',
    [cidade, d.uf].filter(Boolean).join('/'),
    cep ? `CEP ${cep}` : '',
  ]
    .filter(Boolean)
    .join(' - ');
  return {
    razaoSocial: String(d.razao_social || ''),
    nomeFantasia: String(d.nome_fantasia || ''),
    endereco,
    cidade,
    uf: String(d.uf || ''),
    cep,
    situacao: String(d.descricao_situacao_cadastral || ''),
  };
}

export type CepInfo = { rua: string; bairro: string; cidade: string; uf: string };

/** https://brasilapi.com.br/api/cep/v2/{cep} */
export async function lookupCep(cep: string): Promise<CepInfo> {
  const d = onlyDigits(cep);
  if (d.length !== 8) throw new Error('CEP deve ter 8 dígitos.');
  const res = await fetch(`https://brasilapi.com.br/api/cep/v2/${d}`);
  if (res.status === 404) throw new Error('CEP não encontrado.');
  if (!res.ok) throw new Error('Não foi possível consultar o CEP agora. Preencha manualmente.');
  const j = await res.json();
  return {
    // A BrasilAPI às vezes devolve faixas de numeração ("Avenida Paulista - de 612 a 1510 - lado par")
    rua: String(j.street || '').split(' - ')[0],
    bairro: String(j.neighborhood || ''),
    cidade: String(j.city || ''),
    uf: String(j.state || ''),
  };
}
