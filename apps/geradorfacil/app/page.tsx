import type { Metadata } from 'next';
import { categories } from './tools-config';

export const metadata: Metadata = {
  title: 'GeradorFacil - Ferramentas Online Gratuitas',
  description:
    'Ferramentas online gratuitas: gerador de CPF, CNPJ, RG, CNH, senhas, QR Code, validadores, ferramentas de texto e muito mais. Rápido, fácil e seguro.',
  keywords: [
    'gerador online grátis',
    'ferramentas online',
    'gerador de cpf',
    'gerador de cnpj',
    'gerador de rg',
    'gerador de cnh',
    'gerador de senha',
    'validador de cpf',
    'contador de caracteres',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com',
  },
  openGraph: {
    locale: 'pt_BR',
    siteName: 'GeradorFacil',
    type: 'website',
    title: 'GeradorFacil - Ferramentas Online Gratuitas',
    description:
      'Ferramentas online gratuitas para o dia a dia. Rápido, fácil e seguro.',
    url: 'https://geradorfacil.com',
    images: [{ url: 'https://geradorfacil.com/og-image.jpg', width: 1200, height: 630, alt: 'GeradorFacil - Ferramentas Online Gratuitas' }],
  },
};

const categoryIcons: Record<string, React.ReactNode> = {
  documentos: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
    </svg>
  ),
  validadores: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  geradores: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
  texto: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </svg>
  ),
  calculadoras: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm2.498-6h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007v-.008zm2.504-6h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm2.498-6h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
    </svg>
  ),
};

