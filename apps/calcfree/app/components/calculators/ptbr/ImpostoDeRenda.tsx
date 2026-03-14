'use client';

import { useState } from 'react';
import { calcINSS, calcIRRF, IR_BRACKETS, IR_DEDUCAO_DEPENDENTE, MoneyInput } from '@hustles/ui';

function formatBRL(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }
function formatPct(v: number) { return v.toFixed(2).replace('.', ',') + '%'; }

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
  const [salario, setSalario] = useState(8000);
  const [dependentes, setDependentes] = useState('0');
  const [outrasDeducoes, setOutrasDeducoes] = useState(0);

  const dependentesNum = parseInt(dependentes) || 0;
  const descontoINSS = calcINSS(salario);
  const deducaoDependentes = dependentesNum * IR_DEDUCAO_DEPENDENTE;
  const baseCalculo = Math.max(salario - descontoINSS - deducaoDependentes - outrasDeducoes, 0);
  const { imposto: impostoRenda, faixa: faixaIR, aliquota: aliquotaIR } = calcularIR(baseCalculo);
  const salarioLiquido = salario - descontoINSS - impostoRenda;
  const aliquotaEfetivaTotal = salario > 0 ? ((descontoINSS + impostoRenda) / salario) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de Imposto de Renda 2025', url: 'https://calcfree.org/pt-br/imposto-de-renda', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Como é calculado o Imposto de Renda sobre o salário?',
                acceptedAnswer: { '@type': 'Answer', text: 'O IR é calculado sobre a base de cálculo, que é o salário bruto menos o desconto do INSS, dedução por dependentes e outras deduções legais. Sobre essa base, aplica-se a tabela progressiva do IR com alíquotas de 0% a 27,5%.' },
              },
              {
                '@type': 'Question',
                name: 'Quem é isento de Imposto de Renda em 2025?',
                acceptedAnswer: { '@type': 'Answer', text: 'Em 2025, estão isentos de IR os contribuintes cuja base de cálculo mensal não ultrapasse R$ 2.259,20. Isso inclui o desconto simplificado de R$ 564,80, beneficiando quem recebe até dois salários mínimos.' },
              },
              {
                '@type': 'Question',
                name: 'O INSS é descontado antes do Imposto de Renda?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim. O desconto do INSS é feito primeiro sobre o salário bruto. O valor do INSS é deduzido para chegar à base de cálculo do Imposto de Renda. Por isso, o INSS reduz o valor sobre o qual o IR é cobrado.' },
              },
              {
                '@type': 'Question',
                name: 'Quanto posso deduzir por dependente no IR?',
                acceptedAnswer: { '@type': 'Answer', text: 'Em 2025, a dedução por dependente no Imposto de Renda é de R$ 189,59 por dependente por mês. Podem ser considerados dependentes: filhos até 21 anos (ou 24 se universitários), cônjuge e pais sob determinadas condições.' },
              },
            ],
          }),
        }}
      />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calculadora de Imposto de Renda 2025</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Simule o Imposto de Renda sobre seu salário com desconto automático do INSS, dedução por dependentes e alíquotas progressivas.</p>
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
