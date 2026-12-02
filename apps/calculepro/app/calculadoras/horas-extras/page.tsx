'use client';

import { useState, useMemo } from 'react';
import { MoneyInput } from '@hustles/ui';
import { calcINSS, calcIRRF, TAX_YEAR } from '@/app/data/tributos';

function liquido(bruto: number) {
  const inss = calcINSS(bruto);
  const irrf = calcIRRF({ rendimentos: bruto, inss }).irrf;
  return { inss, irrf, liquido: bruto - inss - irrf };
}

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

export default function HorasExtrasPage() {
  const [salario, setSalario] = useState(5000);
  const [horasMensais, setHorasMensais] = useState(220);
  const [horasExtras50, setHorasExtras50] = useState(10);
  const [horasExtras100, setHorasExtras100] = useState(0);
  const [horasNoturnas, setHorasNoturnas] = useState(0);
  const [diasUteis, setDiasUteis] = useState(22);
  const [adicionalHE, setAdicionalHE] = useState(50);

  const resultado = useMemo(() => {
    // Guardas contra campos vazios/zerados (evita Infinity/NaN)
    const valorHora = horasMensais > 0 && salario > 0 ? salario / horasMensais : 0;
    const uteis = Math.min(Math.max(diasUteis || 0, 0), 31);
    const pctHE = Math.max(adicionalHE || 0, 50) / 100; // mínimo constitucional de 50%

    // Hora extra em dias úteis (mínimo 50%, convenções podem prever mais)
    const valorHE50 = valorHora * (1 + pctHE);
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
    const domingosFeriados = Math.max(0, 30 - uteis);
    const reflexoDSR = uteis > 0 ? (totalHorasExtras / uteis) * domingosFeriados : 0;

    const totalComDSR = totalHorasExtras + reflexoDSR;

    // Impacto no salário líquido com as tabelas de INSS e IRRF vigentes
    const semHE = liquido(Math.max(0, salario || 0));
    const comHE = liquido(Math.max(0, salario || 0) + totalComDSR);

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
      pctHE,
      semHE,
      comHE,
    };
  }, [salario, horasMensais, horasExtras50, horasExtras100, horasNoturnas, diasUteis, adicionalHE]);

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
            Calcule o valor de horas extras (50% e 100%), adicional noturno, reflexos no DSR e o impacto no salário líquido com as tabelas de INSS e IRRF de {TAX_YEAR}.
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
                Adicional da hora extra em dias úteis (%)
              </label>
              <input type="number" min={50} max={150} step={5} value={adicionalHE} onChange={(e) => setAdicionalHE(Number(e.target.value))} className={inputClass} />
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
                  Horas extras {Math.round(resultado.pctHE * 100)}% ({horasExtras50}h × {fmt(resultado.valorHE50)})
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

          <div className="mt-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Impacto no salário líquido ({TAX_YEAR})</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <p className="text-xs text-gray-500 dark:text-gray-400">Líquido sem horas extras</p>
                <p className="font-bold text-gray-900 dark:text-white">{fmt(resultado.semHE.liquido)}</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <p className="text-xs text-gray-500 dark:text-gray-400">Líquido com horas extras + DSR</p>
                <p className="font-bold text-gray-900 dark:text-white">{fmt(resultado.comHE.liquido)}</p>
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Ganho líquido: {fmt(resultado.comHE.liquido - resultado.semHE.liquido)} (INSS {fmt(resultado.comHE.inss)} e IRRF {fmt(resultado.comHE.irrf)} sobre o total, sem dependentes).
            </p>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como calcular horas extras na CLT?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A hora extra é o período trabalhado além da jornada normal de trabalho estabelecida no
            contrato. A CLT (art. 59) permite a realização de até 2 horas extras por dia, mediante
            acordo individual, convenção coletiva ou acordo coletivo de trabalho. O valor da hora
            extra é calculado com base no valor da hora normal, acrescido de percentuais que variam
            conforme o dia da semana e o horário de trabalho.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Para calcular o valor da hora normal, divide-se o salário mensal pela carga horária
            mensal. A maioria dos contratos CLT prevê jornada de 44 horas semanais (220 horas
            mensais), mas existem categorias com jornadas diferenciadas, como bancários (30h
            semanais / 150h mensais) e jornalistas (25h semanais). A hora extra é especialmente
            impactante no bolso do trabalhador porque seus reflexos se estendem a outras verbas
            trabalhistas como 13º salário, férias e FGTS.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Percentuais de hora extra</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>50% (dias úteis):</strong> O acréscimo mínimo previsto pela Constituição Federal (art. 7º, XVI) para horas extras em dias úteis. Muitas convenções coletivas preveem percentuais maiores, como 60% ou 70% — consulte o sindicato da sua categoria.</li>
            <li><strong>100% (domingos e feriados):</strong> Trabalho em domingos e feriados tem acréscimo de 100% sobre a hora normal. Esse percentual é previsto pela Lei nº 605/1949 e por convenções coletivas.</li>
            <li><strong>Adicional noturno (20%):</strong> Trabalho realizado entre 22h e 5h tem acréscimo mínimo de 20% sobre a hora normal (art. 73 da CLT). A hora noturna é reduzida para 52 minutos e 30 segundos, o que significa que 7 horas noturnas equivalem a 8 horas diurnas.</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">O que é o reflexo no DSR?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O DSR (Descanso Semanal Remunerado) é um direito do trabalhador a um dia de descanso
            remunerado por semana (geralmente o domingo). Quando o trabalhador faz horas extras
            habituais, essas horas devem refletir no valor do DSR. O cálculo é: divide-se o total
            de horas extras do mês pelos dias úteis trabalhados e multiplica-se pelo número de
            domingos e feriados do mês. Esse reflexo integra a remuneração para todos os fins,
            impactando o cálculo de férias, 13º, FGTS e até a rescisão trabalhista.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Horas extras e seus reflexos nas verbas trabalhistas</h3>
          <p className="text-gray-600 dark:text-gray-400">
            As horas extras habituais integram a remuneração do trabalhador para o cálculo de diversas
            verbas: FGTS (8% sobre o total de horas extras), 13º salário (média das horas extras do
            ano), férias + 1/3 (média das horas extras do período aquisitivo) e aviso prévio. Por
            isso, quem faz horas extras regularmente tem um impacto significativo no valor dessas
            verbas. A Súmula 291 do TST também garante indenização ao trabalhador que perde horas
            extras habituais suprimidas pelo empregador.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Exemplo prático</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Um trabalhador com salário de R$ 5.000 e jornada de 220 horas mensais tem hora normal
            de R$ 22,73. Se fizer 10 horas extras a 50% em dias úteis em um mês com 22 dias úteis
            e 8 domingos/feriados, receberá: 10h x R$ 34,09 (hora extra 50%) = R$ 340,91 de horas
            extras, mais o reflexo no DSR de (R$ 340,91 / 22) x 8 = R$ 123,97. Total adicional no
            mês: R$ 464,88 brutos, antes dos descontos de INSS e IRRF.
          </p>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Qual divisor usar para encontrar o valor da hora</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O divisor é o número de horas pagas por mês e depende da jornada semanal do contrato. Ele inclui os
            descansos semanais remunerados, por isso não é simplesmente horas por dia × dias úteis. Os divisores
            mais comuns são:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>44 horas semanais:</strong> divisor 220 (jornada padrão da CLT)</li>
            <li><strong>40 horas semanais:</strong> divisor 200</li>
            <li><strong>36 horas semanais:</strong> divisor 180 (comum em escalas 12x36 e na saúde)</li>
            <li><strong>30 horas semanais:</strong> divisor 150 (bancários, operadores de telemarketing)</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Com salário de R$ 3.000 e jornada de 40 horas, a hora normal vale R$ 3.000 ÷ 200 = R$ 15,00, a hora
            extra a 50% vale R$ 22,50 e a hora a 100% vale R$ 30,00. Usar o divisor errado é um dos erros mais
            comuns em cálculos de horas extras e pode gerar diferenças significativas ao longo dos meses.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Horas extras, INSS e Imposto de Renda em {TAX_YEAR}</h3>
          <p className="text-gray-600 dark:text-gray-400">
            As horas extras e o reflexo no DSR somam-se ao salário do mês e sofrem os mesmos descontos: INSS
            progressivo (7,5% a 14%, até o teto) e IRRF. Em {TAX_YEAR}, a Lei 15.270/2025 zerou o IR de quem tem
            rendimentos tributáveis de até R$ 5.000 por mês e reduziu o imposto até R$ 7.350. Isso significa que
            horas extras podem fazer o salário ultrapassar o limite de isenção: quem ganha R$ 4.800 e recebe
            R$ 500 de horas extras passa a ter R$ 5.300 de rendimentos e volta a pagar uma parte do IR. Por isso a
            calculadora mostra o ganho líquido real das horas extras, já com INSS e IRRF calculados pelas tabelas
            vigentes, e não apenas o valor bruto.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Hora noturna reduzida</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Para o trabalhador urbano, a hora noturna (das 22h às 5h) tem 52 minutos e 30 segundos (art. 73, §1º,
            da CLT). Assim, quem trabalha das 22h às 5h cumpre 7 horas no relógio, mas recebe por 8 horas, todas com
            adicional mínimo de 20%. Se essas horas também forem extras, o adicional noturno incide sobre a hora já
            acrescida do percentual de hora extra. Para trabalhadores rurais as regras são diferentes: o adicional
            é de 25% e o horário noturno varia entre lavoura (21h às 5h) e pecuária (20h às 4h).
          </p>

