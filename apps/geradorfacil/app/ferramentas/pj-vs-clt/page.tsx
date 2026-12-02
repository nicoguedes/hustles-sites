'use client';

import { useState, useMemo } from 'react';
import { MoneyInput } from '@hustles/ui';
import {
  calcINSS,
  calcIRRF,
  calcSimplesNacional,
  SIMPLES_ANEXO_III,
  SIMPLES_ANEXO_V,
  SALARIO_MINIMO,
  INSS_TETO,
  TRIBUTOS_ANO,
} from '../../lib/tributos-2026';
import { Breadcrumbs } from '../../components/Breadcrumbs';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

export default function PJvsCLTPage() {
  const [salarioCLT, setSalarioCLT] = useState(8000);
  const [faturamentoPJ, setFaturamentoPJ] = useState(8000);
  const [anexo, setAnexo] = useState<'III' | 'V'>('III');
  const [dependentes, setDependentes] = useState(0);
  const [valeRefeicao, setValeRefeicao] = useState(0);
  const [planoSaude, setPlanoSaude] = useState(0);
  const [contador, setContador] = useState(200);
  const [proLabore, setProLabore] = useState(SALARIO_MINIMO);

  const clt = useMemo(() => {
    const inss = calcINSS(salarioCLT);
    const irrf = calcIRRF(salarioCLT, inss, dependentes);
    const liquido = salarioCLT - inss - irrf;
    const fgts = salarioCLT * 0.08;
    const decimo = salarioCLT / 12;
    const ferias = (salarioCLT * 1.3333) / 12;
    const totalMensal = liquido + fgts + decimo + ferias + valeRefeicao + planoSaude;
    const totalAnual = totalMensal * 12;
    return { inss, irrf, liquido, fgts, decimo, ferias, totalMensal, totalAnual };
  }, [salarioCLT, dependentes, valeRefeicao, planoSaude]);

  const pj = useMemo(() => {
    const simples = calcSimplesNacional(
      faturamentoPJ,
      anexo === 'III' ? SIMPLES_ANEXO_III : SIMPLES_ANEXO_V
    );
    // INSS do sócio: 11% sobre o pró-labore, limitado ao teto do RGPS
    const inssProLabore = Math.min(Math.max(proLabore, 0), INSS_TETO) * 0.11;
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

  const inputClass = 'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500';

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Quanto um PJ precisa ganhar para compensar em relação ao CLT?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Como regra geral, o faturamento PJ precisa ser pelo menos 40% maior que o salário CLT para compensar a perda de benefícios como FGTS, 13º salário, férias remuneradas e seguro desemprego. Use nossa calculadora para simular com seus valores reais.',
                },
              },
              {
                '@type': 'Question',
                name: 'O que é o fator R no Simples Nacional?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O fator R é a razão entre a folha de pagamento (incluindo pró-labore) e o faturamento bruto dos últimos 12 meses. Se o fator R for igual ou superior a 28%, a empresa de serviços pode ser tributada pelo Anexo III (alíquotas menores) em vez do Anexo V.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quais benefícios o PJ perde em relação ao CLT?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Como PJ, você não tem direito a FGTS, 13º salário, férias remuneradas com adicional de 1/3, seguro desemprego, licença maternidade/paternidade e estabilidade empregatícia. É importante reservar parte do faturamento para cobrir esses benefícios por conta própria.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o valor mínimo do pró-labore para PJ?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O pró-labore mínimo obrigatório é de um salário mínimo vigente. Sobre ele incide 11% de INSS do sócio. Um pró-labore maior aumenta o fator R, o que pode permitir a tributação pelo Anexo III com alíquotas mais vantajosas.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'Como comparar PJ e CLT',
            description: 'Passo a passo para usar a calculadora PJ vs CLT.',
            step: [
              { '@type': 'HowToStep', position: 1, name: 'Passo 1', text: 'Insira o salário CLT bruto' },
              { '@type': 'HowToStep', position: 2, name: 'Passo 2', text: 'Insira o valor da proposta PJ' },
              { '@type': 'HowToStep', position: 3, name: 'Passo 3', text: 'Configure benefícios e dependentes' },
              { '@type': 'HowToStep', position: 4, name: 'Passo 4', text: 'Veja a comparação detalhada do líquido' },
            ],
          }),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Calculadoras', href: '/calculadoras' },
          { name: 'PJ vs CLT', href: '/ferramentas/pj-vs-clt' },
        ]} />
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
                <MoneyInput
                  value={salarioCLT}
                  onChange={setSalarioCLT}
                  locale="pt-BR"
                  className={inputClass}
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
                  onChange={(e) => setDependentes(Math.min(10, Math.max(0, Math.floor(Number(e.target.value) || 0))))}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Vale Refeição
                  </label>
                  <MoneyInput
                    value={valeRefeicao}
                    onChange={setValeRefeicao}
                    locale="pt-BR"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Plano de Saúde
                  </label>
                  <MoneyInput
                    value={planoSaude}
                    onChange={setPlanoSaude}
                    locale="pt-BR"
                    className={inputClass}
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
                <MoneyInput
                  value={faturamentoPJ}
                  onChange={setFaturamentoPJ}
                  locale="pt-BR"
                  className={inputClass}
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
                  <MoneyInput
                    value={proLabore}
                    onChange={setProLabore}
                    locale="pt-BR"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Contador (mensal)
                  </label>
                  <MoneyInput
                    value={contador}
                    onChange={setContador}
                    locale="pt-BR"
                    className={inputClass}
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

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Tabelas usadas no cálculo ({TRIBUTOS_ANO})
          </h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>
              <strong>INSS do empregado:</strong> alíquotas progressivas de 7,5% (até{' '}
              {fmt(SALARIO_MINIMO)}), 9% (até R$ 2.902,84), 12% (até R$ 4.354,27) e 14% (até o
              teto de {fmt(INSS_TETO)}), conforme a Portaria Interministerial MPS/MF nº 13/2026.
            </li>
            <li>
              <strong>IRRF:</strong> tabela progressiva mensal (isento até R$ 2.428,80 de base de
              cálculo; alíquota máxima de 27,5%), com dedução de R$ 189,59 por dependente ou desconto
              simplificado de R$ 607,20, o que for maior. Desde janeiro de {TRIBUTOS_ANO}, a Lei nº
              15.270/2025 zera o imposto para quem recebe até R$ 5.000,00 por mês e reduz
              gradualmente o valor devido até R$ 7.350,00.
            </li>
            <li>
              <strong>Pró-labore:</strong> o valor padrão é o salário mínimo de {TRIBUTOS_ANO} (
              {fmt(SALARIO_MINIMO)}), com 11% de INSS do sócio.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8">
            Perguntas frequentes
          </h2>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-4">
            Quanto um PJ precisa ganhar para compensar em relação ao CLT?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Como regra geral, o faturamento PJ precisa ser pelo menos 40% maior que o salário CLT
            para compensar a perda de benefícios como FGTS, 13º salário, férias remuneradas e seguro
            desemprego. Use nossa calculadora para simular com seus valores reais.
          </p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-4">
            O que é o fator R no Simples Nacional?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            O fator R é a razão entre a folha de pagamento (incluindo pró-labore) e o faturamento
            bruto dos últimos 12 meses. Se o fator R for igual ou superior a 28%, a empresa de
            serviços pode ser tributada pelo Anexo III (alíquotas menores) em vez do Anexo V.
          </p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-4">
            Quais benefícios o PJ perde em relação ao CLT?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Como PJ, você não tem direito a FGTS, 13º salário, férias remuneradas com adicional de
            1/3, seguro desemprego, licença maternidade/paternidade e estabilidade empregatícia. É
            importante reservar parte do faturamento para cobrir esses benefícios por conta própria.
          </p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-4">
            Qual o valor mínimo do pró-labore para PJ?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            O pró-labore mínimo obrigatório é de um salário mínimo vigente. Sobre ele incide 11% de
            INSS do sócio. Um pró-labore maior aumenta o fator R, o que pode permitir a tributação
            pelo Anexo III com alíquotas mais vantajosas.
          </p>
        </div>
      </div>
    </>
  );
}
