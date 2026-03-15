import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GeradorFacil - Ferramentas Online Gratuitas',
  description:
    'Ferramentas online gratuitas: gerador de CPF, CNPJ, senhas seguras, QR Code, texto placeholder e contador de caracteres. Rápido, fácil e seguro.',
  keywords: [
    'gerador online grátis',
    'ferramentas online',
    'gerador de cpf',
    'gerador de cnpj',
    'gerador de senha',
    'gerador de qr code',
    'contador de caracteres',
    'gerador de lorem ipsum',
  ],
  openGraph: {
    type: 'website',
    title: 'GeradorFacil - Ferramentas Online Gratuitas',
    description:
      'Ferramentas online gratuitas para o dia a dia. Rápido, fácil e seguro.',
    url: 'https://geradorfacil.com',
    images: [{ url: 'https://geradorfacil.com/og-image.jpg', width: 1200, height: 630, alt: 'GeradorFacil - Ferramentas Online Gratuitas' }],
  },
};

const tools = [
  {
    title: 'Gerador de CPF',
    description:
      'Gere números de CPF válidos para testes e desenvolvimento de software.',
    href: '/geradores/cpf',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
      </svg>
    ),
    badge: 'Popular',
  },
  {
    title: 'Gerador de CNPJ',
    description:
      'Gere números de CNPJ válidos para testes e desenvolvimento de software.',
    href: '/geradores/cnpj',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" />
      </svg>
    ),
    badge: 'Popular',
  },
  {
    title: 'Gerador de Senha',
    description:
      'Crie senhas fortes e seguras com opções de personalização completas.',
    href: '/geradores/senha',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    title: 'Gerador de QR Code',
    description:
      'Crie QR Codes personalizados gratuitamente. Escolha cores, tamanho e baixe em PNG.',
    href: '/geradores/qr-code',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
      </svg>
    ),
  },
  {
    title: 'Gerador de UUID',
    description:
      'Gere UUIDs v4 aleatórios para desenvolvimento. Com ou sem hífens, maiúsculas ou minúsculas.',
    href: '/geradores/uuid',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33" />
      </svg>
    ),
  },
  {
    title: 'Contador de Caracteres',
    description:
      'Conte caracteres, palavras, frases e parágrafos. Inclui limites para redes sociais.',
    href: '/ferramentas/contador-caracteres',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
      </svg>
    ),
  },
  {
    title: 'Gerador de Texto',
    description:
      'Gere texto placeholder (Lorem Ipsum) para seus projetos. Parágrafos, frases ou palavras.',
    href: '/geradores/lorem-ipsum',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'GeradorFacil',
            url: 'https://geradorfacil.com',
            description:
              'Ferramentas online gratuitas: gerador de CPF, CNPJ, senhas, QR Code e mais.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'BRL',
            },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-green-700 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoLTJ2LTZoMnptMC0zMHY2aC0yVjRoMnptLTMwIDI4aDZ2Mmgtc3YtMnptMjgtMGg2djJoLTZ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display animate-fade-in-up">
            Ferramentas Online{' '}
            <span className="text-emerald-200">Gratuitas</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-emerald-100 max-w-2xl mx-auto animate-fade-in-up delay-200">
            Rápido, Fácil e Seguro. Geradores e ferramentas online para o seu dia a dia, 100% grátis.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-up delay-300">
            <a
              href="/geradores/cpf"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Gerar CPF
            </a>
            <a
              href="/geradores/senha"
              className="inline-flex items-center px-6 py-3 rounded-full bg-emerald-500/30 text-white font-semibold border border-white/20 hover:bg-emerald-500/50 transition-all"
            >
              Gerar Senha
            </a>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Nossas Ferramentas
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Escolha a ferramenta que você precisa e use gratuitamente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, i) => (
            <a
              key={tool.href}
              href={tool.href}
              className={`group relative flex flex-col p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:scale-[1.03] hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300 animate-fade-in-scale delay-${(i + 1) * 100}`}
              style={{ animationDelay: `${(i + 1) * 100}ms` }}
            >
              {tool.badge && (
                <span className="absolute top-4 right-4 px-2 py-0.5 text-xs font-medium bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full">
                  {tool.badge}
                </span>
              )}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {tool.icon}
              </div>
              <h3 className="text-lg font-semibold font-display text-gray-900 dark:text-white mb-1">
                {tool.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {tool.description}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Rápido
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Resultados instantâneos, sem espera. Tudo processado no seu navegador.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Seguro
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Nenhum dado é armazenado. Tudo é gerado localmente no seu dispositivo.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                100% Grátis
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Todas as ferramentas são completamente gratuitas, sem limites de uso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Como Funciona
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Nossas ferramentas são simples de usar e não exigem instalação, cadastro ou download.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">1</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Escolha a Ferramenta</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Navegue pela nossa coleção de geradores e ferramentas. Temos opções para desenvolvedores,
              designers, profissionais de marketing e uso pessoal.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">2</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Configure e Gere</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Ajuste as opções conforme sua necessidade — formatação, quantidade, tamanho, tipos de caracteres
              — e clique para gerar. Tudo acontece instantaneamente.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">3</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Copie e Use</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Copie o resultado com um clique ou baixe o arquivo gerado. Sem limites de uso — gere
              quantas vezes precisar, totalmente grátis.
            </p>
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Ferramentas Online Gratuitas para Desenvolvedores e Profissionais
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              O GeradorFacil reúne as ferramentas online mais úteis para o dia a dia de quem trabalha com
              tecnologia, desenvolvimento de software, design e marketing digital. Todas as nossas
              ferramentas são 100% gratuitas, funcionam diretamente no navegador e não exigem cadastro
              ou instalação de software.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Geradores para Desenvolvimento de Software
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Desenvolvedores de software frequentemente precisam de dados fictícios para testar seus
              sistemas. Nossos <a href="/geradores/cpf" className="text-emerald-600 dark:text-emerald-400 hover:underline">geradores de CPF</a> e{' '}
              <a href="/geradores/cnpj" className="text-emerald-600 dark:text-emerald-400 hover:underline">CNPJ</a> criam números
              matematicamente válidos usando os algoritmos oficiais da Receita Federal, perfeitos para
              testar validações de formulários e cadastros em ambientes de desenvolvimento. Já o{' '}
              <a href="/geradores/uuid" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de UUID</a> produz
              identificadores únicos universais no padrão v4, amplamente utilizados em bancos de dados,
              APIs REST e sistemas distribuídos.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Segurança Digital com Senhas Fortes
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              A segurança online começa com senhas fortes. Nosso{' '}
              <a href="/geradores/senha" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de senhas</a> permite criar
              senhas aleatórias e seguras de até 128 caracteres, combinando letras maiúsculas, minúsculas,
              números e caracteres especiais. O medidor de força integrado ajuda você a avaliar a
              robustez da senha gerada. Especialistas em segurança recomendam senhas com pelo menos
              12 caracteres e o uso de um gerenciador de senhas para armazená-las com segurança.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Ferramentas para Marketing e Conteúdo
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Profissionais de marketing e criadores de conteúdo encontram no GeradorFacil ferramentas
              essenciais para o trabalho diário. O{' '}
              <a href="/geradores/qr-code" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de QR Code</a> permite
              criar códigos QR personalizados com cores e tamanhos customizáveis, ideais para campanhas
              de marketing, cartões de visita e materiais impressos. O{' '}
              <a href="/ferramentas/contador-caracteres" className="text-emerald-600 dark:text-emerald-400 hover:underline">contador de caracteres</a> é
              indispensável para quem publica em redes sociais como Twitter (280 caracteres), Instagram
              (2.200 caracteres) e LinkedIn (3.000 caracteres), garantindo que seus textos respeitem
              os limites de cada plataforma.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Ferramentas para Design e Desenvolvimento Web
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              O{' '}
              <a href="/geradores/lorem-ipsum" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de texto</a> é
              uma ferramenta clássica para designers e desenvolvedores web que precisam de texto
              placeholder (Lorem Ipsum) para preencher layouts e protótipos. Gere parágrafos, frases ou palavras
              conforme sua necessidade, sem perder tempo criando conteúdo temporário manualmente.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Calculadora Financeira PJ vs CLT
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Para profissionais brasileiros que estão decidindo entre trabalhar como PJ (Pessoa Jurídica)
              ou CLT (Consolidação das Leis do Trabalho), nossa{' '}
              <a href="/ferramentas/pj-vs-clt" className="text-emerald-600 dark:text-emerald-400 hover:underline">calculadora PJ vs CLT</a> oferece
              uma comparação detalhada dos custos e benefícios de cada regime. A ferramenta considera
              impostos, benefícios trabalhistas, FGTS, férias e 13º salário para ajudar você a tomar
              uma decisão informada.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Privacidade e Segurança dos Seus Dados
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              A privacidade é um valor fundamental do GeradorFacil. Diferente de muitos serviços online,
              nossas ferramentas processam tudo localmente no seu navegador usando JavaScript. Isso
              significa que nenhum dado é enviado para servidores, nenhuma informação é armazenada e
              você não precisa criar uma conta ou fornecer dados pessoais. Seu navegador é o único
              processador — rápido, seguro e privado.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Perguntas Frequentes
            </h3>
            <div className="space-y-4 mt-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">O GeradorFacil é realmente gratuito?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Sim, todas as ferramentas são 100% gratuitas e sem limites de uso. O site é mantido
                  através de publicidade, o que nos permite oferecer as ferramentas sem cobrar nada dos usuários.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Preciso criar uma conta para usar as ferramentas?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Não. Nenhuma das nossas ferramentas exige cadastro, login ou qualquer informação pessoal.
                  Basta acessar a ferramenta e começar a usar imediatamente.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Meus dados estão seguros?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Absolutamente. Todas as ferramentas funcionam localmente no seu navegador. Nenhum dado
                  que você insere ou gera é enviado para nossos servidores. Consulte nossa{' '}
                  <a href="/privacidade" className="text-emerald-600 dark:text-emerald-400 hover:underline">Política de Privacidade</a> para
                  mais detalhes.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Posso usar as ferramentas no celular?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Sim. O GeradorFacil é totalmente responsivo e funciona em qualquer dispositivo com
                  navegador — computadores, tablets e smartphones. Também oferecemos modo escuro para
                  maior conforto visual.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Os CPFs e CNPJs gerados são de pessoas reais?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Não. Os números são gerados aleatoriamente usando os algoritmos de validação da Receita Federal.
                  Eles são matematicamente válidos, mas não correspondem a documentos cadastrados. Devem ser
                  usados exclusivamente para fins de teste e desenvolvimento de software.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
