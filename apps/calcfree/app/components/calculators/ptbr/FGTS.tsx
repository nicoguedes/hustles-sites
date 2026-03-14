'use client';

import { useState, useMemo } from 'react';
import { useBrazilRates, MoneyInput } from '@hustles/ui';

function formatBRL(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }

interface MonthRow { month: number; deposit: number; interest: number; balance: number; }

export function FGTS() {
  const rates = useBrazilRates();
  const [salario, setSalario] = useState(3000);
  const [meses, setMeses] = useState('24');
  const [taxaAnual, setTaxaAnual] = useState('');
  const [saldoInicial, setSaldoInicial] = useState(0);
  const [showFullTable, setShowFullTable] = useState(false);

  const taxaEfetiva = taxaAnual !== '' ? (parseFloat(taxaAnual) || 0) : rates.fgtsYield;

  const results = useMemo(() => {
    const totalMeses = parseInt(meses) || 0;
    if (salario <= 0 || totalMeses <= 0) return null;
    const depositoMensal = salario * 0.08;
    const taxaMensal = taxaEfetiva / 100 / 12;
    const rows: MonthRow[] = [];
    let balance = saldoInicial;
    let totalDeposits = 0;
    let totalInterest = 0;
    for (let i = 1; i <= totalMeses; i++) {
      const newBalance = balance + depositoMensal;
      const interest = newBalance * taxaMensal;
      balance = newBalance + interest;
      totalDeposits += depositoMensal;
      totalInterest += interest;
      rows.push({ month: i, deposit: depositoMensal, interest, balance });
    }
    return { rows, totalDeposits, totalInterest, saldoFinal: balance, depositoMensal, saldoInicial };
  }, [salario, meses, taxaEfetiva, saldoInicial]);

  const displayedRows = results ? (showFullTable ? results.rows : results.rows.slice(0, 12)) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de FGTS', url: 'https://calcfree.org/pt-br/fgts', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Como funciona o depósito do FGTS?',
                acceptedAnswer: { '@type': 'Answer', text: 'O empregador deposita mensalmente 8% do salário bruto do trabalhador em uma conta vinculada ao FGTS. Esse depósito é obrigatório e não é descontado do salário — é um custo adicional para a empresa.' },
              },
              {
                '@type': 'Question',
                name: 'Qual é o rendimento do FGTS?',
                acceptedAnswer: { '@type': 'Answer', text: 'O FGTS rende Taxa Referencial (TR) + 3% ao ano. Esse rendimento é inferior à poupança e à inflação na maioria dos anos, o que significa que o poder de compra do saldo do FGTS tende a diminuir ao longo do tempo.' },
              },
              {
                '@type': 'Question',
                name: 'Quando posso sacar o FGTS?',
                acceptedAnswer: { '@type': 'Answer', text: 'O FGTS pode ser sacado em situações como: demissão sem justa causa, aposentadoria, compra da casa própria, doenças graves, calamidade pública e pelo saque-aniversário (parcela anual no mês de aniversário).' },
              },
              {
                '@type': 'Question',
                name: 'Como calcular o saldo acumulado do FGTS?',
                acceptedAnswer: { '@type': 'Answer', text: 'O saldo acumulado é a soma de todos os depósitos mensais (8% do salário) mais o rendimento composto (TR + 3% ao ano). Use esta calculadora para simular o saldo com base no seu salário e tempo de trabalho.' },
              },
            ],
          }),
        }}
      />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calculadora de FGTS</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Simule o saldo acumulado do seu FGTS com depósitos mensais e rendimento composto.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="salario" className="calc-label">Salário bruto mensal (R$)</label><MoneyInput id="salario" value={salario} onChange={setSalario} locale="pt-BR" className="calc-input" /></div>
              <div><label htmlFor="meses" className="calc-label">Meses trabalhados</label><input id="meses" type="number" className="calc-input" value={meses} onChange={(e) => setMeses(e.target.value)} min="1" step="1" /></div>
              <div><label htmlFor="taxaAnual" className="calc-label">Taxa de rendimento anual (%) {rates.loading ? '' : <span className="text-gray-400">— padrão: {rates.fgtsYield}%</span>}</label><input id="taxaAnual" type="number" className="calc-input" value={taxaAnual} onChange={(e) => setTaxaAnual(e.target.value)} min="0" max="20" step="0.1" placeholder={String(rates.fgtsYield)} /></div>
              <div><label htmlFor="saldoInicial" className="calc-label">Saldo inicial (R$) <span className="text-gray-400">— opcional</span></label><MoneyInput id="saldoInicial" value={saldoInicial} onChange={setSaldoInicial} locale="pt-BR" className="calc-input" /></div>
            </div>
          </div>
          {results && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Resultado</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total depositado</p><p className="text-lg sm:text-xl font-bold text-teal-600 dark:text-teal-400">{formatBRL(results.totalDeposits)}</p></div>
                <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Rendimento total</p><p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatBRL(results.totalInterest)}</p></div>
                <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Saldo final</p><p className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">{formatBRL(results.saldoFinal)}</p></div>
              </div>
            </div>
          )}
          {results && results.rows.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Evolução mensal</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-gray-200 dark:border-gray-700"><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Mês</th><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Depósito</th><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Rendimento</th><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Saldo</th></tr></thead>
                  <tbody>{displayedRows.map((row) => (<tr key={row.month} className="border-b border-gray-100 dark:border-gray-800"><td className="px-3 py-2">{row.month}</td><td className="px-3 py-2 text-teal-600 dark:text-teal-400">{formatBRL(row.deposit)}</td><td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">{formatBRL(row.interest)}</td><td className="px-3 py-2 font-medium">{formatBRL(row.balance)}</td></tr>))}</tbody>
                </table>
              </div>
              {results.rows.length > 12 && <button onClick={() => setShowFullTable(!showFullTable)} className="mt-4 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400">{showFullTable ? 'Mostrar menos' : `Mostrar todos os ${results.rows.length} meses`}</button>}
            </div>
          )}
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}
