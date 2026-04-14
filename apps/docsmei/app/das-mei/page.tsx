'use client';

import { useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';

type Atividade = 'comercio' | 'servicos' | 'ambos';

const VALORES_2026: Record<Atividade, { inss: number; icms: number; iss: number; total: number; label: string }> = {
  comercio: { inss: 75.9, icms: 1, iss: 0, total: 76.9, label: 'Comércio ou Indústria' },
  servicos: { inss: 75.9, icms: 0, iss: 5, total: 80.9, label: 'Serviços' },
  ambos: { inss: 75.9, icms: 1, iss: 5, total: 81.9, label: 'Comércio e Serviços' },
};

const LIMITE_ANUAL = 81000;

function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

export default function DASMEIPage() {
  const [atividade, setAtividade] = useState<Atividade>('servicos');
  const [receitaMensal, setReceitaMensal] = useState<string>('');
  const [mesAbertura, setMesAbertura] = useState<string>('');

  const valor = VALORES_2026[atividade];

  const calculoLimite = useMemo(() => {
    const receita = parseFloat(receitaMensal.replace(',', '.')) || 0;
    const mes = parseInt(mesAbertura, 10);

    let limiteAplicavel = LIMITE_ANUAL;
    let prorrata = false;
    if (mes && mes >= 1 && mes <= 12) {
      const mesesRestantes = 12 - mes + 1;
      limiteAplicavel = 6750 * mesesRestantes;
      prorrata = true;
    }

    const projecaoAnual = receita * 12;
    const percentual = limiteAplicavel > 0 ? (projecaoAnual / limiteAplicavel) * 100 : 0;
    const alerta = percentual > 80;
    const ultrapassou = percentual > 100;

    return {
      receita,
      limiteAplicavel,
      prorrata,
      mesesRestantes: prorrata ? 12 - mes + 1 : 12,
      projecaoAnual,
      percentual,
      alerta,
      ultrapassou,
    };
  }, [receitaMensal, mesAbertura]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora DAS-MEI 2026',
            url: 'https://docsmei.com/das-mei',
            description: 'Calcule o valor mensal do DAS-MEI 2026 e acompanhe o limite anual de faturamento.',
            applicationCategory: 'BusinessApplication',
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
                name: 'Qual o valor do DAS-MEI em 2026?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Em 2026, o DAS-MEI é R$76,90 para Comércio/Indústria, R$80,90 para Serviços e R$81,90 para Comércio e Serviços. Os valores são compostos por R$75,90 de INSS mais R$1,00 de ICMS e/ou R$5,00 de ISS.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o limite de faturamento anual do MEI em 2026?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O limite anual de faturamento do MEI em 2026 é de R$81.000. Quem abre a empresa durante o ano tem o limite proporcional: R$6.750 multiplicado pelo número de meses restantes (incluindo o mês de abertura).',
                },
              },
              {
                '@type': 'Question',
                name: 'Como pagar o DAS-MEI?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O DAS-MEI pode ser pago por boleto bancário (gerado no Portal do Empreendedor ou no app MEI), débito automático em conta corrente, ou Pix. O vencimento é todo dia 20 de cada mês.',
                },
              },
              {
                '@type': 'Question',
                name: 'O que acontece se eu ultrapassar o limite de faturamento?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Se você ultrapassar em até 20% (R$97.200), continua como MEI até o fim do ano e migra para Microempresa (ME) no ano seguinte, pagando a diferença dos tributos. Se ultrapassar mais de 20%, a migração é retroativa e os tributos devem ser recalculados desde janeiro.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Calculadora DAS-MEI 2026', href: '/das-mei' }]} />

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white">
            Calculadora DAS-MEI 2026
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Descubra o valor mensal do DAS-MEI 2026 conforme a sua atividade e acompanhe o limite anual de faturamento.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Tipo de atividade
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(Object.keys(VALORES_2026) as Atividade[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setAtividade(key)}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left ${
                    atividade === key
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-indigo-300 dark:hover:border-indigo-700'
                  }`}
                >
                  {VALORES_2026[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="receita" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Receita mensal (opcional)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">R$</span>
                <input
                  id="receita"
                  type="text"
                  inputMode="decimal"
                  value={receitaMensal}
                  onChange={(e) => setReceitaMensal(e.target.value)}
                  placeholder="0,00"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
            <div>
              <label htmlFor="mes" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Mês de abertura (opcional)
              </label>
              <select
                id="mes"
                value={mesAbertura}
                onChange={(e) => setMesAbertura(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Já era MEI em janeiro</option>
                <option value="1">Janeiro</option>
                <option value="2">Fevereiro</option>
                <option value="3">Março</option>
                <option value="4">Abril</option>
                <option value="5">Maio</option>
                <option value="6">Junho</option>
                <option value="7">Julho</option>
                <option value="8">Agosto</option>
                <option value="9">Setembro</option>
                <option value="10">Outubro</option>
                <option value="11">Novembro</option>
                <option value="12">Dezembro</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-2xl p-6 shadow-xl shadow-indigo-500/20">
            <p className="text-sm font-semibold text-indigo-100 uppercase tracking-wider">Valor do DAS mensal</p>
            <p className="mt-2 text-4xl sm:text-5xl font-extrabold font-display">{formatBRL(valor.total)}</p>
            <p className="mt-1 text-sm text-indigo-100">{valor.label} - 2026</p>
            <div className="mt-5 pt-5 border-t border-white/20 space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-indigo-100">INSS (5% do salário mínimo)</span><span className="font-semibold">{formatBRL(valor.inss)}</span></div>
              {valor.icms > 0 && (
                <div className="flex justify-between"><span className="text-indigo-100">ICMS</span><span className="font-semibold">{formatBRL(valor.icms)}</span></div>
              )}
              {valor.iss > 0 && (
                <div className="flex justify-between"><span className="text-indigo-100">ISS</span><span className="font-semibold">{formatBRL(valor.iss)}</span></div>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Limite anual</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
              {formatBRL(calculoLimite.limiteAplicavel)}
            </p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {calculoLimite.prorrata
                ? `Proporcional (${calculoLimite.mesesRestantes} meses x R$ 6.750)`
                : 'Limite cheio para 2026'}
            </p>

            {calculoLimite.receita > 0 && (
              <div className="mt-5 pt-5 border-t border-gray-200 dark:border-gray-800 space-y-3">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Projeção anual</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{formatBRL(calculoLimite.projecaoAnual)}</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-500 dark:text-gray-400">% do limite</span>
                    <span className={`font-semibold ${calculoLimite.ultrapassou ? 'text-red-600 dark:text-red-400' : calculoLimite.alerta ? 'text-amber-600 dark:text-amber-400' : 'text-gray-900 dark:text-white'}`}>
                      {calculoLimite.percentual.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${calculoLimite.ultrapassou ? 'bg-red-500' : calculoLimite.alerta ? 'bg-amber-500' : 'bg-indigo-600'}`}
                      style={{ width: `${Math.min(calculoLimite.percentual, 100)}%` }}
                    />
                  </div>
                </div>
                {calculoLimite.alerta && !calculoLimite.ultrapassou && (
                  <p className="text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg">
                    Atenção: você está acima de 80% do limite anual. Considere reduzir o ritmo no fim do ano ou se preparar para migrar para ME.
                  </p>
                )}
                {calculoLimite.ultrapassou && (
                  <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">
                    A projeção ultrapassa o limite anual do MEI. Você precisará migrar para Microempresa e pode ter que recolher tributos retroativos.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
          <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
            <strong>Valores de referência para 2026.</strong> Os valores oficiais são divulgados pela Receita Federal e podem
            sofrer atualização. Em caso de dúvida, consulte sempre o{' '}
            <a href="https://www.gov.br/empresas-e-negocios/pt-br/empreendedor" target="_blank" rel="noopener" className="underline font-semibold">
              Portal do Empreendedor
            </a>.
          </p>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">O que é o DAS-MEI</h2>
          <p className="text-gray-600 dark:text-gray-400">
            DAS-MEI é a sigla para Documento de Arrecadação do Simples Nacional - Microempreendedor
            Individual. Trata-se da guia única que reúne todos os tributos devidos pelo MEI em um
            valor mensal fixo e simplificado. Em vez de pagar separadamente INSS, ISS e ICMS, o
            microempreendedor recolhe tudo de uma vez, em uma única guia, com vencimento sempre no
            dia 20 de cada mês.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O grande diferencial do MEI em relação a outros regimes tributários é justamente a
            simplicidade do recolhimento e o valor reduzido. Enquanto uma microempresa (ME) pode
            pagar centenas ou milhares de reais em tributos por mês, o MEI paga uma quantia fixa
            que dificilmente passa de R$82 — independente do faturamento, desde que respeite o
            limite anual.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como o valor é composto em 2026</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O DAS-MEI 2026 é formado por três componentes, dependendo da atividade exercida:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>INSS:</strong> R$75,90 (corresponde a 5% do salário mínimo de 2026, garantindo cobertura previdenciária)</li>
            <li><strong>ICMS:</strong> R$1,00 (apenas para atividades de comércio ou indústria)</li>
            <li><strong>ISS:</strong> R$5,00 (apenas para atividades de prestação de serviços)</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Por isso, o valor final varia: quem é só comércio paga R$76,90; quem é só serviços paga
            R$80,90; e quem exerce as duas atividades paga R$81,90. O INSS recolhido garante ao MEI
            direito a aposentadoria por idade, auxílio-doença, salário-maternidade, pensão por morte
            para dependentes e auxílio-reclusão.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como pagar o DAS-MEI</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Existem três formas principais de pagar o DAS-MEI:
          </p>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li><strong>Boleto bancário:</strong> emitido no Portal do Empreendedor (gov.br/empresas-e-negocios) ou no aplicativo MEI, pode ser pago em qualquer banco, lotérica ou Internet Banking.</li>
            <li><strong>Débito automático:</strong> pode ser configurado pelo aplicativo MEI ou no Portal do Empreendedor, garantindo que o pagamento aconteça automaticamente todo mês.</li>
            <li><strong>Pix:</strong> a guia DAS já vem com QR Code Pix integrado, o que torna o pagamento instantâneo e gratuito.</li>
          </ol>
          <p className="text-gray-600 dark:text-gray-400">
            O vencimento é sempre no dia 20 de cada mês. Se cair em fim de semana ou feriado, o
            prazo é prorrogado para o próximo dia útil.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Limite de faturamento e o que fazer se ultrapassar</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Em 2026, o limite anual de faturamento do MEI é de R$81.000, o equivalente a uma média
            mensal de R$6.750. Quem abre a empresa durante o ano tem o limite proporcional ao número
            de meses restantes: por exemplo, quem abre em julho tem limite de R$40.500 (6 meses x
            R$6.750).
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Se você ultrapassar o limite anual em até 20% (até R$97.200), continua como MEI até o
            final do ano vigente e é obrigado a migrar para Microempresa (ME) a partir de 1º de
            janeiro do ano seguinte. Nesse caso, paga a diferença dos tributos do Simples Nacional
            sobre o que excedeu R$81.000.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Se ultrapassar mais de 20% do limite, o desenquadramento é retroativo a janeiro do ano
            corrente, e você precisa recolher todos os tributos do Simples Nacional como Microempresa
            desde o início do ano. Por isso, é importante acompanhar a receita mensal e fazer o
            desenquadramento voluntário antes de estourar o teto.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Consequências de atrasar o DAS</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Atrasar o DAS-MEI gera multa de 0,33% ao dia (limitada a 20%) e juros pela taxa Selic.
            Pior: o atraso compromete a contagem do tempo de contribuição ao INSS, podendo afetar a
            aposentadoria e o direito a benefícios previdenciários. MEIs com 12 meses de DAS em
            atraso podem até ser excluídos do regime e ter o CNPJ baixado pela Receita Federal.
            Por isso, o débito automático é uma ótima ideia para quem tende a esquecer.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Perguntas frequentes</h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso ser MEI e CLT ao mesmo tempo?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. Você pode ser MEI e ter um emprego CLT simultaneamente, desde que respeite o
            contrato de trabalho (cláusulas de exclusividade, conflito de interesses, etc.). Nesse
            caso, o INSS pago via DAS é complementar.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como gerar a guia DAS?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Acesse o Portal do Empreendedor (gov.br) com a sua conta gov.br, vá em &quot;Já sou MEI&quot;
            e clique em &quot;Pagamento de Contribuição Mensal - DAS&quot;. Selecione o período e
            gere o boleto. Pelo aplicativo MEI a operação é ainda mais rápida.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O DAS-MEI vai aumentar todo ano?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O componente INSS aumenta sempre que o salário mínimo é reajustado, já que corresponde
            a 5% dele. Os componentes ICMS e ISS são fixos. Em 2025 o DAS de serviços era R$76,60;
            em 2026 ficou R$80,90 acompanhando o reajuste do salário mínimo.
          </p>
        </div>
      </div>
    </>
  );
}
