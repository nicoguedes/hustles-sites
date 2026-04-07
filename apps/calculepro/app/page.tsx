import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CalculePro - Calculadoras Online Gratuitas',
  description:
    'Calculadoras online gratuitas: salário líquido, rescisão trabalhista, férias, horas extras, porcentagem e IMC. Resultados precisos e atualizados para 2025.',
  keywords: [
    'calculadora online grátis',
    'calculadoras trabalhistas',
    'calculadora salário líquido',
    'calculadora rescisão',
    'calculadora férias',
    'calculadora horas extras',
    'calculadora motorista app',
    'custo por km uber',
  ],
  openGraph: {
    type: 'website',
    title: 'CalculePro - Calculadoras Online Gratuitas',
    description:
      'Calculadoras online gratuitas para o dia a dia. Precisas e atualizadas.',
    url: 'https://calculepro.com.br',
    images: [{ url: 'https://calculepro.com.br/og-image.jpg', width: 1200, height: 630, alt: 'CalculePro - Calculadoras Online Gratuitas' }],
  },
};

const tools = [
  {
    title: 'Calculadora de Salário Líquido',
    description:
      'Calcule seu salário líquido com desconto de INSS e IRRF. Tabelas atualizadas para 2025.',
    href: '/calculadoras/salario-liquido',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
    badge: 'Popular',
  },
  {
    title: 'Calculadora de Rescisão',
    description:
      'Calcule todos os valores da rescisão trabalhista: saldo de salário, férias, 13º, FGTS e multa.',
    href: '/calculadoras/rescisao-trabalhista',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9.75m3 0h3m-3 0v3m0-3v-3m-6-1.5H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    badge: 'Popular',
  },
  {
    title: 'Calculadora de Férias',
    description:
      'Calcule o valor das férias com abono de 1/3, descontos de INSS e IRRF. Inclui abono pecuniário.',
    href: '/calculadoras/ferias',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    title: 'Calculadora de Horas Extras',
    description:
      'Calcule o valor de horas extras (50%, 100%) e adicional noturno. Com reflexos no DSR.',
    href: '/calculadoras/horas-extras',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Calculadora de Porcentagem',
    description:
      'Calcule porcentagem facilmente: quanto é X% de Y, aumento, desconto, diferença percentual e regra de três.',
    href: '/calculadoras/porcentagem',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.499 8.248h15m-15 7.501h15" />
        <circle cx="8.5" cy="8.25" r="2.5" stroke="currentColor" strokeWidth={1.5} fill="none" />
        <circle cx="15.5" cy="15.75" r="2.5" stroke="currentColor" strokeWidth={1.5} fill="none" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6L6 18" />
      </svg>
    ),
  },
  {
    title: 'Calculadora de IMC',
    description:
      'Calcule seu Índice de Massa Corporal (IMC) e descubra sua classificação segundo a OMS.',
    href: '/calculadoras/imc',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: 'Calculadora Motorista de App',
    description:
      'Descubra o custo real por km rodado, lucro líquido e valor mínimo por corrida. Para Uber, 99 e iFood.',
    href: '/calculadoras/custo-km-motorista',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0H21M3.375 14.25h3.204c.578 0 1.066-.41 1.176-.977l.516-2.678c.11-.567.598-.977 1.176-.977h5.278c.578 0 1.066.41 1.176.977l.516 2.678c.11.567.598.977 1.176.977H21" />
      </svg>
    ),
    badge: 'Novo',
  },
  {
    title: 'Vale a Pena essa Corrida?',
    description:
      'Descubra se vale a pena aceitar uma corrida. Calcule o lucro real considerando combustível, desgaste e tempo.',
    href: '/calculadoras/vale-a-pena-corrida',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    badge: 'Novo',
  },
  {
    title: 'Calculadora de Juros Compostos',
    description:
      'Simule investimentos com juros compostos e aportes mensais. Veja o montante final, juros acumulados e tabela mês a mês.',
    href: '/calculadoras/juros-compostos',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
    badge: 'Novo',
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
            '@type': 'WebApplication',
            name: 'CalculePro',
            url: 'https://calculepro.com.br',
            description:
              'Calculadoras online gratuitas: salário líquido, rescisão, férias, horas extras e mais.',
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
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoLTJ2LTZoMnptMC0zMHY2aC0yVjRoMnptLTMwIDI4aDZ2Mmgtc3YtMnptMjgtMGg2djJoLTZ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display animate-fade-in-up">
            Calculadoras Online{' '}
            <span className="text-indigo-200">Gratuitas</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto animate-fade-in-up delay-200">
            Resultados precisos e atualizados. Calculadoras trabalhistas, financeiras e do dia a dia, 100% grátis.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-up delay-300">
            <a
              href="/calculadoras/salario-liquido"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white text-indigo-700 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Calcular Salário Líquido
            </a>
            <a
              href="/calculadoras/rescisao-trabalhista"
              className="inline-flex items-center px-6 py-3 rounded-full bg-indigo-500/30 text-white font-semibold border border-white/20 hover:bg-indigo-500/50 transition-all"
            >
              Calcular Rescisão
            </a>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Nossas Calculadoras
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Escolha a calculadora que você precisa e use gratuitamente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <a
              key={tool.href}
              href={tool.href}
              className={`group relative flex flex-col p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:scale-[1.03] hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 animate-fade-in-scale delay-${(index + 1) * 100}`}
            >
              {tool.badge && (
                <span className="absolute top-4 right-4 px-2 py-0.5 text-xs font-medium bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full">
                  {tool.badge}
                </span>
              )}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10 text-indigo-600 dark:text-indigo-400 mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {tool.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 font-display">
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
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Preciso
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Tabelas de INSS e IRRF atualizadas. Cálculos baseados na legislação vigente.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Rápido
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Resultados instantâneos. Tudo processado no seu navegador, sem enviar dados.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                100% Grátis
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Todas as calculadoras são completamente gratuitas, sem limites de uso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Por que usar o CalculePro?
          </h2>

          <p className="text-gray-600 dark:text-gray-400">
            Entender quanto você realmente recebe, quanto vale sua rescisão ou como funcionam os descontos
            no seu contracheque não deveria ser complicado. O CalculePro foi criado para democratizar o
            acesso à informação financeira e trabalhista, oferecendo ferramentas simples e precisas para
            todos os trabalhadores brasileiros. Nossas calculadoras utilizam as tabelas oficiais de INSS e
            IRRF atualizadas e são baseadas na CLT (Consolidação das Leis do Trabalho).
          </p>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8">
            Calculadoras trabalhistas baseadas na CLT
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            A legislação trabalhista brasileira garante diversos direitos aos trabalhadores com carteira
            assinada, mas os cálculos envolvidos podem ser complexos. O INSS utiliza tabela progressiva com
            alíquotas de 7,5% a 14%, o IRRF tem cinco faixas de tributação, e a rescisão trabalhista envolve
            múltiplas variáveis como saldo de salário, 13º proporcional, férias + 1/3, aviso prévio e FGTS.
            O CalculePro automatiza todos esses cálculos para que você tenha resultados confiáveis em segundos.
          </p>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8">
            Para quem é o CalculePro?
          </h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>
              <strong>Trabalhadores CLT</strong> que querem entender seus contracheques, simular rescisões
              ou calcular o valor das férias antes de planejar uma viagem.
            </li>
            <li>
              <strong>Motoristas de aplicativo</strong> (Uber, 99, iFood) que precisam calcular o custo
              real por km rodado e o lucro líquido por corrida para tomar decisões mais inteligentes.
            </li>
            <li>
              <strong>Profissionais de RH e contabilidade</strong> que precisam de uma ferramenta rápida
              para conferir cálculos trabalhistas ou explicar descontos aos colaboradores.
            </li>
            <li>
              <strong>Estudantes e concurseiros</strong> que estão aprendendo sobre legislação trabalhista,
              cálculos financeiros ou preparando-se para provas que exigem esse conhecimento.
            </li>
            <li>
              <strong>Qualquer pessoa</strong> que precise calcular porcentagem para descontos, reajustes,
              comparações de preço ou planejamento financeiro pessoal.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8">
            Privacidade e segurança
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Todas as calculadoras do CalculePro funcionam 100% no seu navegador. Nenhum dado salarial,
            financeiro ou pessoal é enviado para nossos servidores. Não exigimos cadastro, login ou
            qualquer informação pessoal. Seus dados são seus e permanecem exclusivamente no seu dispositivo.
          </p>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8">
            Aviso importante
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            As calculadoras do CalculePro fornecem estimativas com base nas tabelas e regras vigentes.
            Os resultados podem não contemplar todas as particularidades do seu caso, como convenções
            coletivas, acordos sindicais ou situações específicas. Para decisões financeiras ou
            trabalhistas importantes, recomendamos sempre consultar um contador ou advogado trabalhista.
          </p>
        </div>
      </section>
    </>
  );
}
