'use client';

import { useState, useMemo, useEffect } from 'react';
import { MoneyInput } from '@hustles/ui';
import { FUEL_DEFAULTS, FUEL_PERIOD_LABEL } from '@/app/data/fuel';
import { fmtBRL, MEI_DAS_SERVICOS, MEI_LIMITE_ANUAL, TAX_YEAR } from '@/app/data/tributos';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const fmtKm = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 3 }).format(v);

type Combustivel = 'gasolina' | 'etanol' | 'gnv';

const STORAGE_KEY = 'calculepro-motorista-config';

interface MotoristaConfig {
  combustivel: Combustivel;
  precoCombustivel: number;
  consumoKm: number;
  seguro: number;
  manutencao: number;
  parcela: number;
  ipva: number;
  depreciacao: number;
  kmDia: number;
  diasMes: number;
  metaHora?: number;
}

function loadConfig(): Partial<MotoristaConfig> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function saveConfig(config: MotoristaConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {}
}

export default function CustoKmMotoristaPage() {
  // Veículo
  const [combustivel, setCombustivel] = useState<Combustivel>('gasolina');
  const [precoCombustivel, setPrecoCombustivel] = useState(FUEL_DEFAULTS.gasolina);
  const [consumoKm, setConsumoKm] = useState(12);

  // Custos fixos mensais
  const [seguro, setSeguro] = useState(250);
  const [manutencao, setManutencao] = useState(300);
  const [parcela, setParcela] = useState(0);
  const [ipva, setIpva] = useState(200);
  const [depreciacao, setDepreciacao] = useState(400);

  // Operação
  const [kmDia, setKmDia] = useState(200);
  const [diasMes, setDiasMes] = useState(25);
  const [faturamentoDia, setFaturamentoDia] = useState(300);

  // Meta
  const [metaLiquida, setMetaLiquida] = useState(5000);

  // Carregar config salva
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const saved = loadConfig();
    if (saved.combustivel) setCombustivel(saved.combustivel);
    if (saved.precoCombustivel != null) setPrecoCombustivel(saved.precoCombustivel);
    if (saved.consumoKm != null) setConsumoKm(saved.consumoKm);
    if (saved.seguro != null) setSeguro(saved.seguro);
    if (saved.manutencao != null) setManutencao(saved.manutencao);
    if (saved.parcela != null) setParcela(saved.parcela);
    if (saved.ipva != null) setIpva(saved.ipva);
    if (saved.depreciacao != null) setDepreciacao(saved.depreciacao);
    if (saved.kmDia != null) setKmDia(saved.kmDia);
    if (saved.diasMes != null) setDiasMes(saved.diasMes);
    setLoaded(true);
  }, []);

  // Salvar config quando mudar
  useEffect(() => {
    if (!loaded) return;
    saveConfig({ combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, kmDia, diasMes });
  }, [loaded, combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, kmDia, diasMes]);

  const resultado = useMemo(() => {
    const kmMes = kmDia * diasMes;
    const faturamentoMes = faturamentoDia * diasMes;

    // Custo combustível por km
    const custoCombustivelKm = consumoKm > 0 ? precoCombustivel / consumoKm : 0;

    // Custos fixos mensais totais
    const custosFixosMes = seguro + manutencao + parcela + ipva + depreciacao;
    const custoFixoKm = kmMes > 0 ? custosFixosMes / kmMes : 0;

    // Custo total por km
    const custoTotalKm = custoCombustivelKm + custoFixoKm;

    // Custo total mensal
    const custoTotalMes = custoTotalKm * kmMes;

    // Combustível total mensal
    const combustivelMes = custoCombustivelKm * kmMes;

    // Lucro bruto
    const lucroBrutoMes = faturamentoMes - custoTotalMes;

    // Imposto estimado: MEI paga DAS fixo (5% do salário mínimo + R$ 5 de ISS — ver app/data/tributos.ts).
    // Se o faturamento passar do teto anual do MEI, precisa migrar para ME (Simples Nacional).
    const faturamentoAnual = faturamentoMes * 12;
    const isMEI = faturamentoAnual <= MEI_LIMITE_ANUAL;
    const impostoMes = isMEI ? MEI_DAS_SERVICOS : faturamentoMes * 0.06; // Simples Anexo III ~6%

    // Lucro líquido
    const lucroLiquidoMes = lucroBrutoMes - impostoMes;

    // Ganho por km rodado
    const ganhoKm = kmMes > 0 ? faturamentoMes / kmMes : 0;
    const lucroKm = kmMes > 0 ? lucroLiquidoMes / kmMes : 0;

    // Ganho por hora (estimando 10h de trabalho por dia)
    const horasMes = diasMes * 10;
    const ganhoPorHora = horasMes > 0 ? lucroLiquidoMes / horasMes : 0;

    // Para atingir a meta: km mínimo e valor mínimo por corrida
    const valorMinKm = kmMes > 0 ? custoTotalKm + (metaLiquida + impostoMes) / kmMes : 0;

    // Percentual de custo sobre faturamento
    const pctCusto = faturamentoMes > 0 ? (custoTotalMes / faturamentoMes) * 100 : 0;

    return {
      kmMes,
      faturamentoMes,
      faturamentoAnual,
      custoCombustivelKm,
      custoFixoKm,
      custoTotalKm,
      combustivelMes,
      custosFixosMes,
      custoTotalMes,
      lucroBrutoMes,
      isMEI,
      impostoMes,
      lucroLiquidoMes,
      ganhoKm,
      lucroKm,
      ganhoPorHora,
      valorMinKm,
      pctCusto,
    };
  }, [combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, kmDia, diasMes, faturamentoDia, metaLiquida]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora Motorista de App - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/custo-km-motorista',
            description: 'Calcule o custo real por km e o lucro líquido como motorista de app.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Como calcular o custo por km como motorista de app?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `O custo por km é a soma do custo variável (combustível por km) com o custo fixo diluído (custos fixos mensais divididos pelos km rodados no mês). Por exemplo, com gasolina a ${fmtBRL(FUEL_DEFAULTS.gasolina)} e consumo de 12 km/l, você gasta ${fmtBRL(FUEL_DEFAULTS.gasolina / 12)}/km; com R$ 1.150/mês de custos fixos rodando 5.000 km/mês, soma mais R$ 0,23/km, totalizando ${fmtBRL(FUEL_DEFAULTS.gasolina / 12 + 0.23)}/km.`,
                },
              },
              {
                '@type': 'Question',
                name: 'Quais custos fixos o motorista de app precisa considerar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Os principais custos fixos são: seguro do veículo (com cobertura para app), manutenção preventiva (óleo, pneus, freios, revisões), parcela de financiamento (se houver), IPVA e licenciamento (divididos por 12 meses) e depreciação do veículo pela quilometragem.',
                },
              },
              {
                '@type': 'Question',
                name: 'Motorista de Uber precisa ser MEI?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim, é recomendado formalizar-se como MEI (Microempreendedor Individual) se o faturamento anual for até R$ 81.000. O MEI paga um imposto fixo mensal (DAS) de R$ 86,05 em 2026 (5% do salário mínimo de R$ 1.621 + R$ 5 de ISS). Acima desse limite, é necessário migrar para ME com tributação pelo Simples Nacional.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o lucro real de um motorista de aplicativo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O lucro real varia muito conforme a cidade, o veículo e as horas trabalhadas. Em média, o custo total representa 40% a 60% do faturamento bruto. Descontando combustível, manutenção, depreciação e impostos, o ganho líquido por hora costuma ficar entre R$ 15 e R$ 30.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora para Motorista de App
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Descubra seu custo real por km rodado, lucro líquido e valor mínimo por corrida.
            Para motoristas de Uber, 99, iFood e outros apps.
          </p>
        </div>

        {/* Veículo e Combustível */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0H21M3.375 14.25h3.204c.578 0 1.066-.41 1.176-.977l.516-2.678c.11-.567.598-.977 1.176-.977h5.278c.578 0 1.066.41 1.176.977l.516 2.678c.11.567.598.977 1.176.977H21" />
            </svg>
            Veículo e Combustível
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Combustível
              </label>
              <div className="flex gap-2">
                {(['gasolina', 'etanol', 'gnv'] as Combustivel[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCombustivel(c);
                      if (c === 'gasolina') { setPrecoCombustivel(FUEL_DEFAULTS.gasolina); setConsumoKm(12); }
                      if (c === 'etanol') { setPrecoCombustivel(FUEL_DEFAULTS.etanol); setConsumoKm(8); }
                      if (c === 'gnv') { setPrecoCombustivel(FUEL_DEFAULTS.gnv); setConsumoKm(14); }
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all capitalize ${
                      combustivel === c
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {c === 'gnv' ? 'GNV' : c.charAt(0).toUpperCase() + c.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Preço do {combustivel === 'gnv' ? 'm³' : 'litro'} (R$)
              </label>
              <input
                type="number"
                step={0.01}
                min={0}
                value={precoCombustivel}
                onChange={(e) => setPrecoCombustivel(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Consumo (km/{combustivel === 'gnv' ? 'm³' : 'litro'})
              </label>
              <input
                type="number"
                step={0.1}
                min={1}
                value={consumoKm}
                onChange={(e) => setConsumoKm(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Custos Fixos */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
            </svg>
            Custos Fixos Mensais
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Seguro</label>
              <MoneyInput value={seguro} onChange={setSeguro} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Manutenção</label>
              <MoneyInput value={manutencao} onChange={setManutencao} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Parcela carro</label>
              <MoneyInput value={parcela} onChange={setParcela} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">IPVA (mensal)</label>
              <MoneyInput value={ipva} onChange={setIpva} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Depreciação</label>
              <MoneyInput value={depreciacao} onChange={setDepreciacao} locale="pt-BR" className={inputClass} />
            </div>
          </div>
        </div>

        {/* Operação */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
            Sua Operação
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Km rodados por dia
              </label>
              <input type="number" min={0} max={600} value={kmDia} onChange={(e) => setKmDia(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dias trabalhados no mês
              </label>
              <input type="number" min={1} max={31} value={diasMes} onChange={(e) => setDiasMes(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Faturamento bruto por dia
              </label>
              <MoneyInput value={faturamentoDia} onChange={setFaturamentoDia} locale="pt-BR" className={inputClass} />
            </div>
          </div>
        </div>

        {/* Meta */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Meta de lucro líquido mensal
              </label>
              <MoneyInput value={metaLiquida} onChange={setMetaLiquida} locale="pt-BR" className={inputClass} />
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-1">Valor mínimo por km</p>
              <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{fmtKm(resultado.valorMinKm)}</p>
            </div>
          </div>
        </div>

        {/* Results - Key Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Custo por km</p>
            <p className="text-xl font-bold text-red-600 dark:text-red-400">{fmtKm(resultado.custoTotalKm)}</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Ganho por km</p>
            <p className="text-xl font-bold text-green-600 dark:text-green-400">{fmtKm(resultado.lucroKm)}</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Ganho por hora</p>
            <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{fmt(resultado.ganhoPorHora)}</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Custo sobre faturamento</p>
            <p className="text-xl font-bold text-amber-600 dark:text-amber-400">{resultado.pctCusto.toFixed(1)}%</p>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Resumo Mensal</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Km rodados ({kmDia} km/dia × {diasMes} dias)</span>
              <span className="font-medium text-gray-900 dark:text-white">{resultado.kmMes.toLocaleString('pt-BR')} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-green-600 dark:text-green-400">Faturamento bruto</span>
              <span className="text-green-600 dark:text-green-400">{fmt(resultado.faturamentoMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) Combustível ({fmtKm(resultado.custoCombustivelKm)}/km)</span>
              <span className="text-red-500">{fmt(resultado.combustivelMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) Custos fixos (seguro + manutenção + ...)</span>
              <span className="text-red-500">{fmt(resultado.custosFixosMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-gray-900 dark:text-white">Custo total ({resultado.pctCusto.toFixed(0)}% do faturamento)</span>
              <span className="text-red-500">{fmt(resultado.custoTotalMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Lucro bruto</span>
              <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.lucroBrutoMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">
                (-) Imposto ({resultado.isMEI ? 'MEI — DAS fixo' : 'Simples Nacional ~6%'})
              </span>
              <span className="text-red-500">{fmt(resultado.impostoMes)}</span>
            </div>
            <div className="flex justify-between py-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl px-4 mt-2">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">Lucro líquido mensal</span>
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">{fmt(resultado.lucroLiquidoMes)}</span>
            </div>
          </div>

          {resultado.isMEI && (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-950 rounded-xl">
              <p className="text-xs text-green-700 dark:text-green-300">
                <strong>Enquadramento:</strong> Com faturamento anual de {fmt(resultado.faturamentoAnual)}, você se
                enquadra como <strong>MEI</strong> (limite {fmtBRL(MEI_LIMITE_ANUAL)}/ano). O imposto é fixo em {fmtBRL(MEI_DAS_SERVICOS)}/mês (DAS {TAX_YEAR}).
              </p>
            </div>
          )}
          {!resultado.isMEI && (
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950 rounded-xl">
              <p className="text-xs text-amber-700 dark:text-amber-300">
                <strong>Atenção:</strong> Com faturamento anual de {fmt(resultado.faturamentoAnual)}, você
                ultrapassa o limite MEI ({fmtBRL(MEI_LIMITE_ANUAL)}/ano). Será necessário migrar para ME (Microempresa)
                com tributação pelo Simples Nacional (~6% no Anexo III).
              </p>
            </div>
          )}
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como calcular o custo real por km como motorista de app?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Muitos motoristas de aplicativo (Uber, 99, iFood) não sabem o custo real por quilômetro rodado.
            Sem esse cálculo, é impossível saber se uma corrida realmente dá lucro ou prejuízo.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Custos que você precisa considerar</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Combustível:</strong> O maior custo variável. Depende do preço e do consumo do veículo</li>
            <li><strong>Manutenção:</strong> Óleo, pneus, pastilhas de freio, revisões. Em média R$ 0,10 a R$ 0,20/km</li>
            <li><strong>Depreciação:</strong> Seu carro perde valor com o tempo e quilometragem. Considere ~R$ 0,05 a R$ 0,15/km</li>
            <li><strong>Seguro:</strong> Seguro automotivo com cobertura para app. Divida o valor anual por 12</li>
            <li><strong>IPVA + licenciamento:</strong> Divida o valor anual por 12</li>
            <li><strong>Parcela do financiamento:</strong> Se o carro não é quitado</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Impostos para motorista de app em {TAX_YEAR}</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Motoristas de app podem se registrar como MEI (Microempreendedor Individual) se o faturamento
            anual não ultrapassar {fmtBRL(MEI_LIMITE_ANUAL)}. Em {TAX_YEAR}, o DAS mensal do MEI prestador de
            serviços é de {fmtBRL(MEI_DAS_SERVICOS)} (5% do salário mínimo para o INSS + R$ 5 de ISS). Além de
            regularizar a atividade, o MEI garante aposentadoria por idade, auxílio por incapacidade e
            salário-maternidade. Acima do limite, é necessário migrar para ME com tributação pelo Simples Nacional.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Exemplo de cálculo do custo por km</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Imagine um carro flex abastecido com gasolina a {fmtBRL(FUEL_DEFAULTS.gasolina)} o litro (média
            nacional da ANP em {FUEL_PERIOD_LABEL}) que faz 12 km/l. O custo de combustível é
            {' '}{fmtBRL(FUEL_DEFAULTS.gasolina / 12)} por km. Se o motorista tem R$ 1.150 por mês de custos fixos
            (seguro, manutenção, IPVA e depreciação) e roda 5.000 km no mês, cada km carrega mais R$ 0,23 de custo
            fixo. O custo total fica em cerca de {fmtBRL(FUEL_DEFAULTS.gasolina / 12 + 0.23)} por km. Uma corrida de
            10 km que paga R$ 12 parece boa, mas se exigir 4 km de deslocamento até o passageiro, o custo real é de
            14 km × {fmtBRL(FUEL_DEFAULTS.gasolina / 12 + 0.23)}, sobrando pouco ou nada de lucro.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Gasolina, etanol ou GNV?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O etanol costuma compensar quando custa até cerca de 70% do preço da gasolina, porque o carro roda
            menos com ele. Na média nacional de {FUEL_PERIOD_LABEL}, o etanol custava {fmtBRL(FUEL_DEFAULTS.etanol)},
            ou {Math.round((FUEL_DEFAULTS.etanol / FUEL_DEFAULTS.gasolina) * 100)}% do preço da gasolina. O GNV
            ({fmtBRL(FUEL_DEFAULTS.gnv)}/m³) oferece o menor custo por km para quem roda muito, mas exige o kit
            instalado e homologado, além de reduzir o espaço do porta-malas. Os preços variam bastante entre
            estados e postos: troque o valor no campo de preço para usar o da sua região.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Por que a depreciação importa</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A depreciação é o custo mais esquecido. Um carro de R$ 70.000 que roda 60 mil km por ano pode perder
            15% a 20% do valor anualmente, algo entre R$ 875 e R$ 1.170 por mês. Esse dinheiro não sai do bolso
            todo mês, mas aparece na hora de vender ou trocar o carro. Separar uma reserva mensal para isso evita a
            ilusão de lucro e garante a troca do veículo no futuro.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Dica: valor mínimo por corrida</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Use o campo "Meta de lucro líquido" para descobrir o valor mínimo por km que você precisa
            aceitar nas corridas. Se o app está pagando menos que seu custo por km, você está tendo prejuízo.
            Recuse corridas que paguem abaixo do seu custo e foque em horários e regiões com melhor remuneração.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8">Perguntas Frequentes</h3>
          <div className="space-y-4 mt-4">
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">Quais custos fixos o motorista de app precisa considerar?</summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Os principais custos fixos são: seguro do veículo (com cobertura para app), manutenção preventiva
                (óleo, pneus, freios, revisões), parcela de financiamento (se houver), IPVA e licenciamento
                (divididos por 12 meses) e depreciação do veículo pela quilometragem.
              </p>
            </details>
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">Motorista de Uber precisa ser MEI?</summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Não é obrigatório, mas é recomendado formalizar-se como MEI se o faturamento anual for até
                {' '}{fmtBRL(MEI_LIMITE_ANUAL)}. O MEI paga um imposto fixo mensal (DAS) de {fmtBRL(MEI_DAS_SERVICOS)} em {TAX_YEAR}.
                Acima desse limite, é necessário migrar para ME com tributação pelo Simples Nacional.
              </p>
            </details>
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">Qual o lucro real de um motorista de aplicativo?</summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                O lucro real varia muito conforme a cidade, o veículo e as horas trabalhadas. Em média, o custo
                total representa 40% a 60% do faturamento bruto. Descontando combustível, manutenção, depreciação e
                impostos, o ganho líquido por hora costuma ficar entre R$ 15 e R$ 30.
              </p>
            </details>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Os valores são estimativas. Custos reais podem variar conforme o veículo,
            região e condições de uso. Consulte um contador para questões tributárias.
          </p>
        </div>
      </div>
    </>
  );
}
