'use client';

import { useState, useMemo } from 'react';
import { MoneyInput } from '@hustles/ui';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

export default function HorasExtrasPage() {
  const [salario, setSalario] = useState(5000);
  const [horasMensais, setHorasMensais] = useState(220);
  const [horasExtras50, setHorasExtras50] = useState(10);
  const [horasExtras100, setHorasExtras100] = useState(0);
  const [horasNoturnas, setHorasNoturnas] = useState(0);
  const [diasUteis, setDiasUteis] = useState(22);

  const resultado = useMemo(() => {
    const valorHora = salario / horasMensais;

    // Hora extra 50% (dias úteis)
    const valorHE50 = valorHora * 1.5;
    const totalHE50 = valorHE50 * horasExtras50;

    // Hora extra 100% (domingos e feriados)
    const valorHE100 = valorHora * 2;
    const totalHE100 = valorHE100 * horasExtras100;

    // Adicional noturno (20% sobre hora normal, das 22h às 5h)
    const valorNoturno = valorHora * 0.2;
    const totalNoturno = valorNoturno * horasNoturnas;

    // Total horas extras
    const totalHorasExtras = totalHE50 + totalHE100 + totalNoturno;

    // Reflexo no DSR (Descanso Semanal Remunerado)
    // DSR = (total HE no mês / dias úteis) × domingos e feriados
    const domingosFeriados = 30 - diasUteis;
    const reflexoDSR = diasUteis > 0 ? (totalHorasExtras / diasUteis) * domingosFeriados : 0;

    const totalComDSR = totalHorasExtras + reflexoDSR;

    return {
      valorHora,
      valorHE50,
      totalHE50,
      valorHE100,
      totalHE100,
      valorNoturno,
      totalNoturno,
      totalHorasExtras,
      reflexoDSR,
      domingosFeriados,
      totalComDSR,
    };
  }, [salario, horasMensais, horasExtras50, horasExtras100, horasNoturnas, diasUteis]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Horas Extras - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/horas-extras',
            description: 'Calcule o valor de horas extras, adicional noturno e reflexos no DSR.',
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
                name: 'Como calcular o valor da hora extra?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Divida o salário mensal pelas horas da jornada (geralmente 220h) para obter o valor da hora normal. A hora extra em dia útil tem acréscimo mínimo de 50%, e em domingos e feriados o acréscimo é de 100%. Exemplo: salário de R$ 2.200 / 220h = R$ 10/hora normal, hora extra 50% = R$ 15.',
                },
              },
              {
                '@type': 'Question',
                name: 'O que é o reflexo de horas extras no DSR?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O DSR (Descanso Semanal Remunerado) é um valor adicional que o empregador deve pagar sobre as horas extras. É calculado dividindo o total de horas extras do mês pelos dias úteis e multiplicando pelos domingos e feriados. Esse valor incide sobre todas as verbas trabalhistas.',
                },
              },
              {
                '@type': 'Question',
                name: 'O que é o adicional noturno?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O adicional noturno é um acréscimo de pelo menos 20% sobre a hora normal para trabalho realizado entre 22h e 5h. Além disso, a hora noturna é reduzida para 52 minutos e 30 segundos, o que significa que o trabalhador noturno recebe mais por menos tempo trabalhado.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o limite de horas extras por dia?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A CLT permite no máximo 2 horas extras por dia, salvo em casos de necessidade imperiosa ou acordo/convenção coletiva. A jornada total (normal + extras) não pode ultrapassar 10 horas diárias. Convenções coletivas podem estabelecer regras diferentes para cada categoria.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de Horas Extras
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Calcule o valor de horas extras (50% e 100%), adicional noturno e reflexos no DSR.
          </p>
        </div>

        {/* Inputs */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Salário bruto mensal
              </label>
              <MoneyInput value={salario} onChange={setSalario} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Horas mensais (jornada)
              </label>
              <input type="number" min={100} max={260} value={horasMensais} onChange={(e) => setHorasMensais(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dias úteis no mês
              </label>
              <input type="number" min={15} max={26} value={diasUteis} onChange={(e) => setDiasUteis(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Horas extras 50% (dias úteis)
              </label>
              <input type="number" min={0} max={100} step={0.5} value={horasExtras50} onChange={(e) => setHorasExtras50(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Horas extras 100% (dom/feriado)
              </label>
              <input type="number" min={0} max={100} step={0.5} value={horasExtras100} onChange={(e) => setHorasExtras100(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Horas noturnas (22h-5h)
              </label>
              <input type="number" min={0} max={200} step={0.5} value={horasNoturnas} onChange={(e) => setHorasNoturnas(Number(e.target.value))} className={inputClass} />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Resultado</h2>

          <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Valor da hora normal: <span className="font-bold text-gray-900 dark:text-white">{fmt(resultado.valorHora)}</span>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            {horasExtras50 > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">
                  Horas extras 50% ({horasExtras50}h × {fmt(resultado.valorHE50)})
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.totalHE50)}</span>
              </div>
            )}
            {horasExtras100 > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">
                  Horas extras 100% ({horasExtras100}h × {fmt(resultado.valorHE100)})
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.totalHE100)}</span>
              </div>
            )}
            {horasNoturnas > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">
                  Adicional noturno 20% ({horasNoturnas}h × {fmt(resultado.valorNoturno)})
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.totalNoturno)}</span>
              </div>
            )}
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-gray-900 dark:text-white">Subtotal horas extras</span>
              <span className="text-gray-900 dark:text-white">{fmt(resultado.totalHorasExtras)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-green-600 dark:text-green-400">
                (+) Reflexo DSR ({resultado.domingosFeriados} dias)
              </span>
              <span className="text-green-600 dark:text-green-400">{fmt(resultado.reflexoDSR)}</span>
            </div>
            <div className="flex justify-between py-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl px-4 mt-2">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">Total com DSR</span>
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">{fmt(resultado.totalComDSR)}</span>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como calcular horas extras?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A hora extra é calculada com base no valor da hora normal de trabalho. A CLT estabelece
            percentuais mínimos de acréscimo conforme o tipo de hora extra trabalhada.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Percentuais de hora extra</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>50%:</strong> Horas extras em dias úteis (mínimo legal pela CLT)</li>
            <li><strong>100%:</strong> Horas extras em domingos e feriados</li>
            <li><strong>Adicional noturno (20%):</strong> Trabalho entre 22h e 5h (hora noturna = 52min30s)</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">O que é o reflexo no DSR?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O DSR (Descanso Semanal Remunerado) é o reflexo das horas extras nos dias de descanso.
            É calculado dividindo o total de horas extras pelos dias úteis e multiplicando pelos
            domingos e feriados do mês.
          </p>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Convenções coletivas podem estabelecer percentuais superiores.
            Consulte o sindicato da sua categoria.
          </p>
        </div>
      </div>
    </>
  );
}
