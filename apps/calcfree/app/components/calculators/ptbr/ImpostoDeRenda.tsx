'use client';

import { useState } from 'react';

function formatBRL(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }
function formatPct(v: number) { return v.toFixed(2).replace('.', ',') + '%'; }

const INSS_TIERS = [
  { min: 0, max: 1518.0, rate: 0.075 },
  { min: 1518.01, max: 2793.88, rate: 0.09 },
  { min: 2793.89, max: 5585.89, rate: 0.12 },
  { min: 5585.9, max: 7786.02, rate: 0.14 },
];

function calcularINSS(salario: number) {
  let totalDesconto = 0;
  const salarioLimitado = Math.min(salario, 7786.02);
  for (let i = 0; i < INSS_TIERS.length; i++) {
    const tier = INSS_TIERS[i];
    if (salarioLimitado <= 0 || salarioLimitado < tier.min) continue;
    const limiteInferior = i === 0 ? 0 : INSS_TIERS[i - 1].max;
    const baseCalculo = Math.min(salarioLimitado, tier.max) - limiteInferior;
    const valor = baseCalculo > 0 ? baseCalculo * tier.rate : 0;
    totalDesconto += Math.max(valor, 0);
  }
  return totalDesconto;
}

const IR_BRACKETS = [
  { max: 2259.2, rate: 0, deduction: 0, label: 'Isento' },
  { max: 2826.65, rate: 0.075, deduction: 169.44, label: '7,5%' },
  { max: 3751.05, rate: 0.15, deduction: 381.44, label: '15%' },
  { max: 4664.68, rate: 0.225, deduction: 662.77, label: '22,5%' },
  { max: Infinity, rate: 0.275, deduction: 896.0, label: '27,5%' },
];
const DEDUCAO_DEPENDENTE = 189.59;

function calcularIR(baseCalculo: number) {
  if (baseCalculo <= 0) return { imposto: 0, faixa: 'Isento', aliquota: 0 };
  for (const bracket of IR_BRACKETS) {
    if (baseCalculo <= bracket.max) {
      return { imposto: Math.max(baseCalculo * bracket.rate - bracket.deduction, 0), faixa: bracket.label, aliquota: bracket.rate * 100 };
    }
  }
  const last = IR_BRACKETS[IR_BRACKETS.length - 1];
  return { imposto: Math.max(baseCalculo * last.rate - last.deduction, 0), faixa: last.label, aliquota: last.rate * 100 };
}

export function ImpostoDeRenda() {
  const [salario, setSalario] = useState('8000');
  const [dependentes, setDependentes] = useState('0');
  const [outrasDeducoes, setOutrasDeducoes] = useState('0');

  const salarioNum = parseFloat(salario) || 0;
  const dependentesNum = parseInt(dependentes) || 0;
  const outrasDeducoesNum = parseFloat(outrasDeducoes) || 0;
  const descontoINSS = calcularINSS(salarioNum);
  const deducaoDependentes = dependentesNum * DEDUCAO_DEPENDENTE;
  const baseCalculo = Math.max(salarioNum - descontoINSS - deducaoDependentes - outrasDeducoesNum, 0);
  const { imposto: impostoRenda, faixa: faixaIR, aliquota: aliquotaIR } = calcularIR(baseCalculo);
  const salarioLiquido = salarioNum - descontoINSS - impostoRenda;
  const aliquotaEfetivaTotal = salarioNum > 0 ? ((descontoINSS + impostoRenda) / salarioNum) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de Imposto de Renda 2025', url: 'https://calcfree.org/pt-br/imposto-de-renda', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calculadora de Imposto de Renda 2025</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Simule o Imposto de Renda sobre seu salário com desconto automático do INSS, dedução por dependentes e alíquotas progressivas.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="salario" className="calc-label">Salário bruto mensal (R$)</label><input id="salario" type="number" className="calc-input" value={salario} onChange={(e) => setSalario(e.target.value)} min="0" step="100" /></div>
              <div><label htmlFor="dependentes" className="calc-label">Número de dependentes</label><input id="dependentes" type="number" className="calc-input" value={dependentes} onChange={(e) => setDependentes(e.target.value)} min="0" max="10" step="1" /></div>
              <div className="sm:col-span-2"><label htmlFor="outrasDeducoes" className="calc-label">Outras deduções (R$)</label><input id="outrasDeducoes" type="number" className="calc-input" value={outrasDeducoes} onChange={(e) => setOutrasDeducoes(e.target.value)} min="0" step="50" /></div>
            </div>
          </div>
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Resultado</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Salário líquido</p><p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatBRL(salarioLiquido)}</p></div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total descontos</p><p className="text-2xl font-bold text-teal-600 dark:text-teal-400">{formatBRL(descontoINSS + impostoRenda)}</p></div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Alíquota efetiva total</p><p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{formatPct(aliquotaEfetivaTotal)}</p></div>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="text-gray-700 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700"><td className="py-2 font-medium">Salário bruto</td><td className="py-2 text-right">{formatBRL(salarioNum)}</td></tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2 text-red-600 dark:text-red-400">(-) Desconto INSS</td><td className="py-2 text-right text-red-600 dark:text-red-400">{formatBRL(descontoINSS)}</td></tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700 font-semibold"><td className="py-2">(=) Base de cálculo</td><td className="py-2 text-right">{formatBRL(baseCalculo)}</td></tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2">Faixa do IR: <span className="font-medium text-emerald-600 dark:text-emerald-400">{faixaIR}</span></td><td className="py-2 text-right">{aliquotaIR > 0 ? formatPct(aliquotaIR) : 'Isento'}</td></tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2 text-red-600 dark:text-red-400">(-) Imposto de Renda</td><td className="py-2 text-right text-red-600 dark:text-red-400">{formatBRL(impostoRenda)}</td></tr>
                  <tr className="font-bold text-gray-900 dark:text-white text-base"><td className="pt-3">(=) Salário líquido</td><td className="pt-3 text-right text-emerald-600 dark:text-emerald-400">{formatBRL(salarioLiquido)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}
