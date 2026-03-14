'use client';

import { useState, useMemo } from 'react';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

// INSS Progressivo 2025
function calcINSS(bruto: number) {
  const faixas = [
    { teto: 1518.0, aliq: 0.075 },
    { teto: 2793.88, aliq: 0.09 },
    { teto: 5585.89, aliq: 0.12 },
    { teto: 7786.02, aliq: 0.14 },
  ];
  let total = 0;
  let anterior = 0;
  for (const f of faixas) {
    if (bruto <= anterior) break;
    const base = Math.min(bruto, f.teto) - anterior;
    total += base * f.aliq;
    anterior = f.teto;
  }
  return total;
}

// IRRF Progressivo 2025
function calcIRRF(baseCalculo: number) {
  const faixas = [
    { teto: 2259.2, aliq: 0, deduc: 0 },
    { teto: 2826.65, aliq: 0.075, deduc: 169.44 },
    { teto: 3751.05, aliq: 0.15, deduc: 381.44 },
    { teto: 4664.68, aliq: 0.225, deduc: 662.77 },
    { teto: Infinity, aliq: 0.275, deduc: 896.0 },
  ];
  if (baseCalculo <= 0) return 0;
  for (const f of faixas) {
    if (baseCalculo <= f.teto) {
      return Math.max(0, baseCalculo * f.aliq - f.deduc);
    }
  }
  return 0;
}

// Simples Nacional Anexo III
function calcSimplesAnexoIII(faturamentoMensal: number) {
  const rbt12 = faturamentoMensal * 12;
  const faixas = [
    { teto: 180000, aliq: 0.06, deduc: 0 },
    { teto: 360000, aliq: 0.112, deduc: 9360 },
    { teto: 720000, aliq: 0.135, deduc: 17640 },
    { teto: 1800000, aliq: 0.16, deduc: 35640 },
    { teto: 3600000, aliq: 0.21, deduc: 125640 },
    { teto: 4800000, aliq: 0.33, deduc: 648000 },
  ];
  for (const f of faixas) {
    if (rbt12 <= f.teto) {
      const efetiva = (rbt12 * f.aliq - f.deduc) / rbt12;
      return { aliquotaEfetiva: efetiva, imposto: faturamentoMensal * efetiva };
    }
  }
  return { aliquotaEfetiva: 0.33, imposto: faturamentoMensal * 0.33 };
}

// Simples Nacional Anexo V
function calcSimplesAnexoV(faturamentoMensal: number) {
  const rbt12 = faturamentoMensal * 12;
  const faixas = [
    { teto: 180000, aliq: 0.155, deduc: 0 },
    { teto: 360000, aliq: 0.18, deduc: 4500 },
    { teto: 720000, aliq: 0.195, deduc: 9900 },
    { teto: 1800000, aliq: 0.205, deduc: 17100 },
    { teto: 3600000, aliq: 0.23, deduc: 62100 },
    { teto: 4800000, aliq: 0.305, deduc: 540000 },
  ];
  for (const f of faixas) {
    if (rbt12 <= f.teto) {
      const efetiva = (rbt12 * f.aliq - f.deduc) / rbt12;
      return { aliquotaEfetiva: efetiva, imposto: faturamentoMensal * efetiva };
    }
  }
  return { aliquotaEfetiva: 0.305, imposto: faturamentoMensal * 0.305 };
}

