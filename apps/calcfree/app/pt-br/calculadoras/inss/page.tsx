'use client';

import { useState } from 'react';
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

const INSS_TIERS = [
  { min: 0, max: 1518.0, rate: 0.075 },
  { min: 1518.01, max: 2793.88, rate: 0.09 },
  { min: 2793.89, max: 5585.89, rate: 0.12 },
  { min: 5585.9, max: 7786.02, rate: 0.14 },
];

interface TierResult {
  faixa: number;
  baseCalculo: number;
  aliquota: number;
  valor: number;
}

function calcularINSS(salario: number): {
  tiers: TierResult[];
  totalDesconto: number;
} {
  const tiers: TierResult[] = [];
  let totalDesconto = 0;
  const salarioLimitado = Math.min(salario, 7786.02);

  for (let i = 0; i < INSS_TIERS.length; i++) {
    const tier = INSS_TIERS[i];
    if (salarioLimitado <= 0 || salarioLimitado < tier.min) {
      tiers.push({
        faixa: i + 1,
        baseCalculo: 0,
        aliquota: tier.rate,
        valor: 0,
      });
      continue;
    }

    const limiteInferior = i === 0 ? 0 : INSS_TIERS[i - 1].max;
    const baseCalculo = Math.min(salarioLimitado, tier.max) - limiteInferior;
    const valor = baseCalculo > 0 ? baseCalculo * tier.rate : 0;

    tiers.push({
      faixa: i + 1,
      baseCalculo: Math.max(baseCalculo, 0),
      aliquota: tier.rate,
      valor: Math.max(valor, 0),
    });

    totalDesconto += Math.max(valor, 0);
  }

  return { tiers, totalDesconto };
}

export default function CalculadoraINSSPage() {
  const [salario, setSalario] = useState<string>('5000');

  const salarioNum = parseFloat(salario) || 0;
  const { tiers, totalDesconto } = calcularINSS(salarioNum);
  const salarioAposINSS = salarioNum - totalDesconto;
  const aliquotaEfetiva = salarioNum > 0 ? (totalDesconto / salarioNum) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de INSS 2025',
            url: 'https://calcfree.org/pt-br/calculadoras/inss',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'pt-BR',
            description:
              'Calcule o desconto do INSS sobre seu salário com as alíquotas progressivas atualizadas de 2025.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de INSS 2025
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calcule o desconto do INSS sobre seu salário com as alíquotas
          progressivas atualizadas de 2025.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Input */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="salario" className="calc-label">
                  Salário bruto (R$)
                </label>
                <input
                  id="salario"
                  type="number"
                  className="calc-input"
                  value={salario}
                  onChange={(e) => setSalario(e.target.value)}
                  min="0"
                  step="100"
                  placeholder="5000"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Resultado
            </h2>

            {/* Summary cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Desconto INSS
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatBRL(totalDesconto)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Salário após INSS
                </p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {formatBRL(salarioAposINSS)}
                </p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Alíquota efetiva
                </p>
                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                  {formatPct(aliquotaEfetiva)}
                </p>
              </div>
            </div>

            {/* Tier breakdown table */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">
                      Faixa
                    </th>
                    <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">
                      Base de cálculo
                    </th>
                    <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">
                      Alíquota
                    </th>
                    <th className="pb-2 text-right font-medium text-gray-500 dark:text-gray-400">
                      Valor
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 dark:text-gray-300">
                  {tiers.map((tier) => (
                    <tr
                      key={tier.faixa}
                      className="border-b border-gray-100 dark:border-gray-800"
                    >
                      <td className="py-2">
                        {tier.faixa === 1 && 'Até R$ 1.518,00'}
                        {tier.faixa === 2 && 'R$ 1.518,01 a R$ 2.793,88'}
                        {tier.faixa === 3 && 'R$ 2.793,89 a R$ 5.585,89'}
                        {tier.faixa === 4 && 'R$ 5.585,90 a R$ 7.786,02'}
                      </td>
                      <td className="py-2">{formatBRL(tier.baseCalculo)}</td>
                      <td className="py-2">
                        {(tier.aliquota * 100).toFixed(1).replace('.', ',')}%
                      </td>
                      <td className="py-2 text-right">{formatBRL(tier.valor)}</td>
                    </tr>
                  ))}
                  <tr className="font-semibold text-gray-900 dark:text-white">
                    <td className="pt-3" colSpan={3}>
                      Total desconto INSS
                    </td>
                    <td className="pt-3 text-right text-emerald-600 dark:text-emerald-400">
                      {formatBRL(totalDesconto)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Ad placeholder */}
          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Como funciona o desconto do INSS?</h2>
            <p>
              O INSS (Instituto Nacional do Seguro Social) é a contribuição
              obrigatória que todo trabalhador com carteira assinada paga
              mensalmente. Esse desconto é utilizado para financiar benefícios
              como aposentadoria, auxílio-doença, salário-maternidade e pensão
              por morte.
            </p>

            <h3>Alíquotas progressivas do INSS em 2025</h3>
            <p>
              Desde a Reforma da Previdência de 2019, o cálculo do INSS passou a
              ser feito de forma progressiva, semelhante ao Imposto de Renda.
              Isso significa que cada faixa salarial é tributada com uma alíquota
              diferente:
            </p>
            <ul>
              <li>
                <strong>Faixa 1:</strong> até R$ 1.518,00 — alíquota de 7,5%
              </li>
              <li>
                <strong>Faixa 2:</strong> de R$ 1.518,01 até R$ 2.793,88 —
                alíquota de 9%
              </li>
              <li>
                <strong>Faixa 3:</strong> de R$ 2.793,89 até R$ 5.585,89 —
                alíquota de 12%
              </li>
              <li>
                <strong>Faixa 4:</strong> de R$ 5.585,90 até R$ 7.786,02 —
                alíquota de 14%
              </li>
            </ul>

            <h3>O que é o teto do INSS?</h3>
            <p>
              O teto do INSS em 2025 é de R$ 7.786,02. Isso significa que, mesmo
              que o trabalhador ganhe mais do que esse valor, a contribuição ao
              INSS será calculada somente até esse limite. O valor máximo de
              desconto do INSS é de aproximadamente R$ 908,85.
            </p>

            <h3>O que é a alíquota efetiva?</h3>
            <p>
              A alíquota efetiva é o percentual real que você paga de INSS em
              relação ao seu salário bruto. Como o cálculo é progressivo, a
              alíquota efetiva será sempre menor do que a alíquota da faixa mais
              alta em que seu salário se enquadra.
            </p>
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