const totalTools = categories.reduce((sum, cat) => sum + cat.tools.length, 0);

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
              'Ferramentas online gratuitas: geradores de documentos, validadores, senhas, QR Code e muito mais.',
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'GeradorFacil',
            url: 'https://geradorfacil.com',
            inLanguage: 'pt-BR',
          }),
        }}
      />
      {/* FAQPage espelha a seção "Perguntas Frequentes" visível no fim da página */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              ['O GeradorFacil é gratuito?', `Sim, todas as ${totalTools}+ ferramentas são 100% gratuitas e sem limites de uso.`],
              ['Os documentos gerados são reais?', 'Não. Todos os números são fictícios, gerados por algoritmos de validação. Destinam-se exclusivamente a testes de software.'],
              ['Meus dados estão seguros?', 'Sim. Tudo funciona no seu navegador. Nenhum dado é enviado para servidores.'],
              ['Funciona no celular?', 'Sim. O site é responsivo e funciona em qualquer dispositivo com navegador.'],
            ].map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }),
        }}
      />

      {/* Hero - compact */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-green-700 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoLTJ2LTZoMnptMC0zMHY2aC0yVjRoMnptLTMwIDI4aDZ2Mmgtc3YtMnptMjgtMGg2djJoLTZ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display">
            {totalTools}+ Ferramentas Online{' '}
            <span className="text-emerald-200">Gratuitas</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto">
            Geradores de documentos, validadores, ferramentas de texto e muito mais.
            Rápido, seguro e 100% no seu navegador.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="/geradores/cpf"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-white text-emerald-700 font-semibold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Gerar CPF
            </a>
            <a
              href="/geradores/senha"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-emerald-500/30 text-white font-semibold text-sm border border-white/20 hover:bg-emerald-500/50 transition-all"
            >
              Gerar Senha
            </a>
            <a
              href="/validadores/cpf"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-emerald-500/30 text-white font-semibold text-sm border border-white/20 hover:bg-emerald-500/50 transition-all"
            >
              Validar CPF
            </a>
          </div>
        </div>
      </section>

      {/* Tool Categories */}
      {categories.map((cat) => (
        <section
          key={cat.id}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 first:pt-14"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400">
              {categoryIcons[cat.id]}
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {cat.title}
            </h2>
            <span className="text-xs font-medium text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
              {cat.tools.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {cat.tools.map((tool) => (
              <a
                key={tool.id}
                href={tool.href}
                className="group relative flex items-start gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-200"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                      {tool.title}
                    </h3>
                    {tool.badge && (
                      <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-medium bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded">
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                    {tool.description}
                  </p>
                </div>
                <svg className="w-4 h-4 shrink-0 mt-1 text-gray-300 dark:text-gray-600 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </section>
      ))}

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-200 dark:border-gray-800" />
      </div>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Rápido</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Resultados instantâneos. Tudo processado no seu navegador, sem espera.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Seguro</h3>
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">100% Grátis</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Todas as ferramentas são gratuitas e sem limites de uso.
            </p>
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Ferramentas Online Gratuitas para Desenvolvedores e Profissionais
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              O GeradorFacil reúne mais de {totalTools} ferramentas online gratuitas para o dia a dia de quem trabalha com
              tecnologia, desenvolvimento de software, design e marketing digital. Todas as nossas
              ferramentas funcionam diretamente no navegador e não exigem cadastro ou instalação.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Geradores de Documentos Brasileiros
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Desenvolvedores frequentemente precisam de dados fictícios para testar sistemas. Nossos
              geradores criam números matematicamente válidos de{' '}
              <a href="/geradores/cpf" className="text-emerald-600 dark:text-emerald-400 hover:underline">CPF</a>,{' '}
              <a href="/geradores/cnpj" className="text-emerald-600 dark:text-emerald-400 hover:underline">CNPJ</a>,{' '}
              <a href="/geradores/rg" className="text-emerald-600 dark:text-emerald-400 hover:underline">RG</a>,{' '}
              <a href="/geradores/cnh" className="text-emerald-600 dark:text-emerald-400 hover:underline">CNH</a>,{' '}
              <a href="/geradores/pis-pasep" className="text-emerald-600 dark:text-emerald-400 hover:underline">PIS/PASEP</a>,{' '}
              <a href="/geradores/titulo-eleitor" className="text-emerald-600 dark:text-emerald-400 hover:underline">Título de Eleitor</a>,{' '}
              <a href="/geradores/cartao-credito" className="text-emerald-600 dark:text-emerald-400 hover:underline">Cartão de Crédito</a> e muito mais
              — perfeitos para testar validações de formulários em ambientes de desenvolvimento.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Validadores de Documentos
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Além de gerar, você também pode{' '}
              <a href="/validadores/cpf" className="text-emerald-600 dark:text-emerald-400 hover:underline">validar CPF</a> e{' '}
              <a href="/validadores/cnpj" className="text-emerald-600 dark:text-emerald-400 hover:underline">validar CNPJ</a>{' '}
              para verificar se os dígitos verificadores estão corretos. Útil para debug e verificação rápida.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Segurança e Ferramentas para Desenvolvedores
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Nosso{' '}
              <a href="/geradores/senha" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de senhas</a> cria
              senhas fortes de até 128 caracteres. O{' '}
              <a href="/geradores/uuid" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de UUID</a> produz
              identificadores únicos v4, e o{' '}
              <a href="/geradores/qr-code" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de QR Code</a> cria
              códigos personalizados com cores customizáveis.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Ferramentas de Texto
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              O{' '}
              <a href="/ferramentas/contador-caracteres" className="text-emerald-600 dark:text-emerald-400 hover:underline">contador de caracteres</a> mostra
              estatísticas e limites de redes sociais em tempo real. Também oferecemos conversores de{' '}
              <a href="/ferramentas/maiusculas-minusculas" className="text-emerald-600 dark:text-emerald-400 hover:underline">maiúsculas e minúsculas</a>,{' '}
              <a href="/ferramentas/remover-acentos" className="text-emerald-600 dark:text-emerald-400 hover:underline">remoção de acentos</a>,{' '}
              <a href="/ferramentas/inverter-texto" className="text-emerald-600 dark:text-emerald-400 hover:underline">inversão de texto</a>,{' '}
              <a href="/ferramentas/numero-extenso" className="text-emerald-600 dark:text-emerald-400 hover:underline">números por extenso</a> e{' '}
              <a href="/ferramentas/ordem-alfabetica" className="text-emerald-600 dark:text-emerald-400 hover:underline">ordenação alfabética</a>.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Privacidade e Segurança
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Todas as ferramentas processam dados localmente no seu navegador usando JavaScript.
              Nenhum dado é enviado para servidores e você não precisa criar conta. Consulte nossa{' '}
              <a href="/privacidade" className="text-emerald-600 dark:text-emerald-400 hover:underline">Política de Privacidade</a>.
            </p>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
              Perguntas Frequentes
            </h3>
            <div className="space-y-4 mt-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">O GeradorFacil é gratuito?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Sim, todas as {totalTools}+ ferramentas são 100% gratuitas e sem limites de uso.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Os documentos gerados são reais?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Não. Todos os números são fictícios, gerados por algoritmos de validação. Destinam-se
                  exclusivamente a testes de software.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Meus dados estão seguros?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Sim. Tudo funciona no seu navegador. Nenhum dado é enviado para servidores.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Funciona no celular?</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Sim. O site é responsivo e funciona em qualquer dispositivo com navegador.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
