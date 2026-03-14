import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CustoKm — Calculadora para Motorista de App | Vale a Pena a Corrida?',
  description:
    'Descubra se a corrida vale a pena antes de aceitar. Tire um print da tela do Uber ou 99 e saiba na hora se dá lucro ou prejuízo. 100% grátis.',
  keywords: [
    'vale a pena a corrida',
    'vale a corrida',
    'corrida vale a pena',
    'calculadora motorista app',
    'custo por km uber',
    'aceitar corrida uber',
    'vale a pena ser uber',
    'motorista de aplicativo',
  ],
  openGraph: {
    title: 'CustoKm — Vale a Pena essa Corrida?',
    description:
      'Tire um print da corrida e descubra se vale a pena aceitar. Calculadora gratuita para motoristas de Uber, 99 e iFood.',
    url: 'https://custokm.com.br',
  },
};

const tools = [
  {
    title: 'Vale a Pena essa Corrida?',
    description:
      'Tire um print da tela do app e descubra na hora se a corrida dá lucro ou prejuízo. Preenche os dados automaticamente.',
    href: '/calculadoras/vale-a-pena-corrida',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    badge: 'Principal',
    accent: true,
  },
  {
    title: 'Custo Real por Km',
    description:
      'Calcule o custo completo por km rodado: combustível, manutenção, seguro, IPVA, depreciação e impostos.',
    href: '/calculadoras/custo-km',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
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
            name: 'CustoKm',
            url: 'https://custokm.com.br',
            description:
              'Calculadora gratuita para motoristas de app. Descubra se a corrida vale a pena antes de aceitar.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/50 via-gray-950 to-gray-950" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(34,197,94,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium mb-6 animate-fade-in-up">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Gratuito para sempre
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight font-display animate-fade-in-up delay-100">
              Essa corrida{' '}
              <span className="text-green-400">vale a pena?</span>
            </h1>

            <p className="mt-5 text-lg text-gray-400 leading-relaxed animate-fade-in-up delay-200">
              Tire um print da tela do Uber ou 99 e descubra na hora se a corrida
              dá lucro ou prejuízo. Considera combustível, desgaste do carro e seu tempo.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up delay-300">
              <a
                href="/calculadoras/vale-a-pena-corrida"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 text-gray-950 font-bold text-sm hover:bg-green-400 transition-colors shadow-lg shadow-green-500/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
                Analisar Corrida com Print
              </a>
              <a
                href="/calculadoras/custo-km"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-gray-800 text-gray-300 font-medium text-sm border border-gray-700 hover:border-green-500/50 hover:text-green-400 transition-colors"
              >
                Calcular Custo por Km
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">
          Como funciona
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              step: '1',
              title: 'Tire um print',
              desc: 'Quando a corrida aparecer no app, faça um screenshot da tela.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3" />
                </svg>
              ),
            },
            {
              step: '2',
              title: 'Envie a imagem',
              desc: 'Cole ou envie o print aqui. Lemos o valor, distância e tempo automaticamente.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
              ),
            },
            {
              step: '3',
              title: 'Veja o veredicto',
              desc: 'Na hora você sabe: aceita ou recusa. Com lucro, custo e ganho por hora.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
            },
          ].map((item) => (
            <div key={item.step} className={`relative bg-gray-900 rounded-2xl border border-gray-800 p-6 animate-fade-in-scale ${item.step === '1' ? 'delay-100' : item.step === '2' ? 'delay-200' : 'delay-300'}`}>
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-4">
                {item.icon}
              </div>
              <div className="absolute top-5 right-5 text-xs font-bold text-gray-700">{item.step}/3</div>
              <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-3">
          Ferramentas
        </h2>
        <p className="text-center text-gray-500 mb-10">
          Tudo que o motorista de app precisa para ganhar mais e gastar menos.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tools.map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              className={`group relative flex flex-col p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-green-500/10 hover:border-green-500/30 animate-fade-in-scale ${
                tools.indexOf(tool) === 0 ? 'delay-100' : 'delay-200'
              } ${
                tool.accent
                  ? 'bg-green-500/5 border-green-500/30 hover:border-green-400'
                  : 'bg-gray-900 border-gray-800'
              }`}
            >
              {tool.badge && (
                <span className="absolute top-4 right-4 px-2 py-0.5 text-xs font-medium bg-green-500/10 text-green-400 rounded-full border border-green-500/20">
                  {tool.badge}
                </span>
              )}
              <div className={`w-12 h-12 flex items-center justify-center rounded-xl mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${
                tool.accent
                  ? 'bg-green-500/10 text-green-400'
                  : 'bg-gray-800 text-gray-400'
              }`}>
                {tool.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-1 font-display">{tool.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{tool.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Trust/Privacy */}
      <section className="border-t border-gray-800 bg-gray-900/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-white">100% Privado</h3>
              <p className="mt-1 text-xs text-gray-500">
                Seus prints e dados nunca saem do celular. Tudo roda no navegador.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-white">Resultado Instantâneo</h3>
              <p className="mt-1 text-xs text-gray-500">
                Veredicto na hora. Feito pra usar entre uma corrida e outra.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-white">Grátis pra Sempre</h3>
              <p className="mt-1 text-xs text-gray-500">
                Sem cadastro, sem assinatura. Use à vontade, sem limites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Qual o custo real de ser motorista de app?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O custo real de ser motorista de app inclui combustível, manutenção, seguro, IPVA, depreciação e impostos. Em média, um motorista gasta entre R$ 0,70 e R$ 1,20 por km rodado. Sem considerar todos esses custos, é impossível saber se você está tendo lucro ou prejuízo.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como saber se uma corrida vale a pena no Uber ou 99?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Para saber se uma corrida vale a pena, compare o valor pago pelo app com o custo total de rodar aquela distância (combustível + desgaste + tempo). O CustoKm faz esse cálculo automaticamente — basta enviar um print da tela do app.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quanto um motorista de Uber ganha por mês em 2026?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O ganho líquido de um motorista de Uber varia de R$ 3.000 a R$ 6.000 por mês, dependendo da cidade, horários e quantidade de horas trabalhadas. O fator mais importante é conhecer seu custo por km e recusar corridas que não compensam.',
                },
              },
              {
                '@type': 'Question',
                name: 'O CustoKm é gratuito?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim, o CustoKm é 100% gratuito, sem cadastro e sem limites de uso. Todos os cálculos são feitos no seu próprio celular — nenhum dado pessoal ou print é enviado para servidores.',
                },
              },
            ],
          }),
        }}
      />

      {/* SEO Content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="prose prose-invert max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
          <h2>Calculadora para Motorista de App — Vale a Pena a Corrida?</h2>
          <p>
            Se você é motorista de Uber, 99, iFood ou qualquer outro aplicativo de corrida,
            sabe que nem toda corrida vale a pena aceitar. O CustoKm é a ferramenta gratuita que
            te ajuda a decidir na hora: aceita ou recusa.
          </p>

          <h3>Como saber se vale a corrida?</h3>
          <p>
            Para saber se uma corrida vale a pena, você precisa comparar três coisas:
            o valor que o app está pagando, o custo real de rodar aqueles quilômetros,
            e quanto do seu tempo a corrida vai consumir. O CustoKm faz esse cálculo pra você
            em segundos.
          </p>

          <h3>Quanto custa rodar 1 km como motorista de app?</h3>
          <p>
            O custo por km de um motorista de app inclui muito mais que só gasolina.
            Você precisa considerar:
          </p>
          <ul>
            <li><strong>Combustível:</strong> Gasolina, etanol ou GNV — varia de R$ 0,30 a R$ 0,60/km</li>
            <li><strong>Manutenção:</strong> Óleo, pneus, freios, revisões — em média R$ 0,10 a R$ 0,20/km</li>
            <li><strong>Depreciação:</strong> Seu carro perde valor a cada km — R$ 0,05 a R$ 0,15/km</li>
            <li><strong>Seguro e IPVA:</strong> Custos anuais diluídos por mês</li>
          </ul>
          <p>
            No total, um motorista de app gasta entre <strong>R$ 0,70 e R$ 1,20 por km</strong> rodado,
            dependendo do veículo. Se o app paga menos que isso por km, você está tendo prejuízo.
          </p>

          <h3>Vale a pena ser motorista de Uber em 2026?</h3>
          <p>
            Depende. Motoristas que conhecem seus números e filtram corridas conseguem uma renda
            líquida de R$ 3.000 a R$ 6.000 por mês. A chave é saber seu custo por km e nunca
            aceitar corridas que pagam abaixo dele. Use o CustoKm para controlar seus ganhos reais.
          </p>

          <h3>Funciona com print do Uber e da 99?</h3>
          <p>
            Sim! O CustoKm lê automaticamente o valor, distância e tempo da corrida a partir
            de um print da tela do Uber, 99 ou qualquer app. Basta enviar a imagem e os campos
            são preenchidos sozinhos. Tudo processado no seu celular — nenhum dado é enviado para servidores.
          </p>
        </div>
      </section>
    </>
  );
}
