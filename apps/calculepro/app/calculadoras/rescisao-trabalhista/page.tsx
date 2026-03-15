'use client';

import { useState, useMemo } from 'react';
import { calcINSS, calcIRRF, IR_DEDUCAO_DEPENDENTE, MoneyInput } from '@hustles/ui';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

type TipoRescisao = 'sem-justa-causa' | 'pedido-demissao' | 'acordo' | 'justa-causa';

const tiposRescisao: { value: TipoRescisao; label: string }[] = [
  { value: 'sem-justa-causa', label: 'Demissão sem justa causa' },
  { value: 'pedido-demissao', label: 'Pedido de demissão' },
  { value: 'acordo', label: 'Acordo (reforma trabalhista)' },
  { value: 'justa-causa', label: 'Demissão por justa causa' },
];

export default function RescisaoPage() {
  const [salario, setSalario] = useState(5000);
  const [tipo, setTipo] = useState<TipoRescisao>('sem-justa-causa');
  const [mesesTrabalhados, setMesesTrabalhados] = useState(24);
  const [diasTrabalhados, setDiasTrabalhados] = useState(15);
  const [mesesFerias, setMesesFerias] = useState(8);
  const [feriasVencidas, setFeriasVencidas] = useState(false);
  const [saldoFGTS, setSaldoFGTS] = useState(10000);
  const [dependentes, setDependentes] = useState(0);
  const [avisoPrevioCumprido, setAvisoPrevioCumprido] = useState(false);

  const resultado = useMemo(() => {
    const salarioDia = salario / 30;

    // Saldo de salário
    const saldoSalario = salarioDia * diasTrabalhados;

    // 13º proporcional
    const meses13 = tipo === 'justa-causa' ? 0 : Math.min(mesesTrabalhados % 12 || 12, 12);
    const decimoTerceiro = (salario / 12) * meses13;

    // Férias proporcionais + 1/3
    const temFerias = tipo !== 'justa-causa';
    const feriasProporcionais = temFerias ? (salario / 12) * mesesFerias : 0;
    const tercoFerias = feriasProporcionais / 3;

    // Férias vencidas + 1/3
    const feriasVencidasValor = feriasVencidas ? salario : 0;
    const tercoFeriasVencidas = feriasVencidasValor / 3;

    // Aviso prévio (proporcional: 30 dias + 3 dias por ano trabalhado, máx 90 dias)
    const anosTrabalhados = Math.floor(mesesTrabalhados / 12);
    const diasAvisoPrevio = Math.min(30 + anosTrabalhados * 3, 90);
    let avisoPrevio = 0;
    if (tipo === 'sem-justa-causa' && !avisoPrevioCumprido) {
      avisoPrevio = salarioDia * diasAvisoPrevio;
    } else if (tipo === 'acordo' && !avisoPrevioCumprido) {
      avisoPrevio = (salarioDia * diasAvisoPrevio) * 0.5;
    }

    // Multa FGTS
    let multaFGTS = 0;
    if (tipo === 'sem-justa-causa') {
      multaFGTS = saldoFGTS * 0.4;
    } else if (tipo === 'acordo') {
      multaFGTS = saldoFGTS * 0.2;
    }

    // Saque FGTS
    let saqueFGTS = 0;
    if (tipo === 'sem-justa-causa') {
      saqueFGTS = saldoFGTS;
    } else if (tipo === 'acordo') {
      saqueFGTS = saldoFGTS * 0.8;
    }

    // Total bruto
    const totalBruto =
      saldoSalario +
      decimoTerceiro +
      feriasProporcionais +
      tercoFerias +
      feriasVencidasValor +
      tercoFeriasVencidas +
      avisoPrevio +
      multaFGTS;

    // Descontos (INSS e IRRF sobre saldo salário + 13º)
    const baseINSS = saldoSalario;
    const inss = calcINSS(baseINSS);
    const baseIR = saldoSalario + decimoTerceiro - inss - IR_DEDUCAO_DEPENDENTE * dependentes;
    const irrf = calcIRRF(Math.max(0, baseIR));

    const totalDescontos = inss + irrf;
    const totalLiquido = totalBruto - totalDescontos;

    return {
      saldoSalario,
      decimoTerceiro,
      meses13,
      feriasProporcionais,
      tercoFerias,
      feriasVencidasValor,
      tercoFeriasVencidas,
      avisoPrevio,
      diasAvisoPrevio,
      multaFGTS,
      saqueFGTS,
      totalBruto,
      inss,
      irrf,
      totalDescontos,
      totalLiquido,
    };
  }, [salario, tipo, mesesTrabalhados, diasTrabalhados, mesesFerias, feriasVencidas, saldoFGTS, dependentes, avisoPrevioCumprido]);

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
            name: 'Calculadora de Rescisão Trabalhista - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/rescisao-trabalhista',
            description: 'Calcule todos os valores da rescisão trabalhista CLT.',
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
                name: 'O que eu recebo na rescisão sem justa causa?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Na demissão sem justa causa, o trabalhador recebe saldo de salário, 13º proporcional, férias proporcionais + 1/3, aviso prévio indenizado (se não cumprido), multa de 40% sobre o FGTS e pode sacar o saldo total do FGTS. É o tipo de rescisão com mais direitos.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como funciona a rescisão por acordo trabalhista?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Desde a reforma trabalhista de 2017, empregado e empregador podem encerrar o contrato por acordo mútuo. Nesse caso, a multa do FGTS é de 20% (em vez de 40%), o saque do FGTS é limitado a 80% do saldo e o aviso prévio indenizado é pago pela metade.',
                },
              },
              {
                '@type': 'Question',
                name: 'O que é aviso prévio proporcional?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O aviso prévio proporcional é de no mínimo 30 dias, acrescido de 3 dias por ano completo trabalhado na mesma empresa, até o máximo de 90 dias. Se o empregador não exigir o cumprimento, deve pagar o valor correspondente como aviso prévio indenizado.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quem pede demissão recebe FGTS e multa?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não. Quando o trabalhador pede demissão, ele não tem direito à multa de 40% do FGTS nem ao saque do fundo de garantia. O FGTS fica na conta vinculada e só poderá ser sacado em situações previstas em lei, como compra de imóvel ou aposentadoria.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de Rescisão Trabalhista
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Calcule todos os valores que você tem direito na rescisão do contrato de trabalho CLT.
          </p>
        </div>

        {/* Tipo de rescisão */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Tipo de rescisão</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {tiposRescisao.map((t) => (
              <button
                key={t.value}
                onClick={() => setTipo(t.value)}
                className={`py-2 px-3 rounded-xl text-xs font-medium transition-all ${
                  tipo === t.value
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Salário bruto mensal
              </label>
              <MoneyInput value={salario} onChange={setSalario} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Meses trabalhados (total)
              </label>
              <input type="number" min={1} max={480} value={mesesTrabalhados} onChange={(e) => setMesesTrabalhados(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dias trabalhados no mês atual
              </label>
              <input type="number" min={0} max={30} value={diasTrabalhados} onChange={(e) => setDiasTrabalhados(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Meses de férias proporcionais (0-12)
              </label>
              <input type="number" min={0} max={12} value={mesesFerias} onChange={(e) => setMesesFerias(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Saldo FGTS acumulado
              </label>
              <MoneyInput value={saldoFGTS} onChange={setSaldoFGTS} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dependentes (IR)
              </label>
              <input type="number" min={0} max={10} value={dependentes} onChange={(e) => setDependentes(Number(e.target.value))} className={inputClass} />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
              <input type="checkbox" checked={feriasVencidas} onChange={(e) => setFeriasVencidas(e.target.checked)} className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
              Possui férias vencidas
            </label>
            {(tipo === 'sem-justa-causa' || tipo === 'acordo') && (
              <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                <input type="checkbox" checked={avisoPrevioCumprido} onChange={(e) => setAvisoPrevioCumprido(e.target.checked)} className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                Aviso prévio cumprido
              </label>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Resultado da Rescisão</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Saldo de salário ({diasTrabalhados} dias)</span>
              <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.saldoSalario)}</span>
            </div>
            {resultado.decimoTerceiro > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">13º proporcional ({resultado.meses13}/12 avos)</span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.decimoTerceiro)}</span>
              </div>
            )}
            {resultado.feriasProporcionais > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">Férias proporcionais ({mesesFerias}/12 avos)</span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.feriasProporcionais)}</span>
              </div>
            )}
            {resultado.tercoFerias > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">1/3 de férias proporcionais</span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.tercoFerias)}</span>
              </div>
            )}
            {resultado.feriasVencidasValor > 0 && (
              <>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-600 dark:text-gray-400">Férias vencidas</span>
                  <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.feriasVencidasValor)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-600 dark:text-gray-400">1/3 de férias vencidas</span>
                  <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.tercoFeriasVencidas)}</span>
                </div>
              </>
            )}
            {resultado.avisoPrevio > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">
                  Aviso prévio indenizado ({resultado.diasAvisoPrevio} dias{tipo === 'acordo' ? ' × 50%' : ''})
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.avisoPrevio)}</span>
              </div>
            )}
            {resultado.multaFGTS > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">
                  Multa FGTS ({tipo === 'acordo' ? '20%' : '40%'})
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.multaFGTS)}</span>
              </div>
            )}

            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-gray-900 dark:text-white">Total bruto</span>
              <span className="text-gray-900 dark:text-white">{fmt(resultado.totalBruto)}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) INSS</span>
              <span className="text-red-500">{fmt(resultado.inss)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) IRRF</span>
              <span className="text-red-500">{fmt(resultado.irrf)}</span>
            </div>

            <div className="flex justify-between py-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl px-4 mt-2">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">Total líquido da rescisão</span>
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">{fmt(resultado.totalLiquido)}</span>
            </div>

            {resultado.saqueFGTS > 0 && (
              <div className="flex justify-between py-3 bg-green-50 dark:bg-green-950 rounded-xl px-4 mt-2">
                <span className="font-bold text-green-700 dark:text-green-300">Saque FGTS ({tipo === 'acordo' ? '80%' : '100%'})</span>
                <span className="font-bold text-green-700 dark:text-green-300">{fmt(resultado.saqueFGTS)}</span>
              </div>
            )}
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona a rescisão trabalhista?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A rescisão trabalhista é o encerramento formal do contrato de trabalho regido pela CLT
            (Consolidação das Leis do Trabalho). É um dos momentos mais importantes da relação
            empregatícia, pois envolve o pagamento de diversas verbas rescisórias que variam conforme
            o tipo de desligamento. Conhecer seus direitos é fundamental para garantir que todos os
            valores devidos sejam pagos corretamente.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O cálculo da rescisão pode ser complexo porque envolve múltiplas variáveis: saldo de
            salário proporcional aos dias trabalhados no último mês, 13º salário proporcional,
            férias proporcionais com o adicional de 1/3, aviso prévio (que pode ser trabalhado ou
            indenizado), multa sobre o FGTS e o saque do fundo de garantia. Cada tipo de rescisão
            tem regras diferentes sobre quais verbas são devidas.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Tipos de rescisão e seus direitos</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Demissão sem justa causa:</strong> O empregador demite o trabalhador sem motivo específico. É o tipo de rescisão com mais direitos: saldo salarial, 13º proporcional, férias proporcionais + 1/3, aviso prévio indenizado (se não cumprido), multa de 40% sobre todo o saldo do FGTS, saque integral do FGTS e direito ao seguro-desemprego (se cumprir os requisitos).</li>
            <li><strong>Pedido de demissão:</strong> O trabalhador decide sair da empresa por vontade própria. Recebe saldo salarial, 13º proporcional e férias proporcionais + 1/3, porém não tem direito à multa do FGTS, ao saque do fundo nem ao seguro-desemprego. O trabalhador deve cumprir o aviso prévio ou ter o valor descontado da rescisão.</li>
            <li><strong>Acordo mútuo (art. 484-A da CLT):</strong> Desde a reforma trabalhista de novembro de 2017, empregado e empregador podem encerrar o contrato de comum acordo. Nesse caso, a multa FGTS é de 20% (metade dos 40%), o saque do FGTS é limitado a 80% do saldo, o aviso prévio indenizado é pago pela metade e não há direito ao seguro-desemprego.</li>
            <li><strong>Demissão por justa causa:</strong> Ocorre quando o trabalhador comete falta grave prevista no art. 482 da CLT, como desonestidade, insubordinação ou abandono de emprego. O trabalhador recebe apenas o saldo de salário e eventuais férias vencidas + 1/3. Perde o direito ao 13º proporcional, férias proporcionais, aviso prévio, multa FGTS e seguro-desemprego.</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Aviso prévio proporcional</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O aviso prévio é de no mínimo 30 dias, acrescido de 3 dias por ano completo trabalhado
            na mesma empresa, até o máximo de 90 dias (Lei nº 12.506/2011). Por exemplo, um
            trabalhador com 5 anos de empresa tem direito a 30 + (5 x 3) = 45 dias de aviso prévio.
            Se o empregador optar por não exigir o cumprimento do aviso, deve pagar o valor
            correspondente como aviso prévio indenizado, que integra o tempo de serviço para todos
            os fins (férias, 13º, FGTS).
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">FGTS na rescisão</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O FGTS (Fundo de Garantia do Tempo de Serviço) é depositado mensalmente pelo empregador
            em uma conta vinculada na Caixa Econômica Federal, no valor de 8% do salário bruto. Na
            demissão sem justa causa, o empregador paga uma multa de 40% sobre o saldo total do FGTS
            (incluindo depósitos anteriores, rendimentos e correção monetária), e o trabalhador pode
            sacar todo o saldo. No acordo, a multa é de 20% e o saque é limitado a 80%. No pedido de
            demissão e na justa causa, o FGTS permanece na conta vinculada.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Exemplo prático: rescisão sem justa causa</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Um trabalhador com salário de R$ 5.000, 24 meses de empresa, 15 dias trabalhados no
            último mês, 8 meses de férias proporcionais e R$ 10.000 de saldo FGTS teria direito a:
            saldo de salário (R$ 2.500), 13º proporcional de 12/12 (R$ 5.000, pois completou o ciclo),
            férias proporcionais de 8/12 (R$ 3.333 + R$ 1.111 de 1/3), aviso prévio indenizado de
            36 dias (R$ 6.000), multa de 40% do FGTS (R$ 4.000) e saque integral do FGTS (R$ 10.000).
            O total bruto seria de aproximadamente R$ 21.944, sujeito a descontos de INSS e IRRF.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Prazos para pagamento</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Conforme o art. 477 da CLT (alterado pela reforma trabalhista), o empregador tem até
            10 dias corridos a partir do término do contrato para efetuar o pagamento das verbas
            rescisórias, independentemente do tipo de rescisão. O descumprimento desse prazo gera
            multa equivalente a um salário do trabalhador, além de possíveis consequências judiciais.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8">
            Perguntas Frequentes
          </h3>

          <div className="space-y-4 mt-4">
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                O que eu recebo na rescisão sem justa causa?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Na demissão sem justa causa, você recebe saldo de salário dos dias trabalhados no mês,
                13º salário proporcional, férias proporcionais + 1/3, férias vencidas + 1/3 (se houver),
                aviso prévio indenizado (se não cumprido), multa de 40% sobre o saldo do FGTS, e pode
                sacar 100% do FGTS. Também tem direito a solicitar o seguro-desemprego se cumprir os
                requisitos de tempo de trabalho.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Quem pede demissão perde o FGTS?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Não perde. O saldo do FGTS continua na sua conta vinculada e rende juros e correção
                monetária. Porém, o trabalhador que pede demissão não pode sacar o FGTS imediatamente.
                O saque só será possível em situações previstas em lei, como compra de imóvel,
                aposentadoria, doença grave, ou após 3 anos sem registro em carteira.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Como funciona o acordo por comum acordo?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                O acordo mútuo (art. 484-A da CLT) é uma modalidade criada pela reforma trabalhista
                de 2017. As regras são: aviso prévio indenizado é pago pela metade (50%), a multa
                do FGTS é de 20% (em vez de 40%), o trabalhador pode sacar 80% do saldo do FGTS,
                mas não tem direito ao seguro-desemprego. As demais verbas (saldo de salário, 13º e
                férias proporcionais) são pagas integralmente.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                O aviso prévio conta como tempo de serviço?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim. O período de aviso prévio, seja trabalhado ou indenizado, integra o tempo de
                serviço para todos os fins. Isso significa que durante o aviso prévio continuam
                sendo devidos depósitos de FGTS, e o período é contado para cálculo de férias
                proporcionais e 13º salário.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Quais são as hipóteses de justa causa?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                O art. 482 da CLT lista as hipóteses de demissão por justa causa, entre elas:
                improbidade (desonestidade), incontinência de conduta, negociação habitual sem
                permissão, condenação criminal, desídia (negligência), embriaguez habitual,
                violação de segredo da empresa, indisciplina, insubordinação, abandono de emprego
                (mais de 30 dias consecutivos) e prática de jogos de azar. O ônus da prova é do
                empregador.
              </p>
            </details>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Esta calculadora fornece estimativas com base na legislação
            trabalhista vigente. Os valores reais podem variar conforme convenções coletivas,
            acordos sindicais e situações específicas. Para casos complexos, consulte um advogado
            trabalhista ou o sindicato da sua categoria.
          </p>
        </div>
      </div>
    </>
  );
}
