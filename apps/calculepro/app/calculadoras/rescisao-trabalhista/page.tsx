'use client';

import { useState, useMemo } from 'react';
import { MoneyInput } from '@hustles/ui';
import { fmtBRL as fmt } from '@/app/data/tributos';
import { calcularRescisao, type AvisoPrevio, type TipoRescisao } from '@/app/lib/rescisao';

const brl = (v: number) => fmt(v).replace(/\u00a0/g, ' ');

const tiposRescisao: { value: TipoRescisao; label: string }[] = [
  { value: 'sem-justa-causa', label: 'Demissão sem justa causa' },
  { value: 'pedido-demissao', label: 'Pedido de demissão' },
  { value: 'acordo', label: 'Acordo (reforma trabalhista)' },
  { value: 'justa-causa', label: 'Demissão por justa causa' },
];

// Exemplo do texto, calculado pelas mesmas regras da calculadora
const EXEMPLO = calcularRescisao({
  salario: 5000,
  admissao: '2023-03-01',
  desligamento: '2026-11-15',
  tipo: 'sem-justa-causa',
  aviso: 'indenizado',
  feriasVencidas: false,
  saldoFGTS: 10000,
  dependentes: 0,
});

export default function RescisaoPage() {
  const [salario, setSalario] = useState(5000);
  const [tipo, setTipo] = useState<TipoRescisao>('sem-justa-causa');
  // Datas padrão fixas (não usar new Date() aqui para evitar divergência de hidratação)
  const [admissao, setAdmissao] = useState('2023-03-01');
  const [desligamento, setDesligamento] = useState('2026-11-15');
  const [aviso, setAviso] = useState<AvisoPrevio>('indenizado');
  const [feriasVencidas, setFeriasVencidas] = useState(false);
  const [saldoFGTS, setSaldoFGTS] = useState(10000);
  const [dependentes, setDependentes] = useState(0);

  const avisoEfetivo: AvisoPrevio =
    tipo === 'pedido-demissao'
      ? aviso === 'nao-cumprido' ? 'nao-cumprido' : 'trabalhado'
      : tipo === 'justa-causa'
      ? 'trabalhado'
      : aviso === 'nao-cumprido' ? 'indenizado' : aviso;

  const resultado = useMemo(
    () =>
      calcularRescisao({ salario, admissao, desligamento, tipo, aviso: avisoEfetivo, feriasVencidas, saldoFGTS, dependentes }),
    [salario, admissao, desligamento, tipo, avisoEfetivo, feriasVencidas, saldoFGTS, dependentes],
  );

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
                Data de admissão
              </label>
              <input type="date" value={admissao} onChange={(e) => setAdmissao(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Data de desligamento (último dia trabalhado)
              </label>
              <input type="date" value={desligamento} onChange={(e) => setDesligamento(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Aviso prévio
              </label>
              <select
                value={avisoEfetivo}
                onChange={(e) => setAviso(e.target.value as AvisoPrevio)}
                disabled={tipo === 'justa-causa'}
                className={inputClass}
              >
                {tipo === 'pedido-demissao' ? (
                  <>
                    <option value="trabalhado">Cumprido (trabalhado)</option>
                    <option value="nao-cumprido">Não cumprido (desconto de 30 dias)</option>
                  </>
                ) : tipo === 'justa-causa' ? (
                  <option value="trabalhado">Não se aplica</option>
                ) : (
                  <>
                    <option value="indenizado">Indenizado (pago pela empresa)</option>
                    <option value="trabalhado">Trabalhado</option>
                  </>
                )}
              </select>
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
              <input type="number" min={0} max={10} value={dependentes} onChange={(e) => setDependentes(Math.max(0, Math.floor(Number(e.target.value) || 0)))} className={inputClass} />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
              <input type="checkbox" checked={feriasVencidas} onChange={(e) => setFeriasVencidas(e.target.checked)} className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
              Possui um período de férias vencidas (não gozadas)
            </label>
          </div>
        </div>

        {/* Results */}
        {resultado.erro !== null ? (
          <div className="bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 rounded-2xl border border-red-200 dark:border-red-800 p-6 mb-6 text-sm">
            {resultado.erro}
          </div>
        ) : (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Resultado da Rescisão</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            Tempo de serviço: {resultado.anos} {resultado.anos === 1 ? 'ano completo' : 'anos completos'}
            {resultado.avisoProjetado ? ` · aviso indenizado projetado em ${Math.round(resultado.diasAvisoPagos)} dias para 13º e férias` : ''}
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Saldo de salário ({resultado.diasSaldo} dias)</span>
              <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.saldoSalario)}</span>
            </div>
            {resultado.decimoTerceiro > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400">13º proporcional ({resultado.meses13}/12 avos)</span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.decimoTerceiro)}</span>
              </div>
            )}
            {resultado.feriasProporcionais > 0 && (
              <>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-600 dark:text-gray-400">Férias proporcionais ({resultado.mesesFerias}/12 avos)</span>
                  <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.feriasProporcionais)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-600 dark:text-gray-400">1/3 de férias proporcionais</span>
                  <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.tercoFerias)}</span>
                </div>
              </>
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
                  Aviso prévio indenizado ({resultado.diasAviso} dias{tipo === 'acordo' ? ' × 50%' : ''})
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.avisoPrevio)}</span>
              </div>
            )}

            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-gray-900 dark:text-white">Total bruto</span>
              <span className="text-gray-900 dark:text-white">{fmt(resultado.totalBruto)}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) INSS (saldo de salário e 13º)</span>
              <span className="text-red-500">{fmt(resultado.inss)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) IRRF (saldo de salário e 13º)</span>
              <span className="text-red-500">{fmt(resultado.irrf)}</span>
            </div>
            {resultado.descontoAviso > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) Aviso prévio não cumprido (30 dias)</span>
                <span className="text-red-500">{fmt(resultado.descontoAviso)}</span>
              </div>
            )}

            <div className="flex justify-between py-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl px-4 mt-2">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">Total líquido a receber da empresa</span>
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">{fmt(resultado.totalLiquido)}</span>
            </div>

            {resultado.totalFGTS > 0 && (
              <div className="bg-green-50 dark:bg-green-950 rounded-xl px-4 py-3 mt-2 space-y-1">
                <div className="flex justify-between text-green-700 dark:text-green-300 text-xs">
                  <span>Saldo FGTS + depósito do mês da rescisão ({fmt(resultado.depositoRescisao)}){tipo === 'acordo' ? ' × 80%' : ''}</span>
                  <span>{fmt(resultado.saqueSaldo)}</span>
                </div>
                <div className="flex justify-between text-green-700 dark:text-green-300 text-xs">
                  <span>Multa do FGTS ({tipo === 'acordo' ? '20%' : '40%'}), depositada na conta vinculada</span>
                  <span>{fmt(resultado.multaFGTS)}</span>
                </div>
                <div className="flex justify-between font-bold text-green-700 dark:text-green-300">
                  <span>Total disponível para saque no FGTS</span>
                  <span>{fmt(resultado.totalFGTS)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
        )}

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
            Um trabalhador com salário de R$ 5.000, admitido em 01/03/2023 e demitido sem justa causa em
            15/11/2026 com aviso prévio indenizado e R$ 10.000 de saldo no FGTS, tem 3 anos completos de empresa
            e, portanto, {EXEMPLO.erro === null ? EXEMPLO.diasAviso : 39} dias de aviso prévio. Como o aviso indenizado projeta o contrato até 24/12/2026,
            ele recebe: saldo de salário de 15 dias ({brl(EXEMPLO.erro === null ? EXEMPLO.saldoSalario : 0)}), 13º proporcional de
            {' '}{EXEMPLO.erro === null ? EXEMPLO.meses13 : 0}/12 ({brl(EXEMPLO.erro === null ? EXEMPLO.decimoTerceiro : 0)}), férias proporcionais de
            {' '}{EXEMPLO.erro === null ? EXEMPLO.mesesFerias : 0}/12 com 1/3 ({brl(EXEMPLO.erro === null ? EXEMPLO.feriasProporcionais + EXEMPLO.tercoFerias : 0)}) e aviso
            prévio indenizado ({brl(EXEMPLO.erro === null ? EXEMPLO.avisoPrevio : 0)}). O total bruto é de
            {' '}{brl(EXEMPLO.erro === null ? EXEMPLO.totalBruto : 0)}; com INSS e IRRF sobre o saldo de salário e o 13º, o líquido fica em
            {' '}{brl(EXEMPLO.erro === null ? EXEMPLO.totalLiquido : 0)}. Além disso, pode sacar {brl(EXEMPLO.erro === null ? EXEMPLO.totalFGTS : 0)} do FGTS
            (saldo, depósito do mês da rescisão e multa de 40%).
          </p>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Como contamos os avos de 13º e férias</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O 13º proporcional considera os meses do ano do desligamento: cada mês com 15 dias ou mais de
            trabalho vale 1/12 (Lei 4.090/1962). As férias proporcionais contam a partir do último aniversário de
            admissão (início do período aquisitivo), e a fração de 15 dias ou mais também vale 1/12 (art. 146 da
            CLT). Quando o aviso prévio é indenizado, o contrato é projetado pelos dias de aviso (art. 487, §1º, da
            CLT e OJ 82 do TST), o que pode acrescentar um ou mais avos. Por isso a calculadora pede as datas de
            admissão e desligamento, em vez de apenas o número de meses trabalhados.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">INSS e Imposto de Renda na rescisão</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Nem todas as verbas rescisórias sofrem descontos. O saldo de salário e o 13º proporcional têm INSS e
            IRRF, calculados separadamente (o 13º tem tributação exclusiva). Já o aviso prévio indenizado, as
            férias indenizadas (vencidas e proporcionais) com o terço constitucional e a multa do FGTS são isentos
            de INSS e de Imposto de Renda. Em 2026, a redução da Lei 15.270/2025 também se aplica ao saldo de
            salário e ao 13º: se cada parcela não passar de R$ 5.000, o IRRF dela é zerado. Os depósitos de FGTS
            do mês da rescisão (8% sobre saldo de salário, 13º e aviso indenizado) entram na base da multa.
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