export default function PJvsCLTPage() {
  const [salarioCLT, setSalarioCLT] = useState(8000);
  const [faturamentoPJ, setFaturamentoPJ] = useState(8000);
  const [anexo, setAnexo] = useState<'III' | 'V'>('III');
  const [dependentes, setDependentes] = useState(0);
  const [valeRefeicao, setValeRefeicao] = useState(0);
  const [planoSaude, setPlanoSaude] = useState(0);
  const [contador, setContador] = useState(200);
  const [proLabore, setProLabore] = useState(1518);

  const clt = useMemo(() => {
    const inss = calcINSS(salarioCLT);
    const baseIR = salarioCLT - inss - 189.59 * dependentes;
    const irrf = calcIRRF(baseIR);
    const liquido = salarioCLT - inss - irrf;
    const fgts = salarioCLT * 0.08;
    const decimo = salarioCLT / 12;
    const ferias = (salarioCLT * 1.3333) / 12;
    const totalMensal = liquido + fgts + decimo + ferias + valeRefeicao + planoSaude;
    const totalAnual = totalMensal * 12;
    return { inss, irrf, liquido, fgts, decimo, ferias, totalMensal, totalAnual };
  }, [salarioCLT, dependentes, valeRefeicao, planoSaude]);

  const pj = useMemo(() => {
    const simples =
      anexo === 'III'
        ? calcSimplesAnexoIII(faturamentoPJ)
        : calcSimplesAnexoV(faturamentoPJ);
    const inssProLabore = proLabore * 0.11;
    const liquido = faturamentoPJ - simples.imposto - inssProLabore - contador;
    const totalMensal = liquido;
    const totalAnual = totalMensal * 12;
    return {
      impostoSimples: simples.imposto,
      aliquotaEfetiva: simples.aliquotaEfetiva,
      inssProLabore,
      liquido,
      totalMensal,
      totalAnual,
    };
  }, [faturamentoPJ, anexo, contador, proLabore]);

  const diferenca = pj.totalMensal - clt.totalMensal;
  const melhor = diferenca > 0 ? 'PJ' : 'CLT';
  const maxTotal = Math.max(clt.totalMensal, pj.totalMensal);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora PJ vs CLT - GeradorFácil',
            url: 'https://geradorfacil.com/ferramentas/pj-vs-clt',
            description: 'Compare salário PJ e CLT e descubra qual compensa mais.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora PJ vs CLT
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Compare o salário líquido entre PJ (Simples Nacional) e CLT. Descubra qual regime
            compensa mais para você.
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* CLT Inputs */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-sm font-bold">
                C
              </span>
              CLT
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Salário bruto mensal
                </label>
                <input
                  type="number"
                  value={salarioCLT}
                  onChange={(e) => setSalarioCLT(Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Dependentes
                </label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={dependentes}
                  onChange={(e) => setDependentes(Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Vale Refeição
                  </label>
                  <input
                    type="number"
                    value={valeRefeicao}
                    onChange={(e) => setValeRefeicao(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Plano de Saúde
                  </label>
                  <input
                    type="number"
                    value={planoSaude}
                    onChange={(e) => setPlanoSaude(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PJ Inputs */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-sm font-bold">
                P
              </span>
              PJ — Simples Nacional
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Faturamento mensal PJ
                </label>
                <input
                  type="number"
                  value={faturamentoPJ}
                  onChange={(e) => setFaturamentoPJ(Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Anexo do Simples
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setAnexo('III')}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                      anexo === 'III'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    Anexo III
                  </button>
                  <button
                    onClick={() => setAnexo('V')}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                      anexo === 'V'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    Anexo V
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {anexo === 'III'
                    ? 'Serviços como TI, marketing, engenharia (com fator R ≥ 28%)'
                    : 'Serviços intelectuais sem fator R (consultoria, advocacia)'}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Pró-labore
                  </label>
                  <input
                    type="number"
                    value={proLabore}
                    onChange={(e) => setProLabore(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Contador (mensal)
                  </label>
                  <input
                    type="number"
                    value={contador}
                    onChange={(e) => setContador(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Winner badge */}
        <div className={`text-center py-4 px-6 rounded-2xl mb-6 ${
          melhor === 'PJ'
            ? 'bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800'
            : 'bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800'
        }`}>
          <p className="text-lg font-bold">
            <span className={melhor === 'PJ' ? 'text-emerald-600 dark:text-emerald-400' : 'text-blue-600 dark:text-blue-400'}>
              {melhor} compensa mais!
            </span>
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Diferença de {fmt(Math.abs(diferenca))}/mês ({fmt(Math.abs(diferenca) * 12)}/ano)
          </p>
        </div>

        {/* Results comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* CLT Result */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-4">Detalhamento CLT</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">Salário bruto</span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(salarioCLT)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) INSS</span>
                <span className="text-red-500">{fmt(clt.inss)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) IRRF</span>
                <span className="text-red-500">{fmt(clt.irrf)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
                <span className="text-gray-900 dark:text-white">Salário líquido</span>
                <span className="text-gray-900 dark:text-white">{fmt(clt.liquido)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-green-600 dark:text-green-400">(+) FGTS (8%)</span>
                <span className="text-green-600 dark:text-green-400">{fmt(clt.fgts)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-green-600 dark:text-green-400">(+) 13º proporcional</span>
                <span className="text-green-600 dark:text-green-400">{fmt(clt.decimo)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-green-600 dark:text-green-400">(+) Férias + 1/3 proporcional</span>
                <span className="text-green-600 dark:text-green-400">{fmt(clt.ferias)}</span>
              </div>
              {valeRefeicao > 0 && (
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-green-600 dark:text-green-400">(+) Vale Refeição</span>
                  <span className="text-green-600 dark:text-green-400">{fmt(valeRefeicao)}</span>
                </div>
              )}
              {planoSaude > 0 && (
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-green-600 dark:text-green-400">(+) Plano de Saúde</span>
                  <span className="text-green-600 dark:text-green-400">{fmt(planoSaude)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 bg-blue-50 dark:bg-blue-950 rounded-xl px-3 mt-2">
                <span className="font-bold text-blue-700 dark:text-blue-300">Total mensal CLT</span>
                <span className="font-bold text-blue-700 dark:text-blue-300">{fmt(clt.totalMensal)}</span>
              </div>
              <div className="flex justify-between py-2 text-xs text-gray-400">
                <span>Total anual</span>
                <span>{fmt(clt.totalAnual)}</span>
              </div>
            </div>
          </div>

          {/* PJ Result */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mb-4">Detalhamento PJ</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">Faturamento mensal</span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(faturamentoPJ)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) Simples Nacional ({pct(pj.aliquotaEfetiva)})</span>
                <span className="text-red-500">{fmt(pj.impostoSimples)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) INSS pró-labore (11%)</span>
                <span className="text-red-500">{fmt(pj.inssProLabore)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) Contador</span>
                <span className="text-red-500">{fmt(contador)}</span>
              </div>
              <div className="flex justify-between py-3 bg-emerald-50 dark:bg-emerald-950 rounded-xl px-3 mt-2">
                <span className="font-bold text-emerald-700 dark:text-emerald-300">Total mensal PJ</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-300">{fmt(pj.totalMensal)}</span>
              </div>
              <div className="flex justify-between py-2 text-xs text-gray-400">
                <span>Total anual</span>
                <span>{fmt(pj.totalAnual)}</span>
              </div>
              <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950 rounded-xl">
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  <strong>Atenção:</strong> Como PJ você não tem FGTS, 13º, férias remuneradas,
                  seguro desemprego nem estabilidade. Considere reservar parte do valor para
                  esses benefícios por conta própria.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual comparison bar */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-8">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Comparação visual</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-blue-600 dark:text-blue-400 font-medium">CLT</span>
                <span className="text-gray-600 dark:text-gray-400">{fmt(clt.totalMensal)}</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-4">
                <div
                  className="bg-blue-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${maxTotal > 0 ? (clt.totalMensal / maxTotal) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">PJ</span>
                <span className="text-gray-600 dark:text-gray-400">{fmt(pj.totalMensal)}</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-4">
                <div
                  className="bg-emerald-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${maxTotal > 0 ? (pj.totalMensal / maxTotal) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            PJ ou CLT: qual compensa mais?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A escolha entre trabalhar como PJ (Pessoa Jurídica) ou CLT (Consolidação das Leis do
            Trabalho) depende de diversos fatores como salário, benefícios, estabilidade e perfil
            profissional. Use nossa calculadora para comparar os valores líquidos considerando
            todos os impostos e benefícios.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Quando vale a pena ser PJ?
          </h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Quando o faturamento PJ é significativamente maior que o salário CLT equivalente</li>
            <li>Para profissionais de TI, consultores e freelancers com alta demanda</li>
            <li>Quando você tem disciplina para guardar dinheiro para férias e 13º por conta própria</li>
            <li>Se você já tem plano de saúde por outra via (cônjuge, por exemplo)</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Quando vale a pena ser CLT?
          </h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Quando você precisa de estabilidade e previsibilidade financeira</li>
            <li>Se os benefícios CLT (FGTS, férias, 13º, seguro desemprego) são importantes para você</li>
            <li>Quando a diferença salarial entre PJ e CLT é pequena</li>
            <li>Se você não tem disciplina para gerenciar impostos e reservas por conta própria</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            O que é o Simples Nacional?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            O Simples Nacional é um regime tributário simplificado para micro e pequenas empresas
            com faturamento anual de até R$ 4,8 milhões. Os impostos são pagos em uma única guia
            (DAS) com alíquotas progressivas. O Anexo III é utilizado para serviços como TI,
            marketing e engenharia (quando o fator R é ≥ 28%), enquanto o Anexo V é para
            serviços intelectuais sem fator R.
          </p>
        </div>
      </div>
    </>
  );
}
