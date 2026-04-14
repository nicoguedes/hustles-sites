'use client';

import { useState, useMemo } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

type AlturaUnit = 'cm' | 'm';

interface Classificacao {
  label: string;
  color: string;
  bgColor: string;
}

function classify(imc: number): Classificacao {
  if (imc < 18.5) return { label: 'Abaixo do peso', color: 'text-blue-700 dark:text-blue-300', bgColor: 'bg-blue-100 dark:bg-blue-900/40' };
  if (imc < 25) return { label: 'Peso normal', color: 'text-emerald-700 dark:text-emerald-300', bgColor: 'bg-emerald-100 dark:bg-emerald-900/40' };
  if (imc < 30) return { label: 'Sobrepeso', color: 'text-yellow-700 dark:text-yellow-300', bgColor: 'bg-yellow-100 dark:bg-yellow-900/40' };
  if (imc < 35) return { label: 'Obesidade grau I', color: 'text-orange-700 dark:text-orange-300', bgColor: 'bg-orange-100 dark:bg-orange-900/40' };
  if (imc < 40) return { label: 'Obesidade grau II', color: 'text-red-700 dark:text-red-300', bgColor: 'bg-red-100 dark:bg-red-900/40' };
  return { label: 'Obesidade grau III (mórbida)', color: 'text-red-800 dark:text-red-200', bgColor: 'bg-red-200 dark:bg-red-900/60' };
}

