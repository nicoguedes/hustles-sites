'use client';

import { useState } from 'react';
import { MoneyInput } from '@hustles/ui';
import {
  TAX_YEAR, calcINSS, calcIRTabela, calcRedutorIR, IR_DEDUCAO_DEPENDENTE, IR_DESCONTO_SIMPLIFICADO,
} from '../../../data/br-tax';

function formatBRL(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }
function formatPct(v: number) { return v.toFixed(2).replace('.', ',') + '%'; }

export function ImpostoDeRenda() {
  const [salario, setSalario] = useState(8000);
  const [dependentes, setDependentes] = useState('0');
  const [outrasDeducoes, setOutrasDeducoes] = useState(0);

  const dependentesNum = Math.max(0, parseInt(dependentes) || 0);
  const descontoINSS = calcINSS(salario);
  const deducaoDependentes = dependentesNum * IR_DEDUCAO_DEPENDENTE;
  // The paying source applies whichever is more favorable: legal deductions or the simplified discount.
  const deducoesLegais = descontoINSS + deducaoDependentes + outrasDeducoes;
  const usaSimplificado = IR_DESCONTO_SIMPLIFICADO > deducoesLegais;
  const deducaoAplicada = usaSimplificado ? IR_DESCONTO_SIMPLIFICADO : deducoesLegais;
  const baseCalculo = Math.max(salario - deducaoAplicada, 0);
  const { imposto: impostoTabela, faixa: faixaIR, aliquota: aliquotaIR } = calcIRTabela(baseCalculo);
  // Lei 15.270/2025: monthly reduction (zero tax up to R$ 5.000 of taxable income, phased out up to R$ 7.350).
  const redutor = calcRedutorIR(salario, impostoTabela);
  const impostoRenda = Math.max(impostoTabela - redutor, 0);
  const salarioLiquido = salario - descontoINSS - impostoRenda;
  const aliquotaEfetivaTotal = salario > 0 ? ((descontoINSS + impostoRenda) / salario) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: `Calculadora de Imposto de Renda ${TAX_YEAR}`, url: 'https://calcfree.org/pt-br/imposto-de-renda', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calculadora de Imposto de Renda {TAX_YEAR}</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Simule o Imposto de Renda sobre seu salário com desconto automático do INSS, dedução por dependentes, desconto simplificado e a redução da Lei 15.270/2025 (isenção até R$ 5.000).</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="salario" className="calc-label">Salário bruto mensal (R$)</label><MoneyInput id="salario" value={salario} onChange={setSalario} locale="pt-BR" className="calc-input" /></div>
              <div><label htmlFor="dependentes" className="calc-label">Número de dependentes</label><input id="dependentes" type="number" className="calc-input" value={dependentes} onChange={(e) => setDependentes(e.target.value)} min="0" max="10" step="1" /></div>
              <div className="sm:col-span-2"><label htmlFor="outrasDeducoes" className="calc-label">Outras deduções (R$)</label><MoneyInput id="outrasDeducoes" value={outrasDeducoes} onChange={setOutrasDeducoes} locale="pt-BR" className="calc-input" /></div>
            </div>
          </div>
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Resultado</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Salário líquido</p><p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatBRL(salarioLiquido)}</p></div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total descontos</p><p className="text-lg sm:text-xl font-bold text-teal-600 dark:text-teal-400">{formatBRL(descontoINSS + impostoRenda)}</p></div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Alíquota efetiva total</p><p className="text-lg sm:text-xl font-bold text-cyan-600 dark:text-cyan-400">{formatPct(aliquotaEfetivaTotal)}</p></div>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="text-gray-700 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700"><td className="py-2 font-medium">Salário bruto</td><td className="py-2 text-right">{formatBRL(salario)}</td></tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2 text-red-600 dark:text-red-400">(-) Desconto INSS</td><td className="py-2 text-right text-red-600 dark:text-red-400">{formatBRL(descontoINSS)}</td></tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2">Dedução aplicada {usaSimplificado ? '(desconto simplificado)' : '(INSS + dependentes + outras)'}</td><td className="py-2 text-right">{formatBRL(deducaoAplicada)}</td></tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700 font-semibold"><td className="py-2">(=) Base de cálculo do IR</td><td className="py-2 text-right">{formatBRL(baseCalculo)}</td></tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2">Faixa do IR: <span className="font-medium text-emerald-600 dark:text-emerald-400">{faixaIR}</span></td><td className="py-2 text-right">{aliquotaIR > 0 ? formatPct(aliquotaIR) : 'Isento'}</td></tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2">IR pela tabela progressiva</td><td className="py-2 text-right">{formatBRL(impostoTabela)}</td></tr>
                  {redutor > 0 && <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2 text-emerald-600 dark:text-emerald-400">(−) Redução do IR (Lei 15.270/2025)</td><td className="py-2 text-right text-emerald-600 dark:text-emerald-400">{formatBRL(redutor)}</td></tr>}
                  <tr className="border-b border-gray-100 dark:border-gray-800"><td className="py-2 text-red-600 dark:text-red-400">(-) Imposto de Renda devido</td><td className="py-2 text-right text-red-600 dark:text-red-400">{formatBRL(impostoRenda)}</td></tr>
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
