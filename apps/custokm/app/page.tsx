import type { Metadata } from 'next';
import { FaqSection } from './components/FaqSection';
import { getFuelPrice, FUEL_PERIOD_LABEL } from './data/fuel';
import { blogPosts } from './data/blog-posts';
import { DiarioCta } from './components/DiarioCta';

const fmtBRL = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
const gasolinaBR = getFuelPrice('BR', 'gasolina');
const etanolBR = getFuelPrice('BR', 'etanol');

export const metadata: Metadata = {
  title: 'Calculadora Uber e 99: Calcular Corrida e Lucro Real | CustoKm',
  description:
    'Aplicativo para calcular corrida Uber e 99 grátis. Simulador de corrida com lucro real por corrida, custo por km e ganho por hora. Tire um print e descubra se vale a pena.',
  keywords: [
    'calcular corrida uber',
    'aplicativo para calcular corrida uber',
    'simulador de corrida uber',
    'calculadora uber e 99',
    'calculadora corrida uber',
    'calculadora motorista app',
    'custo por km uber',
    'vale a pena corrida uber',
    'lucro real uber',
    'simulador uber motorista',
    'quanto ganha motorista uber',
    'motorista de aplicativo',
    'aceitar corrida uber',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Calculadora Uber e 99 — Calcular Corrida e Lucro Real Grátis',
    description:
      'Simulador gratuito para calcular corrida Uber e 99. Descubra o lucro real por corrida, custo por km e ganho por hora.',
    url: 'https://custokm.com.br',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630, alt: 'CustoKm - Calculadora Motorista de App' }],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'CustoKm — Calculadora Uber e 99',
            url: 'https://custokm.com.br',
            description:
              'Aplicativo gratuito para calcular corrida Uber e 99. Simulador de lucro real, custo por km e ganho por hora para motoristas de aplicativo.',
            applicationCategory: 'FinanceApplication',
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

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium mb-6 animate-fade-in-up">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Gratuito para sempre
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight font-display animate-fade-in-up delay-100">
              Essa corrida{' '}
              <span className="text-green-400">vale a pena?</span>
            </h1>

            <p className="mt-5 text-lg text-gray-400 leading-relaxed animate-fade-in-up delay-200">
              Veja quanto custa a corrida no Uber e na 99 — ou, se você é motorista, se ela dá lucro.
            </p>

            {/* Dois caminhos: ~44% das buscas são de passageiros, ~20% de motoristas (Search Console) */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2 text-left animate-fade-in-up delay-300">
              <a
                href="/simulador-preco-corrida-uber-99"
                className="group rounded-2xl border border-gray-700 bg-gray-900/80 p-5 hover:border-green-500/60 transition-colors"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">Sou passageiro</p>
                <p className="mt-1 text-lg font-bold text-white">Quanto vai custar a corrida?</p>
                <p className="mt-1 text-sm text-gray-400">Simule o preço no Uber e na 99 pela distância e cidade.</p>
                <span className="mt-3 inline-block text-sm font-semibold text-green-400 group-hover:underline">Simular preço →</span>
              </a>
              <a
                href="/calculadoras/vale-a-pena-corrida"
                className="group rounded-2xl border border-green-500/40 bg-green-500/10 p-5 hover:border-green-500/70 transition-colors"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-green-500/80">Sou motorista</p>
                <p className="mt-1 text-lg font-bold text-white">Essa corrida vale a pena?</p>
                <p className="mt-1 text-sm text-gray-400">Lucro real, R$/km e mínimo para aceitar. Funciona com print.</p>
                <span className="mt-3 inline-block text-sm font-semibold text-green-400 group-hover:underline">Calcular corrida →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works — compact */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            {
              step: '1',
              title: 'Preencha os dados',
              desc: 'Informe valor, distância e tempo da corrida.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                </svg>
              ),
            },
            {
              step: '2',
              title: 'Veja o resultado',
              desc: 'Lucro, custo real e ganho por hora na tela.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                </svg>
              ),
            },
            {
              step: '3',
              title: 'Decida com segurança',
              desc: 'Aceite ou recuse sabendo exatamente o que ganha.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
            },
          ].map((item) => (
            <div key={item.step} className={`animate-fade-in-scale ${item.step === '1' ? 'delay-100' : item.step === '2' ? 'delay-200' : 'delay-300'}`}>
              <div className="w-10 h-10 mx-auto rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-3">
                {item.icon}
              </div>
              <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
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

      <FaqSection
        items={[
          { q: 'Quanto custa o combustível por km rodado hoje?', a: `Com a gasolina a ${fmtBRL(gasolinaBR)} por litro (média nacional da ANP em ${FUEL_PERIOD_LABEL}), um carro que faz 12 km/l gasta ${fmtBRL(gasolinaBR / 12)} de combustível por km. No etanol (${fmtBRL(etanolBR)}/litro) e com consumo de 8 km/l, o custo sobe para ${fmtBRL(etanolBR / 8)} por km. O CustoKm já preenche o preço médio do seu estado, e você pode editar com o valor do seu posto.` },
          { q: 'Existe aplicativo para calcular corrida Uber e 99?', a: 'Sim, o CustoKm é um aplicativo gratuito para calcular corrida Uber e 99 direto no navegador. Funciona como uma calculadora de lucro real, considerando todos os custos do veículo: combustível, manutenção, seguro, IPVA, depreciação e impostos. Não precisa instalar nada — funciona no celular pelo navegador.' },
          { q: 'Quanto sobra para o motorista de Uber no fim do mês?', a: 'Depende do faturamento e, principalmente, do custo por km do seu carro. Exemplo: rodando 200 km por dia, 25 dias por mês, com custo total de R$ 0,90/km, o carro consome R$ 4.500 por mês. Se o faturamento bruto for R$ 8.000, o lucro real é de R$ 3.500, bem abaixo do que o app mostra. A calculadora de custo por km do CustoKm faz essa conta com os números do seu veículo.' },
          { q: 'Qual o custo real por km rodado no Uber?', a: 'O custo real por km de um motorista de Uber inclui combustível, manutenção, seguro, IPVA, depreciação e impostos. Em média, um motorista gasta entre R$ 0,70 e R$ 1,20 por km rodado. Use o simulador do CustoKm para calcular o custo exato do seu veículo.' },
        ]}
      />

      {/* SEO Content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="prose prose-invert max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
          <h2>Calculadora Uber e 99: Como Calcular Corrida e Lucro Real</h2>
          <p>
            Procurando um aplicativo para calcular corrida Uber? O CustoKm é um simulador de corrida
            gratuito que mostra o lucro real de cada viagem. Diferente de outras calculadoras, o CustoKm
            considera todos os custos do veículo — não apenas o combustível — para que motoristas de
            Uber, 99 e iFood saibam exatamente quanto estão ganhando.
          </p>

          <h3>Como funciona o simulador de corrida Uber?</h3>
          <p>
            Para calcular corrida Uber com o CustoKm, basta tirar um print da tela do app quando
            a corrida aparecer. O simulador lê automaticamente o valor, a distância e o tempo da
            corrida, e calcula se vale a pena aceitar. Tudo é processado no seu celular — nenhum
            dado é enviado para servidores.
          </p>

          <h3>Quanto custa rodar 1 km como motorista de aplicativo?</h3>
          <p>
            O custo por km de um motorista de app vai muito além do combustível.
            A calculadora Uber e 99 do CustoKm considera:
          </p>
          <ul>
            <li><strong>Combustível:</strong> Gasolina, etanol ou GNV — varia de R$ 0,30 a R$ 0,60/km</li>
            <li><strong>Manutenção:</strong> Óleo, pneus, freios, revisões — em média R$ 0,10 a R$ 0,20/km</li>
            <li><strong>Depreciação:</strong> Seu carro perde valor a cada km — R$ 0,05 a R$ 0,15/km</li>
            <li><strong>Seguro e IPVA:</strong> Custos anuais diluídos por mês</li>
          </ul>
          <p>
            No total, um motorista de app gasta entre <strong>R$ 0,70 e R$ 1,20 por km</strong> rodado,
            dependendo do veículo. Se o app paga menos que isso, você está tendo prejuízo — e só
            uma calculadora completa mostra isso.
          </p>

          <h3>Vale a pena ser motorista de Uber em 2026?</h3>
          <p>
            Depende de como você gerencia seus custos. Motoristas que usam um simulador para calcular
            corrida e filtrar viagens lucrativas conseguem uma renda líquida de R$ 3.000 a R$ 6.000
            por mês. A chave é conhecer seu custo por km e recusar corridas que pagam abaixo dele.
          </p>

          <h3>Calculadora para Uber e 99 — Funciona com Print</h3>
          <p>
            O CustoKm funciona como um aplicativo para calcular corrida Uber e 99 direto no navegador.
            Tire um print da tela do app, envie a imagem, e os campos são preenchidos automaticamente.
            Em segundos você tem o veredicto: aceitar ou recusar. Grátis, sem cadastro e sem limites de uso.
          </p>
        </div>
      </section>

      {/* Diário */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <DiarioCta
          titulo="Novo: Diário do Motorista"
          texto="Anote quanto ganhou no dia e acompanhe a meta da semana — só faturamento ou lucro real. Grátis, como app no celular."
        />
      </section>

      {/* Guias — links internos para o blog */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl font-bold font-display text-white mb-2">Guias para motoristas de app</h2>
        <p className="text-sm text-gray-500 mb-6">Entenda cada custo do carro e decida melhor quais corridas aceitar.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(0, 6).map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-xl border border-gray-800 bg-gray-900/60 p-4 hover:border-green-500/50 transition-colors"
            >
              <h3 className="text-sm font-semibold text-gray-100">{post.title}</h3>
              <p className="mt-1 text-xs text-gray-500 line-clamp-2">{post.description}</p>
            </a>
          ))}
        </div>
        <a href="/blog" className="mt-4 inline-block text-sm text-green-400 hover:underline">Ver todos os guias →</a>
      </section>
    </>
  );
}
