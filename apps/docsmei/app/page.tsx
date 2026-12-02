import type { Metadata } from 'next';
import { tools } from './components/tools';
import { pageMetadata } from './components/seo';
import { ANO_REFERENCIA } from './data/mei';

export const metadata: Metadata = {
  ...pageMetadata({
    path: '/',
    title: 'DocsMEI - Documentos e Contratos para MEI Online Grátis',
    description: `Crie orçamentos, contratos de prestação de serviços, contratos de locação, declarações, procurações e calcule o DAS-MEI ${ANO_REFERENCIA}. Tudo grátis e no seu navegador.`,
  }),
  // Evita o template "%s | DocsMEI" duplicar a marca no título da home
  title: { absolute: 'DocsMEI - Documentos e Contratos para MEI Online Grátis' },
};

const faqs = [
  {
    q: 'O DocsMEI é mesmo grátis?',
    a: 'Sim, 100% grátis e sem limites. Não exigimos cadastro, e você pode gerar quantos documentos precisar. O site se mantém com anúncios automáticos do Google AdSense.',
  },
  {
    q: 'Os meus dados ficam armazenados em algum servidor?',
    a: 'Não. Tudo o que você digita nos formulários (nome, CPF, valores, cláusulas) é processado exclusivamente no seu navegador, e os PDFs são gerados localmente. O rascunho fica salvo apenas no armazenamento local do seu próprio navegador. A única exceção é a busca opcional por CNPJ ou CEP: ao clicar em "Buscar", somente o número digitado é consultado na BrasilAPI, um serviço público e gratuito.',
  },
  {
    q: 'Os modelos de contrato têm validade jurídica?',
    a: 'Os modelos disponibilizados seguem padrões usuais do direito brasileiro e podem ser usados como ponto de partida. Para situações de alto valor ou complexas, recomendamos a revisão por um advogado.',
  },
  {
    q: 'Preciso ser MEI para usar?',
    a: 'Não. Apesar do nome, o DocsMEI atende qualquer profissional autônomo, freelancer ou pessoa física que precise dos documentos disponibilizados.',
  },
  {
    q: 'Funciona no celular?',
    a: 'Sim. Todas as ferramentas são responsivas e funcionam em qualquer navegador moderno, no desktop ou no celular.',
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'DocsMEI',
            url: 'https://docsmei.com',
            description:
              'Documentos profissionais grátis para MEI e autônomos: orçamentos, contratos, declarações, procurações e calculadora DAS-MEI.',
            inLanguage: 'pt-BR',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'DocsMEI',
            url: 'https://docsmei.com',
            logo: 'https://docsmei.com/logo.svg',
            email: 'contato@docsmei.com',
            description:
              'Plataforma gratuita de documentos e ferramentas para microempreendedores individuais (MEI) e autônomos brasileiros.',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-800 to-blue-900 text-white">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15) 0, transparent 50%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.1) 0, transparent 50%)' }} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <p className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wider uppercase text-indigo-100 mb-5">
            Para MEI e autônomos
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display">
            Documentos profissionais para MEI e Autônomos,{' '}
            <span className="text-indigo-200">grátis</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto leading-relaxed">
            Orçamentos, contratos, declarações, procurações e calculadora DAS-MEI. Tudo gerado no seu
            navegador, sem cadastro, sem custos, sem complicação.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/orcamento"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white text-indigo-700 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Criar Orçamento
            </a>
            <a
              href="/contrato-prestacao-servicos"
              className="inline-flex items-center px-6 py-3 rounded-full bg-indigo-500/30 text-white font-semibold border border-white/20 hover:bg-indigo-500/50 transition-all"
            >
              Contrato de Serviços
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-gray-900 dark:text-white mb-2 text-center">
          Ferramentas disponíveis
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-10">
          Tudo que você precisa para profissionalizar o seu trabalho como MEI ou autônomo.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              className="group flex flex-col p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                {iconFor(tool.id)}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {tool.title}
              </h3>
              <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1">
                {tool.description}
              </p>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                Abrir ferramenta
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-gray-900 dark:text-white text-center mb-12">
            Como funciona
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/30">
                1
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Escolha a ferramenta</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                Navegue pelas opções e abra o gerador que você precisa: orçamento, contrato, declaração ou calculadora.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/30">
                2
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Preencha o formulário</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                Os formulários são curtos e diretos. Você verá uma prévia atualizada conforme digita os dados.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/30">
                3
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Baixe o PDF</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                Clique em &quot;Baixar PDF&quot; e pronto. O arquivo é gerado no seu navegador e baixado direto pra você.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-gray-900 dark:text-white">
            O DocsMEI nasceu pra resolver o problema burocrático do pequeno empreendedor brasileiro
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Quem é MEI ou autônomo no Brasil sabe: além de prestar o serviço ou vender o produto,
            tem que lidar com uma montanha de papelada que ninguém ensinou na escola. Como fazer um
            orçamento profissional pra mandar pro cliente? Como formalizar um trabalho recorrente
            sem virar refém de um modelo de contrato baixado em um site qualquer? Como calcular
            corretamente o DAS-MEI todo mês? Como redigir uma declaração de residência que vá ser
            aceita no INSS?
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            As alternativas tradicionais costumam ser caras, complicadas, ou os dois ao mesmo tempo.
            Plataformas como Jotform e Cora cobram assinatura mensal pra liberar modelos básicos.
            Escritórios de contabilidade vendem &quot;kits de documentos&quot; por valores que não
            cabem no caixa de quem está começando. E os modelos genéricos espalhados pela internet
            costumam ser desatualizados, mal formatados ou pedem que você instale algum software
            estranho.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O DocsMEI faz diferente: ferramentas web que funcionam direto no navegador, sem cadastro,
            sem instalação, sem assinatura. Você abre a página, preenche o formulário, baixa o PDF e
            pronto. Os dados que você digita não são enviados para nós — não temos servidor de
            banco de dados, não armazenamos nada, não vendemos lead pra ninguém. O modelo de
            sustentação são anúncios automáticos do Google AdSense, que aparecem nas laterais e entre
            as seções, mas não atrapalham o uso.
          </p>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para quem o DocsMEI é
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Pensamos cada ferramenta para resolver o dia a dia de microempreendedores individuais
            registrados no Portal do Empreendedor, profissionais autônomos sem CNPJ, freelancers de
            qualquer área (design, programação, redação, fotografia, consultoria), prestadores de
            serviço presenciais (eletricistas, encanadores, pintores, jardineiros), professores
            particulares, terapeutas, esteticistas, pequenos comerciantes que precisam enviar
            orçamentos com rapidez, locadores de imóveis residenciais e qualquer pessoa física que
            precise gerar documentos formais para apresentar a órgãos públicos, instituições
            financeiras ou outras pessoas.
          </p>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Privacidade em primeiro lugar
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Como tudo é processado no seu próprio navegador, o DocsMEI é talvez a forma mais segura
            de gerar esses documentos online. Diferente de plataformas que pedem cadastro e armazenam
            tudo num banco de dados na nuvem, aqui não existe esse risco — porque os dados nunca
            chegam até nós. Para sua comodidade, o formulário guarda um rascunho no armazenamento
            local (localStorage) do seu próprio navegador; basta limpar os dados do site para
            apagá-lo, e em computadores compartilhados vale usar uma janela anônima. As buscas
            opcionais de CNPJ e CEP enviam apenas o número consultado à BrasilAPI.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-gray-900 dark:text-white text-center mb-10">
            Perguntas frequentes
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5"
              >
                <summary className="list-none flex items-start justify-between cursor-pointer">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white pr-4">{f.q}</h3>
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function iconFor(id: string) {
  const common = 'w-6 h-6';
  switch (id) {
    case 'orcamento':
      return (
        <svg className={common} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M9 7h6m-6 4h6m-6 4h4m1 5H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v12a2 2 0 01-2 2z" /></svg>
      );
    case 'contrato-prestacao-servicos':
      return (
        <svg className={common} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
      );
    case 'contrato-locacao-residencial':
      return (
        <svg className={common} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
      );
    case 'declaracao-residencia':
      return (
        <svg className={common} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      );
    case 'procuracao-simples':
      return (
        <svg className={common} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
      );
    case 'das-mei':
      return (
        <svg className={common} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M9 7h6m-6 4h6m-6 4h6M5 5a2 2 0 012-2h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" /></svg>
      );
    default:
      return null;
  }
}
