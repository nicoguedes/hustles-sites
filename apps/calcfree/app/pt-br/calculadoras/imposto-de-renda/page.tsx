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

/* ── INSS 2025 progressive tiers ── */
const INSS_TIERS = [
  { min: 0, max: 1518.0, rate: 0.075 },
  { min: 1518.01, max: 2793.88, rate: 0.09 },
  { min: 2793.89, max: 5585.89, rate: 0.12 },
  { min: 5585.9, max: 7786.02, rate: 0.14 },
];

interface INSSTierResult {
  faixa: number;
  baseCalculo: number;
  aliquota: number;
  valor: number;
}

function calcularINSS(salario: number): {
  tiers: INSSTierResult[];
  totalDesconto: number;
} {
  const tiers: INSSTierResult[] = [];
  let totalDesconto = 0;
  const salarioLimitado = Math.min(salario, 7786.02);

  for (let i = 0; i < INSS_TIERS.length; i++) {
    const tier = INSS_TIERS[i];
    if (salarioLimitado <= 0 || salarioLimitado < tier.min) {
      tiers.push({ faixa: i + 1, baseCalculo: 0, aliquota: tier.rate, valor: 0 });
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

/* ── IR 2025 brackets ── */
const IR_BRACKETS = [
  { max: 2259.2, rate: 0, deduction: 0, label: 'Isento' },
  { max: 2826.65, rate: 0.075, deduction: 169.44, label: '7,5%' },
  { max: 3751.05, rate: 0.15, deduction: 381.44, label: '15%' },
  { max: 4664.68, rate: 0.225, deduction: 662.77, label: '22,5%' },
  { max: Infinity, rate: 0.275, deduction: 896.0, label: '27,5%' },
];

const DEDUCAO_DEPENDENTE = 189.59;

function calcularIR(baseCalculo: number): {
  imposto: number;
  faixa: string;
  aliquota: number;
} {
  if (baseCalculo <= 0) {
    return { imposto: 0, faixa: 'Isento', aliquota: 0 };
  }

  for (const bracket of IR_BRACKETS) {
    if (baseCalculo <= bracket.max) {
      const imposto = Math.max(baseCalculo * bracket.rate - bracket.deduction, 0);
      return { imposto, faixa: bracket.label, aliquota: bracket.rate * 100 };
    }
  }

  // Fallback (should not reach)
  const last = IR_BRACKETS[IR_BRACKETS.length - 1];
  return {
    imposto: Math.max(baseCalculo * last.rate - last.deduction, 0),
    faixa: last.label,
    aliquota: last.rate * 100,
  };
}

export default function CalculadoraImpostoDeRendaPage() {
  const [salario, setSalario] = useState<string>('8000');
  const [dependentes, setDependentes] = useState<string>('0');
  const [outrasDeducoes, setOutrasDeducoes] = useState<string>('0');

  const salarioNum = parseFloat(salario) || 0;
  const dependentesNum = parseInt(dependentes) || 0;
  const outrasDeducoesNum = parseFloat(outrasDeducoes) || 0;

  // Step 1: INSS
  const { tiers: inssTiers, totalDesconto: descontoINSS } = calcularINSS(salarioNum);

  // Step 2: Base de cálculo
  const deducaoDependentes = dependentesNum * DEDUCAO_DEPENDENTE;
  const baseCalculo = Math.max(
    salarioNum - descontoINSS - deducaoDependentes - outrasDeducoesNum,
    0
  );

  // Step 3: IR
  const { imposto: impostoRenda, faixa: faixaIR, aliquota: aliquotaIR } =
    calcularIR(baseCalculo);

  // Final
  const salarioLiquido = salarioNum - descontoINSS - impostoRenda;
  const aliquotaEfetivaTotal =
    salarioNum > 0 ? ((descontoINSS + impostoRenda) / salarioNum) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Imposto de Renda 2025',
            url: 'https://calcfree.org/pt-br/calculadoras/imposto-de-renda',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'pt-BR',
            description:
              'Calcule o Imposto de Renda sobre seu salário com desconto automático do INSS e alíquotas progressivas de 2025.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Imposto de Renda 2025
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simule o Imposto de Renda sobre seu salário com desconto automático do
          INSS, dedução por dependentes e alíquotas progressivas.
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
                  placeholder="8000"
                />
              </div>
              <div>
                <label htmlFor="dependentes" className="calc-label">
                  Número de dependentes
                </label>
                <input
                  id="dependentes"
                  type="number"
                  className="calc-input"
                  value={dependentes}
                  onChange={(e) => setDependentes(e.target.value)}
                  min="0"
                  max="10"
                  step="1"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="outrasDeducoes" className="calc-label">
                  Outras deduções (R$)
                </label>
                <input
                  id="outrasDeducoes"
                  type="number"
                  className="calc-input"
                  value={outrasDeducoes}
                  onChange={(e) => setOutrasDeducoes(e.target.value)}
                  min="0"
                  step="50"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Results breakdown */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Resultado
            </h2>

            {/* Summary cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Salário líquido
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatBRL(salarioLiquido)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total descontos
                </p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {formatBRL(descontoINSS + impostoRenda)}
                </p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Alíquota efetiva total
                </p>
                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                  {formatPct(aliquotaEfetivaTotal)}
                </p>
              </div>
            </div>

            {/* Detailed breakdown */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="text-gray-700 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-2 font-medium">Salário bruto</td>
                    <td className="py-2 text-right">{formatBRL(salarioNum)}</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 text-red-600 dark:text-red-400">
                      (-) Desconto INSS
                    </td>
                    <td className="py-2 text-right text-red-600 dark:text-red-400">
                      {formatBRL(descontoINSS)}
                    </td>
                  </tr>
                  {dependentesNum > 0 && (
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-2 text-red-600 dark:text-red-400">
                        (-) Dedução por dependentes ({dependentesNum} x{' '}
                        {formatBRL(DEDUCAO_DEPENDENTE)})
                      </td>
                      <td className="py-2 text-right text-red-600 dark:text-red-400">
                        {formatBRL(deducaoDependentes)}
                      </td>
                    </tr>
                  )}
                  {outrasDeducoesNum > 0 && (
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-2 text-red-600 dark:text-red-400">
                        (-) Outras deduções
                      </td>
                      <td className="py-2 text-right text-red-600 dark:text-red-400">
                        {formatBRL(outrasDeducoesNum)}
                      </td>
                    </tr>
                  )}
                  <tr className="border-b border-gray-200 dark:border-gray-700 font-semibold">
                    <td className="py-2">(=) Base de cálculo</td>
                    <td className="py-2 text-right">{formatBRL(baseCalculo)}</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2">
                      Faixa do IR:{' '}
                      <span className="font-medium text-emerald-600 dark:text-emerald-400">
                        {faixaIR}
                      </span>
                    </td>
                    <td className="py-2 text-right">
                      {aliquotaIR > 0 ? formatPct(aliquotaIR) : 'Isento'}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 text-red-600 dark:text-red-400">
                      (-) Imposto de Renda
                    </td>
                    <td className="py-2 text-right text-red-600 dark:text-red-400">
                      {formatBRL(impostoRenda)}
                    </td>
                  </tr>
                  <tr className="font-bold text-gray-900 dark:text-white text-base">
                    <td className="pt-3">(=) Salário líquido</td>
                    <td className="pt-3 text-right text-emerald-600 dark:text-emerald-400">
                      {formatBRL(salarioLiquido)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* INSS breakdown */}
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                Detalhamento do INSS
              </h3>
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
                  {inssTiers.map((tier) => (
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
                      Total INSS
                    </td>
                    <td className="pt-3 text-right text-emerald-600 dark:text-emerald-400">
                      {formatBRL(descontoINSS)}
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
            <h2>Como funciona o Imposto de Renda sobre o salário?</h2>
            <p>
              O Imposto de Renda Retido na Fonte (IRRF) é descontado
              diretamente do salário do trabalhador todos os meses. O cálculo
              considera o salário bruto, o desconto do INSS, deduções por
              dependentes e outras deduções legais.
            </p>

            <h3>Passo a passo do cálculo</h3>
            <ol>
              <li>
                <strong>Desconto do INSS:</strong> primeiro, calcula-se o valor
                do INSS usando as alíquotas progressivas (7,5% a 14%).
              </li>
              <li>
                <strong>Dedução por dependentes:</strong> cada dependente gera
                uma dedução de R$ 189,59 na base de cálculo.
              </li>
              <li>
                <strong>Base de cálculo:</strong> salário bruto menos INSS,
                deduções por dependentes e outras deduções.
              </li>
              <li>
                <strong>Aplicação da tabela do IR:</strong> a alíquota e a
                parcela a deduzir são aplicadas conforme a faixa da base de
                cálculo.
              </li>
            </ol>

            <h3>Tabela do Imposto de Renda 2025</h3>
            <ul>
              <li>
                <strong>Até R$ 2.259,20:</strong> isento
              </li>
              <li>
                <strong>De R$ 2.259,21 até R$ 2.826,65:</strong> 7,5% (dedução
                de R$ 169,44)
              </li>
              <li>
                <strong>De R$ 2.826,66 até R$ 3.751,05:</strong> 15% (dedução
                de R$ 381,44)
              </li>
              <li>
                <strong>De R$ 3.751,06 até R$ 4.664,68:</strong> 22,5% (dedução
                de R$ 662,77)
              </li>
              <li>
                <strong>Acima de R$ 4.664,68:</strong> 27,5% (dedução de
                R$ 896,00)
              </li>
            </ul>

            <h3>O que é a alíquota efetiva total?</h3>
            <p>
              A alíquota efetiva total representa o percentual real do seu
              salário bruto que é descontado somando INSS e Imposto de Renda.
              Esse valor é sempre inferior à soma das alíquotas nominais, pois
              ambos os tributos utilizam faixas progressivas.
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
