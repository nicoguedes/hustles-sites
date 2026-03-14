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

interface MonthRow {
  month: number;
  deposit: number;
  interest: number;
  balance: number;
}

export default function FGTSCalculatorPage() {
  const [salario, setSalario] = useState<string>('3000');
  const [meses, setMeses] = useState<string>('24');
  const [taxaAnual, setTaxaAnual] = useState<string>('3');
  const [saldoInicial, setSaldoInicial] = useState<string>('0');
  const [showFullTable, setShowFullTable] = useState(false);

  const results = useMemo(() => {
    const sal = parseFloat(salario) || 0;
    const totalMeses = parseInt(meses) || 0;
    const taxa = parseFloat(taxaAnual) || 0;
    const inicial = parseFloat(saldoInicial) || 0;

    if (sal <= 0 || totalMeses <= 0) return null;

    const depositoMensal = sal * 0.08;
    const taxaMensal = taxa / 100 / 12;

    const rows: MonthRow[] = [];
    let balance = inicial;
    let totalDeposits = 0;
    let totalInterest = 0;

    for (let i = 1; i <= totalMeses; i++) {
      const newBalance = balance + depositoMensal;
      const interest = newBalance * taxaMensal;
      balance = newBalance + interest;
      totalDeposits += depositoMensal;
      totalInterest += interest;

      rows.push({
        month: i,
        deposit: depositoMensal,
        interest,
        balance,
      });
    }

    return {
      rows,
      totalDeposits,
      totalInterest,
      saldoFinal: balance,
      depositoMensal,
      saldoInicial: inicial,
    };
  }, [salario, meses, taxaAnual, saldoInicial]);

  const displayedRows = results
    ? showFullTable
      ? results.rows
      : results.rows.slice(0, 12)
    : [];

  // Bar chart proportions
  const depositPercent = results
    ? (results.totalDeposits / results.saldoFinal) * 100
    : 0;
  const rendimentoPercent = results
    ? (results.totalInterest / results.saldoFinal) * 100
    : 0;
  const inicialPercent = results
    ? ((results.saldoInicial) / results.saldoFinal) * 100
    : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de FGTS',
            url: 'https://calcfree.org/pt-br/calculadoras/fgts',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'pt-BR',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de FGTS
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simule o saldo acumulado do seu FGTS com depósitos mensais e
          rendimento composto.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="salario" className="calc-label">
                  Salário bruto mensal (R$)
                </label>
                <input
                  id="salario"
                  type="number"
                  className="calc-input"
                  value={salario}
                  onChange={(e) => setSalario(e.target.value)}
                  min="0"
                  step="100"
                />
              </div>
              <div>
                <label htmlFor="meses" className="calc-label">
                  Meses trabalhados
                </label>
                <input
                  id="meses"
                  type="number"
                  className="calc-input"
                  value={meses}
                  onChange={(e) => setMeses(e.target.value)}
                  min="1"
                  step="1"
                />
              </div>
              <div>
                <label htmlFor="taxaAnual" className="calc-label">
                  Taxa de rendimento anual (%)
                </label>
                <input
                  id="taxaAnual"
                  type="number"
                  className="calc-input"
                  value={taxaAnual}
                  onChange={(e) => setTaxaAnual(e.target.value)}
                  min="0"
                  max="20"
                  step="0.1"
                />
              </div>
              <div>
                <label htmlFor="saldoInicial" className="calc-label">
                  Saldo inicial (R$){' '}
                  <span className="text-gray-400">— opcional</span>
                </label>
                <input
                  id="saldoInicial"
                  type="number"
                  className="calc-input"
                  value={saldoInicial}
                  onChange={(e) => setSaldoInicial(e.target.value)}
                  min="0"
                  step="100"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          {results && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Resultado
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Total depositado
                  </p>
                  <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                    {formatBRL(results.totalDeposits)}
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Rendimento total
                  </p>
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {formatBRL(results.totalInterest)}
                  </p>
                </div>
                <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Saldo final
                  </p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {formatBRL(results.saldoFinal)}
                  </p>
                </div>
              </div>

              {/* Visual bar */}
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Composição do saldo
                </p>
                <div className="flex h-8 w-full overflow-hidden rounded-lg">
                  {results.saldoInicial > 0 && (
                    <div
                      className="flex items-center justify-center bg-gray-400 text-xs font-medium text-white"
                      style={{ width: `${inicialPercent}%` }}
                    >
                      {inicialPercent > 8 ? 'Inicial' : ''}
                    </div>
                  )}
                  <div
                    className="flex items-center justify-center bg-teal-500 text-xs font-medium text-white"
                    style={{ width: `${depositPercent}%` }}
                  >
                    {depositPercent > 10 ? 'Depósitos' : ''}
                  </div>
                  <div
                    className="flex items-center justify-center bg-emerald-500 text-xs font-medium text-white"
                    style={{ width: `${rendimentoPercent}%` }}
                  >
                    {rendimentoPercent > 10 ? 'Rendimento' : ''}
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400">
                  {results.saldoInicial > 0 && (
                    <span className="flex items-center gap-1">
                      <span className="inline-block h-3 w-3 rounded bg-gray-400" />
                      Saldo inicial: {formatBRL(results.saldoInicial)}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded bg-teal-500" />
                    Depósitos: {formatBRL(results.totalDeposits)}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded bg-emerald-500" />
                    Rendimento: {formatBRL(results.totalInterest)}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                Depósito mensal de FGTS: {formatBRL(results.depositoMensal)}{' '}
                (8% do salário bruto)
              </p>
            </div>
          )}

          <AdPlaceholder format="banner" />

          {/* Monthly breakdown table */}
          {results && results.rows.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Evolução mensal
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Mês
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Depósito
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Rendimento
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Saldo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedRows.map((row) => (
                      <tr
                        key={row.month}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                        <td className="px-3 py-2">{row.month}</td>
                        <td className="px-3 py-2 text-teal-600 dark:text-teal-400">
                          {formatBRL(row.deposit)}
                        </td>
                        <td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">
                          {formatBRL(row.interest)}
                        </td>
                        <td className="px-3 py-2 font-medium">
                          {formatBRL(row.balance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {results.rows.length > 12 && (
                <button
                  onClick={() => setShowFullTable(!showFullTable)}
                  className="mt-4 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
                >
                  {showFullTable
                    ? 'Mostrar menos'
                    : `Mostrar todos os ${results.rows.length} meses`}
                </button>
              )}
            </div>
          )}

          {/* SEO Content */}
          <div className="calc-card prose prose-sm max-w-none dark:prose-invert">
            <h2>O que é o FGTS?</h2>
            <p>
              O Fundo de Garantia do Tempo de Serviço (FGTS) é um direito de
              todo trabalhador brasileiro com carteira assinada. Todo mês, o
              empregador deposita 8% do salário bruto em uma conta vinculada na
              Caixa Econômica Federal.
            </p>

            <h3>Como o FGTS rende?</h3>
            <p>
              O saldo do FGTS é corrigido pela Taxa Referencial (TR) mais juros
              de 3% ao ano, creditados mensalmente. Embora o rendimento seja
              inferior a outras aplicações, o FGTS funciona como uma poupança
              forçada e oferece proteção ao trabalhador em situações específicas.
            </p>

            <h3>Quando posso sacar o FGTS?</h3>
            <p>
              O saque do FGTS é permitido em situações como: demissão sem justa
              causa, aposentadoria, compra da casa própria, doenças graves,
              desastres naturais e pelo saque-aniversário (modalidade opcional
              que permite saques anuais parciais).
            </p>

            <h3>Multa de 40% do FGTS</h3>
            <p>
              Na demissão sem justa causa, o empregador deve pagar uma multa
              rescisória de 40% sobre o total depositado no FGTS durante o
              contrato de trabalho. Esse valor é depositado na conta vinculada
              do trabalhador.
            </p>

            <h3>Como usar esta calculadora</h3>
            <p>
              Informe seu salário bruto mensal e o número de meses trabalhados.
              A calculadora simula os depósitos mensais de 8% e aplica o
              rendimento composto mês a mês. Você também pode ajustar a taxa de
              rendimento e incluir um saldo inicial, caso já tenha valores
              acumulados.
            </p>
          </div>
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}
