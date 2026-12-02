'use client';

import { useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { webAppJsonLd } from '../components/seo';
import {
  ANO_REFERENCIA,
  type Atividade,
  ICMS_MEI,
  INSS_MEI,
  ISS_MEI,
  SALARIO_MINIMO,
  VALORES_DAS,
  limiteAnual,
  limiteMensalProporcional,
  vencimentoDas,
} from '../data/mei';

function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DIAS_SEMANA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

const ANO = ANO_REFERENCIA;
const LIMITE = limiteAnual(ANO);
const LIMITE_MES = limiteMensalProporcional(ANO);
const MAX_DAS = VALORES_DAS.ambos.total;

/** Calculado no build (determinístico): vencimentos das 12 competências do ano de referência. */
const VENCIMENTOS = MESES.map((mes, i) => {
  const d = vencimentoDas(ANO, i + 1);
  return {
    competencia: `${mes}/${ANO}`,
    iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
    data: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`,
    diaSemana: DIAS_SEMANA[d.getDay()],
    prorrogado: d.getDate() !== 20,
  };
});

const FAQ = [
  {
    q: `Qual o valor do DAS-MEI em ${ANO}?`,
    a: `Em ${ANO}, o DAS-MEI é ${formatBRL(VALORES_DAS.comercio.total)} para Comércio/Indústria, ${formatBRL(VALORES_DAS.servicos.total)} para Serviços e ${formatBRL(VALORES_DAS.ambos.total)} para Comércio e Serviços. Os valores são compostos por ${formatBRL(INSS_MEI)} de INSS (5% do salário mínimo de ${formatBRL(SALARIO_MINIMO)}) mais ${formatBRL(ICMS_MEI)} de ICMS e/ou ${formatBRL(ISS_MEI)} de ISS.`,
  },
  {
    q: `Qual o limite de faturamento anual do MEI em ${ANO}?`,
    a: `O limite anual de faturamento do MEI em ${ANO} é de ${formatBRL(LIMITE)}. Quem abre a empresa durante o ano tem limite proporcional: ${formatBRL(LIMITE_MES)} multiplicado pelo número de meses de atividade, contando o mês de abertura. A Lei Complementar nº 238/2026 elevou o teto para R$ 110.000 em 2027 e R$ 140.000 a partir de 2028.`,
  },
  {
    q: 'Quando vence o DAS-MEI?',
    a: 'O DAS-MEI vence no dia 20 do mês seguinte ao da competência (o DAS de março vence em 20 de abril, por exemplo). Se o dia 20 cair em sábado, domingo ou feriado nacional, o prazo passa para o próximo dia útil. O pagamento pode ser feito por boleto, Pix, débito automático ou cartão de crédito.',
  },
  {
    q: 'O que acontece se eu ultrapassar o limite de faturamento?',
    a: `Se você ultrapassar o limite em até 20% (até ${formatBRL(LIMITE * 1.2)} em ${ANO}), continua como MEI até o fim do ano, paga um DAS complementar sobre o excesso e passa a ser Microempresa (ME) a partir de janeiro do ano seguinte. Se ultrapassar mais de 20%, o desenquadramento é retroativo a janeiro (ou à data de abertura) e os tributos devem ser recalculados como ME.`,
  },
];

export default function DASMEIPage() {
  const [atividade, setAtividade] = useState<Atividade>('servicos');
  const [receitaMensal, setReceitaMensal] = useState<string>('');
  const [mesAbertura, setMesAbertura] = useState<string>('');
  const [hojeIso, setHojeIso] = useState<string | null>(null);

  // A data de hoje só é lida no navegador (a página estática é gerada no build)
  useEffect(() => {
    const d = new Date();
    setHojeIso(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  }, []);
  const proximoVencimento = hojeIso ? VENCIMENTOS.find((v) => v.iso >= hojeIso)?.iso : undefined;

  const valor = VALORES_DAS[atividade];

  const calculoLimite = useMemo(() => {
    // Aceita "1.234,56", "1234,56" e "1234.56"
    const normalizado = receitaMensal.includes(',') ? receitaMensal.replace(/\./g, '').replace(',', '.') : receitaMensal;
    const n = parseFloat(normalizado);
    const receita = Number.isFinite(n) && n > 0 ? n : 0;
    const mes = parseInt(mesAbertura, 10);

    const prorrata = mes >= 1 && mes <= 12;
    const mesesAtividade = prorrata ? 12 - mes + 1 : 12;
    const limiteAplicavel = LIMITE_MES * mesesAtividade;
    // Projeção considera apenas os meses em que a empresa existe no ano
    const projecaoAnual = receita * mesesAtividade;
    const percentual = limiteAplicavel > 0 ? (projecaoAnual / limiteAplicavel) * 100 : 0;

    return {
      receita,
      limiteAplicavel,
      prorrata,
      mesesAtividade,
      projecaoAnual,
      percentual,
      alerta: percentual > 80,
      ultrapassou: percentual > 100,
      acima20: percentual > 120,
    };
  }, [receitaMensal, mesAbertura]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webAppJsonLd({
              name: `Calculadora DAS-MEI ${ANO}`,
              path: '/das-mei',
              description: `Calcule o valor mensal do DAS-MEI ${ANO}, veja o calendário de vencimentos e acompanhe o limite anual de faturamento.`,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: `Calculadora DAS-MEI ${ANO}`, href: '/das-mei' }]} />

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white">
            Calculadora DAS-MEI {ANO}
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Descubra o valor mensal do DAS-MEI {ANO} conforme a sua atividade, consulte as datas de vencimento e acompanhe o limite anual de faturamento.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-6">
          <div>
            <p className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" id="atividade-label">
              Tipo de atividade
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-labelledby="atividade-label">
              {(Object.keys(VALORES_DAS) as Atividade[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={atividade === key}
                  onClick={() => setAtividade(key)}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left ${
                    atividade === key
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-indigo-300 dark:hover:border-indigo-700'
                  }`}
                >
                  {VALORES_DAS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="receita" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Receita mensal média (opcional)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">R$</span>
                <input
                  id="receita"
                  type="text"
                  inputMode="decimal"
                  value={receitaMensal}
                  onChange={(e) => setReceitaMensal(e.target.value.replace(/[^\d.,]/g, ''))}
                  placeholder="0,00"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
            <div>
              <label htmlFor="mes" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Mês de abertura em {ANO} (opcional)
              </label>
              <select
                id="mes"
                value={mesAbertura}
                onChange={(e) => setMesAbertura(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Já era MEI antes de {ANO}</option>
                {MESES.map((m, i) => (
                  <option key={m} value={String(i + 1)}>{m}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-2xl p-6 shadow-xl shadow-indigo-500/20">
            <p className="text-sm font-semibold text-indigo-100 uppercase tracking-wider">Valor do DAS mensal</p>
            <p className="mt-2 text-4xl sm:text-5xl font-extrabold font-display">{formatBRL(valor.total)}</p>
            <p className="mt-1 text-sm text-indigo-100">{valor.label} - {ANO}</p>
            <div className="mt-5 pt-5 border-t border-white/20 space-y-1.5 text-sm">
              <div className="flex justify-between gap-3"><span className="text-indigo-100">INSS (5% de {formatBRL(SALARIO_MINIMO)})</span><span className="font-semibold">{formatBRL(valor.inss)}</span></div>
              {valor.icms > 0 && (
                <div className="flex justify-between"><span className="text-indigo-100">ICMS (estado)</span><span className="font-semibold">{formatBRL(valor.icms)}</span></div>
              )}
              {valor.iss > 0 && (
                <div className="flex justify-between"><span className="text-indigo-100">ISS (município)</span><span className="font-semibold">{formatBRL(valor.iss)}</span></div>
              )}
              <div className="flex justify-between pt-1.5 border-t border-white/10"><span className="text-indigo-100">Total no ano (12 guias)</span><span className="font-semibold">{formatBRL(valor.total * 12)}</span></div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Limite anual {ANO}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
              {formatBRL(calculoLimite.limiteAplicavel)}
            </p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {calculoLimite.prorrata
                ? `Proporcional (${calculoLimite.mesesAtividade} ${calculoLimite.mesesAtividade === 1 ? 'mês' : 'meses'} x ${formatBRL(LIMITE_MES)})`
                : `Limite cheio para ${ANO}`}
            </p>

            {calculoLimite.receita > 0 && (
              <div className="mt-5 pt-5 border-t border-gray-200 dark:border-gray-800 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Projeção no ano ({calculoLimite.mesesAtividade} {calculoLimite.mesesAtividade === 1 ? 'mês' : 'meses'})</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{formatBRL(calculoLimite.projecaoAnual)}</span>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-500 dark:text-gray-400">% do limite</span>
                    <span className={`font-semibold ${calculoLimite.ultrapassou ? 'text-red-600 dark:text-red-400' : calculoLimite.alerta ? 'text-amber-600 dark:text-amber-400' : 'text-gray-900 dark:text-white'}`}>
                      {calculoLimite.percentual.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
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
                    Atenção: você está acima de 80% do limite anual. Acompanhe o faturamento mês a mês para não ser desenquadrado.
                  </p>
                )}
                {calculoLimite.ultrapassou && !calculoLimite.acima20 && (
                  <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">
                    A projeção ultrapassa o limite em até 20%: você segue MEI até dezembro, paga DAS complementar sobre o excesso e vira Microempresa em janeiro.
                  </p>
                )}
                {calculoLimite.acima20 && (
                  <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">
                    A projeção ultrapassa o limite em mais de 20%: o desenquadramento seria retroativo e os tributos teriam de ser recalculados como Microempresa. Procure um contador.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
          <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
            <strong>Valores de {ANO}</strong> calculados com o salário mínimo de {formatBRL(SALARIO_MINIMO)} (Banco Central, série
            SGS 1619). Os valores oficiais da sua guia aparecem no PGMEI; em caso de dúvida, consulte o{' '}
            <a href="https://www.gov.br/empresas-e-negocios/pt-br/empreendedor" target="_blank" rel="noopener" className="underline font-semibold">
              Portal do Empreendedor
            </a>.
          </p>
        </div>

        <section className="mt-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Calendário de vencimentos do DAS-MEI {ANO}</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Dia 20 do mês seguinte, prorrogado para o próximo dia útil em fins de semana e feriados nacionais.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800">
                  <th className="py-2 pr-3 font-semibold">Competência</th>
                  <th className="py-2 pr-3 font-semibold">Vencimento</th>
                  <th className="py-2 font-semibold">Dia da semana</th>
                </tr>
              </thead>
              <tbody>
                {VENCIMENTOS.map((v) => {
                  const destaque = v.iso === proximoVencimento;
                  return (
                    <tr key={v.competencia} className={`border-b border-gray-100 dark:border-gray-800 ${destaque ? 'bg-indigo-50 dark:bg-indigo-900/20 font-semibold' : ''}`}>
                      <td className="py-2 pr-3 text-gray-900 dark:text-white">{v.competencia}</td>
                      <td className="py-2 pr-3 text-gray-900 dark:text-white">
                        {v.data}
                        {v.prorrogado && <span className="ml-1 text-xs text-amber-600 dark:text-amber-400">(prorrogado)</span>}
                        {destaque && <span className="ml-1 text-xs text-indigo-600 dark:text-indigo-400">próximo</span>}
                      </td>
                      <td className="py-2 text-gray-600 dark:text-gray-400">{v.diaSemana}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Feriados estaduais e municipais não entram no cálculo. Se houver feriado bancário na sua cidade, confirme a data no PGMEI.
          </p>
        </section>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">O que é o DAS-MEI</h2>
          <p className="text-gray-600 dark:text-gray-400">
            DAS-MEI é a sigla para Documento de Arrecadação do Simples Nacional do Microempreendedor
            Individual. Trata-se da guia única que reúne todos os tributos devidos pelo MEI em um
            valor mensal fixo e simplificado. Em vez de pagar separadamente INSS, ISS e ICMS, o
            microempreendedor recolhe tudo de uma vez, em uma única guia, com vencimento no dia 20
            do mês seguinte ao da competência.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O grande diferencial do MEI em relação a outros regimes tributários é justamente a
            simplicidade do recolhimento e o valor reduzido. Enquanto uma microempresa (ME) paga
            tributos calculados como percentual do faturamento, o MEI paga uma quantia fixa que em{' '}
            {ANO} não passa de {formatBRL(MAX_DAS)} por mês — independentemente de quanto faturou,
            desde que respeite o limite anual.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como o valor é composto em {ANO}</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O DAS-MEI {ANO} é formado por até três componentes, dependendo da atividade exercida:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>INSS:</strong> {formatBRL(INSS_MEI)}, que correspondem a 5% do salário mínimo de {ANO} ({formatBRL(SALARIO_MINIMO)}) e garantem a cobertura previdenciária</li>
            <li><strong>ICMS:</strong> {formatBRL(ICMS_MEI)}, apenas para atividades de comércio ou indústria (imposto estadual)</li>
            <li><strong>ISS:</strong> {formatBRL(ISS_MEI)}, apenas para atividades de prestação de serviços (imposto municipal)</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Por isso, o valor final varia: quem é só comércio ou indústria paga {formatBRL(VALORES_DAS.comercio.total)}; quem é só
            serviços paga {formatBRL(VALORES_DAS.servicos.total)}; e quem exerce as duas atividades paga {formatBRL(VALORES_DAS.ambos.total)}.
            O INSS recolhido garante ao MEI direito a aposentadoria por idade, auxílio por incapacidade
            temporária (antigo auxílio-doença), salário-maternidade e, para os dependentes, pensão por
            morte e auxílio-reclusão. Os benefícios do plano simplificado de 5% são calculados sobre um
            salário mínimo; quem quiser se aposentar com valor maior precisa complementar o recolhimento
            ao INSS.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como o valor mudou nos últimos anos</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Como o INSS do MEI é atrelado ao salário mínimo, o DAS sobe sempre que o mínimo é reajustado,
            normalmente em janeiro. Em 2025, com salário mínimo de R$ 1.518,00, o DAS era R$ 76,90
            (comércio), R$ 80,90 (serviços) ou R$ 81,90 (ambos). Em 2026, com o mínimo de R$ 1.621,00
            fixado pelo Decreto nº 12.797/2025, os valores passaram para R$ 82,05, R$ 86,05 e R$ 87,05. Os
            componentes de ICMS e ISS continuam fixos desde a criação do MEI.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como pagar o DAS-MEI</h2>
          <p className="text-gray-600 dark:text-gray-400">
            A guia é emitida no PGMEI (Programa Gerador do DAS do MEI), no Portal do Empreendedor ou no
            aplicativo MEI. As formas de pagamento são:
          </p>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li><strong>Boleto bancário:</strong> pode ser pago em qualquer banco, lotérica ou internet banking.</li>
            <li><strong>Pix:</strong> a guia DAS traz QR Code Pix, o que torna o pagamento instantâneo.</li>
            <li><strong>Débito automático:</strong> configurado no PGMEI ou no aplicativo, garante que o pagamento aconteça sozinho todo mês.</li>
            <li><strong>Cartão de crédito:</strong> opção disponibilizada pela Receita Federal desde 2025, útil para quem precisa de alguns dias a mais de fôlego no caixa.</li>
          </ol>
          <p className="text-gray-600 dark:text-gray-400">
            O vencimento é no dia 20 do mês seguinte à competência. Se o dia 20 cair em fim de semana
            ou feriado nacional, o prazo é prorrogado para o próximo dia útil — veja a tabela acima.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Limite de faturamento em {ANO} e o novo teto do MEI</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Em {ANO}, o limite anual de faturamento do MEI é de {formatBRL(LIMITE)}, o equivalente a uma
            média mensal de {formatBRL(LIMITE_MES)}. Quem abre a empresa durante o ano tem o limite
            proporcional ao número de meses de atividade, contando o mês de abertura: por exemplo, quem
            abre em julho tem limite de {formatBRL(LIMITE_MES * 6)} (6 meses x {formatBRL(LIMITE_MES)}).
          </p>
          {ANO < 2028 && (
            <p className="text-gray-600 dark:text-gray-400">
              <strong>Mudança aprovada:</strong> a Lei Complementar nº 238, sancionada em 21 de outubro de
              2026, eleva o teto do MEI em duas etapas: <strong>R$ 110.000 em 2027</strong> (R$ 9.166,67 por
              mês de atividade) e <strong>R$ 140.000 a partir de 2028</strong> (R$ 11.666,67 por mês). A mesma
              lei amplia de um para dois o número de empregados que o MEI pode contratar. Até 31 de
              dezembro de 2026, porém, continua valendo o limite de R$ 81.000.
            </p>
          )}
          <p className="text-gray-600 dark:text-gray-400">
            Se você ultrapassar o limite anual em até 20% (até {formatBRL(LIMITE * 1.2)} em {ANO}),
            continua como MEI até o final do ano e passa a ser Microempresa (ME) a partir de 1º de
            janeiro do ano seguinte. Nesse caso, recolhe um DAS complementar sobre o valor que excedeu
            o limite, na declaração anual.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Se ultrapassar mais de 20% do limite, o desenquadramento é retroativo a janeiro do ano
            corrente (ou à data de abertura), e você precisa recolher os tributos do Simples Nacional
            como Microempresa desde então. Por isso, é importante acompanhar a receita mensal e pedir o
            desenquadramento voluntário antes de estourar o teto.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Consequências de atrasar o DAS</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Atrasar o DAS-MEI gera multa de 0,33% ao dia (limitada a 20%) e juros pela taxa Selic. O
            atraso também compromete a contagem de carência no INSS, podendo impedir o acesso a
            benefícios como o auxílio por incapacidade e o salário-maternidade. Débitos em aberto podem
            ser inscritos em dívida ativa e levar à exclusão do Simples Nacional, e quem fica muito tempo
            sem pagar o DAS e sem entregar a declaração anual corre o risco de ter o CNPJ cancelado.
            Por isso, o débito automático é uma ótima ideia para quem tende a esquecer.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Declaração anual (DASN-SIMEI)</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Além do DAS mensal, todo MEI precisa entregar até 31 de maio a Declaração Anual do Simples
            Nacional (DASN-SIMEI), informando o faturamento bruto do ano anterior e se teve empregado.
            A entrega fora do prazo gera multa mínima de R$ 50,00. Use a projeção desta calculadora ao
            longo do ano para chegar à declaração sem surpresas.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Perguntas frequentes</h2>
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-400">{f.a}</p>
            </div>
          ))}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso ser MEI e CLT ao mesmo tempo?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. Você pode ser MEI e ter um emprego CLT simultaneamente, desde que respeite o
            contrato de trabalho (cláusulas de exclusividade, conflito de interesses, etc.). Nesse
            caso, o INSS pago via DAS é recolhido além da contribuição descontada no seu salário.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como gerar a guia DAS?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Acesse o PGMEI pelo Portal do Empreendedor, informe o CNPJ (ou entre com a conta gov.br),
            escolha o ano e marque os meses que deseja pagar. O sistema gera a guia com código de barras
            e QR Code Pix. Pelo aplicativo MEI a operação é ainda mais rápida.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Precisa formalizar um trabalho? Use também o nosso{' '}
            <a href="/orcamento" className="text-indigo-600 dark:text-indigo-400">gerador de orçamento</a> e o{' '}
            <a href="/contrato-prestacao-servicos" className="text-indigo-600 dark:text-indigo-400">modelo de contrato de prestação de serviços</a>.
          </p>
        </div>
      </div>
    </>
  );
}