<h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Banco de horas</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A CLT permite a adoção do regime de banco de horas, no qual as horas extras são
            compensadas com folgas em vez de serem pagas em dinheiro. Existem duas modalidades:
            acordo individual por escrito (compensação em até 6 meses) ou acordo/convenção coletiva
            (compensação em até 12 meses). Se as horas não forem compensadas dentro do prazo, devem
            ser pagas como horas extras com o acréscimo legal.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8">
            Perguntas Frequentes
          </h3>

          <div className="space-y-4 mt-4">
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Qual o limite de horas extras por dia?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                A CLT permite no máximo 2 horas extras por dia (art. 59), salvo em casos de
                necessidade imperiosa (art. 61), como serviços inadiáveis ou força maior. A jornada
                total (normal + extras) geralmente não deve ultrapassar 10 horas diárias. Convenções
                coletivas podem estabelecer regras específicas para cada categoria profissional.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Hora extra noturna tem acréscimo duplo?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim. Se o trabalhador faz hora extra no período noturno (22h às 5h), os acréscimos
                são cumulativos. A hora extra noturna em dia útil teria acréscimo de 50% (hora extra)
                + 20% (adicional noturno), totalizando 80% de acréscimo sobre a hora normal. Além
                disso, a hora noturna é de apenas 52 minutos e 30 segundos, o que eleva ainda mais
                o valor efetivo por hora.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                O empregador pode obrigar a fazer hora extra?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Em regra, as horas extras dependem de acordo entre empregado e empregador. Porém,
                o art. 61 da CLT prevê que em casos de necessidade imperiosa (serviço inadiável ou
                força maior), o empregador pode exigir horas extras independentemente de acordo,
                devendo comunicar a autoridade competente em 10 dias. Fora dessas hipóteses, a
                recusa do empregado em fazer horas extras não configura insubordinação.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Como funciona o banco de horas?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                O banco de horas permite compensar horas extras com folgas, sem pagamento adicional.
                Por acordo individual escrito, a compensação deve ocorrer em até 6 meses. Por
                convenção ou acordo coletivo, o prazo pode ser de até 12 meses. Se as horas não
                forem compensadas no prazo, o empregador deve pagá-las como horas extras, com os
                acréscimos legais (50% em dias úteis, 100% em domingos/feriados).
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Horas extras afetam o FGTS?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim. O FGTS (8% do salário) incide sobre a remuneração total, incluindo horas extras
                e o reflexo no DSR. Isso significa que o empregador deve depositar FGTS sobre o valor
                das horas extras. Esse valor a mais de FGTS também impacta a multa de 40% em caso
                de rescisão sem justa causa, aumentando o valor total da rescisão.
              </p>
            </details>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Os percentuais apresentados são os mínimos legais. Convenções
            coletivas de muitas categorias preveem percentuais superiores (60%, 70% ou mais para horas
            extras em dias úteis). Consulte o sindicato da sua categoria para saber os valores aplicáveis
            ao seu caso.
          </p>
        </div>
      </div>
    </>
  );
}
