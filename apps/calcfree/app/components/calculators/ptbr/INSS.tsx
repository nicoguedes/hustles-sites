'use client';

import { useState } from 'react';
import { MoneyInput } from '@hustles/ui';
import { INSS_BRACKETS, INSS_TETO, TAX_YEAR } from '../../../data/br-tax';

function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

function formatPct(value: number): string {
  return value.toFixed(2).replace('.', ',') + '%';
}

interface TierResult { faixa: number; baseCalculo: number; aliquota: number; valor: number; }

function calcularINSSDetalhado(salario: number): { tiers: TierResult[]; totalDesconto: number } {
  const tiers: TierResult[] = [];
  let totalDesconto = 0;
  const salarioLimitado = Math.min(salario, INSS_TETO);
  for (let i = 0; i < INSS_BRACKETS.length; i++) {
    const tier = INSS_BRACKETS[i];
    if (salarioLimitado <= 0 || salarioLimitado < tier.min) { tiers.push({ faixa: i + 1, baseCalculo: 0, aliquota: tier.rate, valor: 0 }); continue; }
    const limiteInferior = i === 0 ? 0 : INSS_BRACKETS[i - 1].max;
    const baseCalculo = Math.min(salarioLimitado, tier.max) - limiteInferior;
    const valor = baseCalculo > 0 ? baseCalculo * tier.rate : 0;
    tiers.push({ faixa: i + 1, baseCalculo: Math.max(baseCalculo, 0), aliquota: tier.rate, valor: Math.max(valor, 0) });
    totalDesconto += Math.max(valor, 0);
  }
  return { tiers, totalDesconto };
}

export function INSS() {
  const [salario, setSalario] = useState<number>(5000);
  const { tiers, totalDesconto } = calcularINSSDetalhado(salario);
  const salarioAposINSS = salario - totalDesconto;
  const aliquotaEfetiva = salario > 0 ? (totalDesconto / salario) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: `Calculadora de INSS ${TAX_YEAR}`, url: 'https://calcfree.org/pt-br/inss', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', description: `Calcule o desconto do INSS sobre seu salário com as alíquotas progressivas atualizadas de ${TAX_YEAR}.`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calculadora de INSS {TAX_YEAR}</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Calcule o desconto do INSS sobre seu salário com as alíquotas progressivas atualizadas de {TAX_YEAR}.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="salario" className="calc-label">Salário bruto (R$)</label>
                <MoneyInput id="salario" value={salario} onChange={setSalario} locale="pt-BR" className="calc-input" />
              </div>
            </div>
          </div>
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Resultado</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Desconto INSS</p>
                <p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatBRL(totalDesconto)}</p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Salário após INSS</p>
                <p className="text-lg sm:text-xl font-bold text-teal-600 dark:text-teal-400">{formatBRL(salarioAposINSS)}</p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Alíquota efetiva</p>
                <p className="text-lg sm:text-xl font-bold text-cyan-600 dark:text-cyan-400">{formatPct(aliquotaEfetiva)}</p>
              </div>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">Faixa</th>
                    <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">Base de cálculo</th>
                    <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">Alíquota</th>
                    <th className="pb-2 text-right font-medium text-gray-500 dark:text-gray-400">Valor</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 dark:text-gray-300">
                  {tiers.map((tier) => (
                    <tr key={tier.faixa} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-2">
                        {tier.faixa === 1
                          ? `Até ${formatBRL(INSS_BRACKETS[0].max)}`
                          : `${formatBRL(INSS_BRACKETS[tier.faixa - 1].min)} a ${formatBRL(INSS_BRACKETS[tier.faixa - 1].max)}`}
                      </td>
                      <td className="py-2">{formatBRL(tier.baseCalculo)}</td>
                      <td className="py-2">{(tier.aliquota * 100).toFixed(1).replace('.', ',')}%</td>
                      <td className="py-2 text-right">{formatBRL(tier.valor)}</td>
                    </tr>
                  ))}
                  <tr className="font-semibold text-gray-900 dark:text-white">
                    <td className="pt-3" colSpan={3}>Total desconto INSS</td>
                    <td className="pt-3 text-right text-emerald-600 dark:text-emerald-400">{formatBRL(totalDesconto)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Como funciona o desconto do INSS?</h2>
            <p>O INSS (Instituto Nacional do Seguro Social) é a contribuição obrigatória que todo trabalhador com carteira assinada paga mensalmente. Esse desconto é utilizado para financiar benefícios como aposentadoria, auxílio-doença, salário-maternidade e pensão por morte.</p>
            <h3>Alíquotas progressivas do INSS em {TAX_YEAR}</h3>
            <p>Desde a Reforma da Previdência de 2019, o cálculo do INSS passou a ser feito de forma progressiva, semelhante ao Imposto de Renda. Isso significa que cada faixa salarial é tributada com uma alíquota diferente.</p>
            <p>Em {TAX_YEAR}, as faixas são: 7,5% até {formatBRL(INSS_BRACKETS[0].max)}; 9% de {formatBRL(INSS_BRACKETS[1].min)} a {formatBRL(INSS_BRACKETS[1].max)}; 12% de {formatBRL(INSS_BRACKETS[2].min)} a {formatBRL(INSS_BRACKETS[2].max)}; e 14% de {formatBRL(INSS_BRACKETS[3].min)} até o teto de {formatBRL(INSS_TETO)} (Portaria Interministerial MPS/MF nº 13/2026). Quem ganha acima do teto contribui sobre o teto.</p>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}
