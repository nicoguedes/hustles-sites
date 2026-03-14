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
            A rescisão trabalhista é o encerramento do contrato de trabalho CLT. Os valores
            que o trabalhador recebe dependem do tipo de demissão e do tempo de serviço.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Tipos de rescisão</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Sem justa causa:</strong> O empregador demite sem motivo. O trabalhador recebe todos os direitos: saldo salarial, 13º e férias proporcionais, aviso prévio, multa de 40% do FGTS e pode sacar o FGTS.</li>
            <li><strong>Pedido de demissão:</strong> O trabalhador pede para sair. Recebe saldo salarial, 13º e férias proporcionais, mas sem multa FGTS ou saque do fundo.</li>
            <li><strong>Acordo:</strong> Desde a reforma trabalhista de 2017, empregado e empregador podem fazer acordo. A multa FGTS é de 20%, o saque do FGTS é de 80% e o aviso prévio é 50%.</li>
            <li><strong>Justa causa:</strong> O trabalhador cometeu falta grave. Recebe apenas saldo de salário e férias vencidas (se houver).</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Aviso prévio proporcional</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O aviso prévio é de no mínimo 30 dias, acrescido de 3 dias por ano trabalhado na mesma empresa,
            até o máximo de 90 dias. Se não for cumprido, o empregador deve pagar o valor correspondente (aviso prévio indenizado).
          </p>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Esta calculadora é uma estimativa. Os valores reais podem variar
            conforme convenção coletiva e outros fatores. Consulte um advogado trabalhista para casos específicos.
          </p>
        </div>
      </div>
    </>
  );
}
