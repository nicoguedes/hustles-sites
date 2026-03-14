'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPct(value: number): string {
  return value.toFixed(2).replace('.', ',') + '%';
}

type RatePreset = 'poupanca' | 'cdi' | 'ipca' | 'custom';

interface YearRow {
  ano: number;
  saldo: number;
  aporteAcumulado: number;
  jurosAcumulados: number;
}

export default function CalculadoraJurosCompostosPage() {
  const [principal, setPrincipal] = useState<string>('1000');
  const [monthly, setMonthly] = useState<string>('500');
  const [rate, setRate] = useState<string>('13.25');
  const [periodValue, setPeriodValue] = useState<string>('5');
  const [periodUnit, setPeriodUnit] = useState<'anos' | 'meses'>('anos');
  const [ratePreset, setRatePreset] = useState<RatePreset>('cdi');

  const handlePreset = (preset: RatePreset) => {
    setRatePreset(preset);
    switch (preset) {
      case 'poupanca':
        setRate('7.5');
        break;
      case 'cdi':
        setRate('13.25');
        break;
      case 'ipca':
        setRate('4.5');
        break;
      case 'custom':
        break;
    }
  };

  const p = parseFloat(principal) || 0;
  const m = parseFloat(monthly) || 0;
  const annualRate = parseFloat(rate) || 0;
  const r = annualRate / 100 / 12;
  const n =
    periodUnit === 'anos'
      ? (parseFloat(periodValue) || 0) * 12
      : parseFloat(periodValue) || 0;

  const totalInvestido = p + m * n;

  let valorFinal = 0;
  if (r > 0 && n > 0) {
    valorFinal =
      p * Math.pow(1 + r, n) + m * ((Math.pow(1 + r, n) - 1) / r);
  } else if (n > 0) {
    valorFinal = p + m * n;
  }

  const jurosAcumulados = valorFinal - totalInvestido;
  const rentabilidade = totalInvestido > 0 ? (jurosAcumulados / totalInvestido) * 100 : 0;
  const investidoPct = valorFinal > 0 ? (totalInvestido / valorFinal) * 100 : 0;
  const jurosPct = valorFinal > 0 ? (jurosAcumulados / valorFinal) * 100 : 0;

  const totalYears = periodUnit === 'anos' ? Math.ceil(parseFloat(periodValue) || 0) : Math.ceil(n / 12);

  const yearlyBreakdown = useMemo(() => {
    const rows: YearRow[] = [];
    if (n <= 0) return rows;

    for (let year = 1; year <= totalYears; year++) {
      const months = Math.min(year * 12, n);
      let saldo = 0;
      if (r > 0) {
        saldo =
          p * Math.pow(1 + r, months) + m * ((Math.pow(1 + r, months) - 1) / r);
      } else {
        saldo = p + m * months;
      }
      const aporteAcumulado = p + m * months;
      const juros = saldo - aporteAcumulado;
      rows.push({
        ano: year,
        saldo,
        aporteAcumulado,
        jurosAcumulados: juros,
      });
    }
    return rows;
  }, [p, m, r, n, totalYears]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Juros Compostos',
            url: 'https://calcfree.org/pt-br/calculadoras/juros-compostos',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'pt-BR',
            description:
              'Simule investimentos com juros compostos. Compare com CDI e Selic. Aportes mensais, período personalizado e resultado detalhado.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Juros Compostos
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simule seus investimentos e veja o poder dos juros compostos ao longo
          do tempo. Compare com CDI, Selic e poupança.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="principal" className="calc-label">
                  Valor inicial (R$)
                </label>
                <input
                  id="principal"
                  type="number"
                  className="calc-input"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  min="0"
                  step="100"
                  placeholder="1000"
                />
              </div>
              <div>
                <label htmlFor="monthly" className="calc-label">
                  Aporte mensal (R$)
                </label>
                <input
                  id="monthly"
                  type="number"
                  className="calc-input"
                  value={monthly}
                  onChange={(e) => setMonthly(e.target.value)}
                  min="0"
                  step="50"
                  placeholder="500"
                />
              </div>
              <div>
                <label htmlFor="rate" className="calc-label">
                  Taxa de juros anual (%)
                </label>
                <input
                  id="rate"
                  type="number"
                  className="calc-input"
                  value={rate}
                  onChange={(e) => {
                    setRate(e.target.value);
                    setRatePreset('custom');
                  }}
                  min="0"
                  max="100"
                  step="0.1"
                />
              </div>
              <div>
                <label htmlFor="period" className="calc-label">
                  Período
                </label>
                <div className="flex gap-2">
                  <input
                    id="period"
                    type="number"
                    className="calc-input flex-1"
                    value={periodValue}
                    onChange={(e) => setPeriodValue(e.target.value)}
                    min="1"
                    step="1"
                  />
                  <select
                    value={periodUnit}
                    onChange={(e) =>
                      setPeriodUnit(e.target.value as 'anos' | 'meses')
                    }
                    className="calc-input w-28"
                  >
                    <option value="anos">Anos</option>
                    <option value="meses">Meses</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Quick-select rates */}
            <div className="mt-5">
              <p className="calc-label">Taxas de referência</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handlePreset('poupanca')}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    ratePreset === 'poupanca'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  Poupança (~7,5% a.a.)
                </button>
                <button
                  type="button"
                  onClick={() => handlePreset('cdi')}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    ratePreset === 'cdi'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  CDI/Selic (~13,25% a.a.)
                </button>
                <button
                  type="button"
                  onClick={() => handlePreset('ipca')}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    ratePreset === 'ipca'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  Inflação IPCA (~4,5% a.a.)
                </button>
                <button
                  type="button"
                  onClick={() => handlePreset('custom')}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    ratePreset === 'custom'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  Personalizado
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Resultado
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Valor final
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatBRL(valorFinal)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total investido
                </p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {formatBRL(totalInvestido)}
                </p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Juros acumulados
                </p>
                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                  {formatBRL(jurosAcumulados)}
                </p>
              </div>
              <div className="rounded-lg bg-sky-50 p-4 dark:bg-sky-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Rentabilidade
                </p>
                <p className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                  {formatPct(rentabilidade)}
                </p>
              </div>
            </div>

            {/* Visual bar */}
            {valorFinal > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Composição do montante
                </p>
                <div className="flex h-8 overflow-hidden rounded-full">
                  <div
                    className="flex items-center justify-center bg-teal-500 text-xs font-medium text-white transition-all duration-500"
                    style={{ width: `${investidoPct}%` }}
                  >
                    {investidoPct > 15 && `${investidoPct.toFixed(0)}%`}
                  </div>
                  <div
                    className="flex items-center justify-center bg-cyan-500 text-xs font-medium text-white transition-all duration-500"
                    style={{ width: `${jurosPct}%` }}
                  >
                    {jurosPct > 15 && `${jurosPct.toFixed(0)}%`}
                  </div>
                </div>
                <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-teal-500"></span>
                    Investido
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-cyan-500"></span>
                    Juros
                  </span>
                </div>
              </div>
            )}
          </div>

          <AdPlaceholder format="banner" />

          {/* Year-by-year table */}
          {yearlyBreakdown.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Evolução ano a ano
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Ano
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Saldo
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Aporte acumulado
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Juros acumulados
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700 dark:text-gray-300">
                    {yearlyBreakdown.map((row) => (
                      <tr
                        key={row.ano}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                        <td className="px-3 py-2">{row.ano}</td>
                        <td className="px-3 py-2 font-medium text-emerald-600 dark:text-emerald-400">
                          {formatBRL(row.saldo)}
                        </td>
                        <td className="px-3 py-2">{formatBRL(row.aporteAcumulado)}</td>
                        <td className="px-3 py-2 text-cyan-600 dark:text-cyan-400">
                          {formatBRL(row.jurosAcumulados)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>O que são juros compostos?</h2>
            <p>
              Juros compostos são o rendimento calculado sobre o valor principal
              mais os juros acumulados de períodos anteriores. Diferente dos juros
              simples, onde o rendimento é calculado apenas sobre o valor inicial,
              nos juros compostos o dinheiro cresce de forma exponencial — os
              famosos &quot;juros sobre juros&quot;.
            </p>

            <h3>Como funciona a fórmula dos juros compostos?</h3>
            <p>
              A fórmula básica é: <strong>M = C × (1 + i)^n</strong>, onde:
            </p>
            <ul>
              <li><strong>M</strong> = montante final</li>
              <li><strong>C</strong> = capital inicial (valor investido)</li>
              <li><strong>i</strong> = taxa de juros por período</li>
              <li><strong>n</strong> = número de períodos</li>
            </ul>
            <p>
              Quando há aportes mensais regulares, o cálculo considera cada
              contribuição rendendo juros pelo tempo restante até o final do
              período.
            </p>

            <h3>CDI, Selic e poupança: qual rende mais?</h3>
            <p>
              A taxa Selic é a taxa básica de juros da economia brasileira e
              serve como referência para diversos investimentos. O CDI
              (Certificado de Depósito Interbancário) acompanha de perto a Selic
              e é o benchmark mais utilizado para aplicações de renda fixa como
              CDBs, LCIs e LCAs.
            </p>
            <p>
              A poupança, por sua vez, tem rendimento limitado pela regra: quando
              a Selic está acima de 8,5% ao ano, a poupança rende 0,5% ao mês
              mais a Taxa Referencial (TR). Isso faz com que, em cenários de juros
              altos, a poupança renda significativamente menos que investimentos
              atrelados ao CDI.
            </p>

            <h3>Dicas para potencializar seus rendimentos</h3>
            <ul>
              <li>
                Comece a investir o mais cedo possível — o tempo é o maior aliado
                dos juros compostos.
              </li>
              <li>
                Faça aportes mensais regulares, mesmo que pequenos.
              </li>
              <li>
                Compare diferentes taxas e produtos antes de investir.
              </li>
              <li>
                Reinvista os rendimentos para aproveitar o efeito dos juros
                compostos.
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar ad */}
        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}