export default function IMCPage() {
  const [peso, setPeso] = useState(70);
  const [altura, setAltura] = useState(170);
  const [unidade, setUnidade] = useState<AlturaUnit>('cm');

  const result = useMemo(() => {
    const alturaM = unidade === 'cm' ? altura / 100 : altura;
    if (!alturaM || alturaM <= 0 || !peso || peso <= 0) {
      return null;
    }
    const imc = peso / (alturaM * alturaM);
    return { imc, classificacao: classify(imc) };
  }, [peso, altura, unidade]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de IMC - GeradorFacil',
            url: 'https://geradorfacil.com/calculadoras/imc',
            description: 'Calcule seu IMC pela fórmula peso/altura² da OMS.',
            applicationCategory: 'HealthApplication',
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
            '@type': 'HowTo',
            name: 'Como calcular o IMC',
            description: 'Passo a passo para calcular o IMC.',
            step: [
              { '@type': 'HowToStep', position: 1, name: 'Passo 1', text: 'Informe seu peso em quilogramas' },
              { '@type': 'HowToStep', position: 2, name: 'Passo 2', text: 'Informe sua altura (em cm ou m)' },
              { '@type': 'HowToStep', position: 3, name: 'Passo 3', text: 'Veja o resultado e a classificação automática' },
              { '@type': 'HowToStep', position: 4, name: 'Passo 4', text: 'Consulte um profissional de saúde para avaliação completa' },
            ],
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
                name: 'Qual a fórmula do IMC?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'IMC = peso (kg) ÷ (altura em metros)². Por exemplo: 70 kg ÷ (1,75)² = 22,86 kg/m².',
                },
              },
              {
                '@type': 'Question',
                name: 'O IMC vale para qualquer pessoa?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A tabela oficial da OMS é válida para adultos entre 20 e 60 anos. Crianças, adolescentes, gestantes, idosos e atletas devem usar referências específicas.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o IMC ideal?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Para adultos, o IMC entre 18,5 e 24,9 é classificado como peso normal pela OMS. Esse intervalo está associado ao menor risco de doenças crônicas.',
                },
              },
              {
                '@type': 'Question',
                name: 'IMC alto significa que estou doente?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não necessariamente. O IMC é uma triagem populacional, não um diagnóstico individual. Pessoas com IMC alto devem fazer exames complementares e procurar avaliação médica.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Calculadoras', href: '/calculadoras' },
          { name: 'IMC', href: '/calculadoras/imc' },
        ]} />

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de IMC
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Calcule seu Índice de Massa Corporal pela fórmula oficial da Organização Mundial da Saúde.
          </p>
        </header>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Peso (kg)
              </label>
              <input
                type="number"
                min={1}
                step={0.1}
                value={peso}
                onChange={(e) => setPeso(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Altura
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  step={unidade === 'cm' ? 1 : 0.01}
                  value={altura}
                  onChange={(e) => setAltura(Number(e.target.value))}
                  className={inputClass}
                />
                <select
                  value={unidade}
                  onChange={(e) => setUnidade(e.target.value as AlturaUnit)}
                  className="rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3"
                >
                  <option value="cm">cm</option>
                  <option value="m">m</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {result && (
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl p-8 mb-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider opacity-90">Seu IMC</p>
            <p className="mt-2 text-5xl font-extrabold">{result.imc.toFixed(1)}</p>
            <p className="mt-1 text-sm opacity-90">kg/m²</p>
            <div className={`mt-4 inline-block px-4 py-2 rounded-full text-sm font-semibold ${result.classificacao.bgColor} ${result.classificacao.color}`}>
              {result.classificacao.label}
            </div>
          </div>
        )}

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-10">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Tabela de classificação OMS
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Abaixo de 18,5</span><span className="font-semibold text-blue-600 dark:text-blue-400">Abaixo do peso</span></li>
            <li className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">18,5 a 24,9</span><span className="font-semibold text-emerald-600 dark:text-emerald-400">Peso normal</span></li>
            <li className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">25 a 29,9</span><span className="font-semibold text-yellow-600 dark:text-yellow-400">Sobrepeso</span></li>
            <li className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">30 a 34,9</span><span className="font-semibold text-orange-600 dark:text-orange-400">Obesidade grau I</span></li>
            <li className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">35 a 39,9</span><span className="font-semibold text-red-600 dark:text-red-400">Obesidade grau II</span></li>
            <li className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">40 ou mais</span><span className="font-semibold text-red-700 dark:text-red-300">Obesidade grau III</span></li>
          </ul>
        </div>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <h2>O que é o IMC</h2>
          <p>
            O IMC (Índice de Massa Corporal) é uma medida internacional usada
            para calcular se uma pessoa está em uma faixa de peso considerada
            saudável em relação à sua altura. Foi criado no século XIX pelo
            belga Adolphe Quetelet e adotado pela <strong>Organização Mundial da
            Saúde (OMS)</strong> como referência global para triagem
            nutricional. É o indicador mais amplamente utilizado em consultórios,
            programas de saúde pública e estudos epidemiológicos por sua
            simplicidade: você só precisa do peso e da altura.
          </p>

          <h2>A fórmula do IMC</h2>
          <p>
            A fórmula é simples: <strong>IMC = peso (kg) ÷ altura² (m²)</strong>.
            Por exemplo, para uma pessoa de 70 kg e 1,70 m de altura, o cálculo
            fica 70 ÷ (1,70 × 1,70) = 70 ÷ 2,89 = 24,2 kg/m². Esse valor cai
            dentro da faixa "peso normal" segundo a OMS. A unidade de medida do
            IMC é kg/m², mas geralmente as pessoas se referem ao número apenas,
            sem unidade explícita.
          </p>

          <h2>Tabela de classificação da OMS</h2>
          <p>
            A OMS define seis faixas principais para adultos (20 a 60 anos),
            calibradas a partir de estudos sobre risco de doenças
            cardiovasculares, diabetes tipo 2, hipertensão e mortalidade geral.
            A faixa de menor risco para a maioria da população é o peso normal
            (18,5 a 24,9). Abaixo de 18,5 indica desnutrição ou peso muito
            baixo; entre 25 e 29,9 indica sobrepeso (atenção); a partir de 30,
            obesidade em três graus de gravidade crescente.
          </p>

          <h2>Limitações importantes</h2>
          <p>
            O IMC é simples e útil, mas tem limitações conhecidas. Ele não
            diferencia gordura de músculo, então atletas com muita massa magra
            podem ter IMC indicando sobrepeso. Não considera distribuição da
            gordura corporal — a gordura abdominal (visceral) é mais perigosa
            que a periférica. Não é apropriado para gestantes, bebês ou
            crianças pequenas. Em idosos, pode subestimar o risco quando há
            perda de massa muscular (sarcopenia). Por isso, o IMC nunca deve
            ser usado como único critério de avaliação. Para um diagnóstico
            completo, consulte um profissional de saúde que poderá pedir
            exames de bioimpedância, medida da circunferência abdominal e
            análise de hábitos alimentares.
          </p>

          <h2>Quando consultar um médico</h2>
          <p>
            Procure um médico, nutricionista ou endocrinologista se o seu IMC
            estiver fora da faixa normal, se você tiver perda ou ganho rápido
            de peso involuntário, ou se houver histórico familiar de diabetes,
            hipertensão, dislipidemia ou doenças cardíacas. Mesmo dentro da
            faixa normal, manter exames de rotina e acompanhamento profissional
            é a melhor forma de cuidar da saúde a longo prazo. Para entender
            o IMC em mais profundidade, leia também nosso{' '}
            <a href="/guia/o-que-e-imc-como-calcular">guia completo sobre IMC</a>.
          </p>

          <h2>Perguntas frequentes</h2>
          <h3>O IMC funciona para crianças?</h3>
          <p>
            Não com a mesma tabela. Crianças e adolescentes usam curvas de
            percentil específicas por idade e sexo, geralmente em consulta
            pediátrica.
          </p>
          <h3>Mulheres e homens têm tabelas diferentes?</h3>
          <p>
            A tabela básica da OMS é a mesma para ambos os sexos adultos. A
            composição corporal típica difere, mas as faixas de risco usadas
            internacionalmente não distinguem sexo.
          </p>
          <h3>Posso confiar 100% no IMC?</h3>
          <p>
            Não. Trate o IMC como uma triagem inicial e complemente com
            avaliação médica, exames laboratoriais e medidas adicionais como
            circunferência da cintura.
          </p>
        </div>
      </div>
    </>
  );
}
