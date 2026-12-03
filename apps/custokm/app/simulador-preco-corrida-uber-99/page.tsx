import type { Metadata } from 'next';
import { FaqSection } from '../components/FaqSection';
import {
  CATEGORIAS,
  CIDADES,
  TARIFAS_ATUALIZADAS_EM,
  TARIFAS_PERIODO_AMOSTRA,
  estimarCorrida,
  tempoParaDistancia,
  type Estimativa,
} from '../data/tarifas-corrida';
import { SimuladorPreco } from './SimuladorPreco';

const PATH = '/simulador-preco-corrida-uber-99';
const PAGE_URL = `https://custokm.com.br${PATH}`;

const brl0 = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v);
const brl2 = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
const faixa = (e: Estimativa | null) => (e ? `${brl0(Math.floor(e.baixo))} e ${brl0(Math.ceil(e.alto))}` : '—');

// Exemplos do texto calculados com os mesmos dados do simulador (média nacional)
const eco = CATEGORIAS[0];
const conforto = CATEGORIAS[1];
const black = CATEGORIAS[2];
const media = CIDADES.find((c) => c.id === 'outra')!;
const sp = CIDADES.find((c) => c.id === 'sao-paulo')!;
const ex = (cat: typeof eco, app: 'uber' | '99', km: number, min: number, fator = media.fator, din = 1) => {
  const t = app === 'uber' ? cat.uber : cat.noventaENove;
  return t ? estimarCorrida(t, app, km, min, fator, din) : null;
};
const t100 = tempoParaDistancia(100, 2);
const uberX10 = ex(eco, 'uber', 10, 20);
const pop10 = ex(eco, '99', 10, 20);
const uberX10sp = ex(eco, 'uber', 10, 20, sp.fator);
const uberX10din = ex(eco, 'uber', 10, 20, media.fator, 1.5);
const comfort10 = ex(conforto, 'uber', 10, 20);
const black10 = ex(black, 'uber', 10, 20);
const uberX100 = ex(eco, 'uber', 100, t100);
const pop100 = ex(eco, '99', 100, t100);
const uberX3 = ex(eco, 'uber', 3, 8);
const pop3 = ex(eco, '99', 3, 8);
const totalRecibos = media.amostras;

export const metadata: Metadata = {
  title: 'Simulador de Preço Uber e 99: Quanto Custa a Corrida? (2026)',
  description: `Simule o preço da corrida de Uber e 99 antes de chamar: informe km e minutos e veja a faixa estimada lado a lado, por cidade e categoria. Ex.: 10 km de UberX sai entre ${faixa(uberX10)}.`,
  keywords: [
    'simulador 99',
    'simulador uber',
    'estimativa de preço 99',
    'simular corrida 99',
    'uber simular corrida',
    '99 simulador de preço',
    'quanto custa uma corrida de uber',
    'quanto custa uma corrida de uber de 10 km',
    'quanto custa 100 km de uber',
    'tabela de preço uber por km',
    'preço uber por km',
    'calcular preço corrida uber',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: 'Simulador de preço de corrida Uber e 99 (2026)',
    description: 'Quanto vai custar sua corrida? Veja a estimativa de Uber e 99 lado a lado e a tabela de preço por km da sua cidade.',
    url: PAGE_URL,
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630 }],
  },
};

const faq = [
  {
    q: 'Como simular o preço de uma corrida da 99 ou do Uber?',
    a: `Digite a origem e o destino (ou use sua localização): o simulador calcula a rota, a distância e o tempo com trânsito e identifica a cidade. Se preferir, informe a distância e o tempo manualmente. Depois escolha a categoria. O simulador do CustoKm mostra a faixa de preço estimada do Uber e da 99 lado a lado. Para o valor exato, abra o app, digite o destino e veja o preço antes de confirmar: tanto o Uber quanto a 99 mostram o valor antes de você pedir o carro.`,
  },
  {
    q: 'Quanto custa uma corrida de Uber de 10 km?',
    a: `Na média das cidades brasileiras, uma corrida de 10 km e cerca de 20 minutos no UberX custa entre ${faixa(uberX10)}, e no 99Pop entre ${faixa(pop10)}, sem preço dinâmico. Em São Paulo o UberX tende a sair mais caro, entre ${faixa(uberX10sp)}. No Comfort, a mesma corrida fica entre ${faixa(comfort10)}, e no Black entre ${faixa(black10)}.`,
  },
  {
    q: 'Quanto custa 100 km de Uber?',
    a: `Uma viagem de 100 km no UberX custa, em média, entre ${faixa(uberX100)}, e no 99Pop entre ${faixa(pop100)}, considerando cerca de ${Math.round(t100 / 60 * 10) / 10} horas de viagem e sem dinâmico. Pedágios são cobrados à parte, e muitos motoristas recusam viagens longas para fora da cidade porque voltam sem passageiro.`,
  },
  {
    q: 'Existe uma tabela oficial de preço do Uber por km?',
    a: `Não. No Brasil, nem o Uber nem a 99 divulgam uma tabela pública com tarifa base, preço por km e preço por minuto, e os valores mudam por cidade, categoria e horário. A tabela do CustoKm é uma estimativa calculada a partir de ${totalRecibos} recibos reais de corridas de ${TARIFAS_PERIODO_AMOSTRA}, publicados nos dados abertos da Câmara dos Deputados. Use como referência, não como preço garantido.`,
  },
  {
    q: 'O que é mais barato: Uber ou 99?',
    a: `Depende do trajeto e do momento. Nos recibos que analisamos, o 99Pop costuma sair um pouco mais barato que o UberX em corridas médias e longas, porque a 99 cobra pouco pelo tempo parado no trânsito. Em corridas curtas e rápidas, os dois ficam próximos. Como o preço dinâmico muda a cada poucos minutos, o mais garantido é comparar os dois apps na hora de pedir.`,
  },
  {
    q: 'Por que o preço no app ficou diferente da simulação?',
    a: 'O valor do app considera a demanda daquele momento (preço dinâmico), a rota exata, o trânsito previsto, pedágios, taxa de aeroporto e eventuais promoções ou cupons. A simulação mostra uma faixa típica para ajudar no planejamento. Se o app estiver muito acima da faixa, provavelmente o dinâmico está alto: esperar 10 a 15 minutos ou andar até uma rua próxima costuma baixar o preço.',
  },
];

export default function SimuladorPrecoCorridaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Simulador de preço de corrida Uber e 99',
            url: PAGE_URL,
            description:
              'Simulador gratuito para passageiros: estime quanto custa uma corrida de Uber ou 99 por distância, tempo, cidade e categoria.',
            applicationCategory: 'TravelApplication',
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
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://custokm.com.br' },
              { '@type': 'ListItem', position: 2, name: 'Simulador de preço Uber e 99', item: PAGE_URL },
            ],
          }),
        }}
      />

      <div className="max-w-3xl lg:max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <nav className="text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <a href="/" className="hover:text-green-400">Início</a> <span aria-hidden="true">›</span> Simulador de preço Uber e 99
        </nav>

        <div className="mb-6 max-w-3xl">
          <p className="mb-2 inline-block rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
            Para passageiros
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-white">
            Simulador de preço de corrida Uber e 99
          </h1>
          <p className="mt-2 text-gray-400">
            Quanto vai custar sua corrida? Digite a origem e o destino e veja a estimativa do Uber e da 99 lado a lado.
          </p>
          <a
            href="/calculadoras/vale-a-pena-corrida"
            className="mt-2 inline-block text-sm text-gray-500 hover:text-green-400"
          >
            É motorista? Calcule seu lucro por corrida →
          </a>
        </div>

        <SimuladorPreco />

        <div className="prose prose-invert max-w-none lg:max-w-3xl mt-12 prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200 prose-a:text-green-400">
          <h2>Como o Uber e a 99 calculam o preço da corrida</h2>
          <p>
            O preço que aparece no app antes de você confirmar a viagem é calculado na hora, mas segue uma lógica
            simples. Ele junta uma parte fixa, um valor por quilômetro e um valor por minuto, e multiplica tudo pelo
            fator de demanda daquele momento:
          </p>
          <p>
            <strong>Preço = (tarifa base + km × preço por km + minutos × preço por minuto) × dinâmico</strong>
          </p>
          <p>
            Se o resultado ficar abaixo da <strong>tarifa mínima</strong> da categoria, vale a mínima. No Uber, o recibo
            ainda separa a &quot;taxa de intermediação&quot; e um &quot;custo fixo&quot; por viagem, que entram no total
            pago. Corridas que começam ou terminam em aeroporto podem ter uma sobretaxa de alguns reais.
          </p>
          <p>
            Como nenhum dos dois apps publica esses valores no Brasil, o CustoKm estimou cada componente a partir de{' '}
            {totalRecibos} recibos reais de {TARIFAS_PERIODO_AMOSTRA}, anexados por deputados federais nas prestações de
            contas públicas da Câmara. Na média nacional, o UberX ficou em torno de{' '}
            {brl2(eco.uber.base)} fixos, {brl2(eco.uber.porKm)} por km e {brl2(eco.uber.porMin)} por minuto. Já o 99Pop
            cobra mais pela distância ({brl2(eco.noventaENove!.porKm)} por km) e quase nada pelo tempo, o que faz
            diferença em trânsito pesado. São valores aproximados, não a tabela oficial das empresas.
          </p>

          <h2>Quanto custa uma corrida de Uber e 99 na prática</h2>
          <p>
            Para ter uma ideia rápida: uma corrida curta de 3 km (cerca de 8 minutos) sai entre {faixa(uberX3)} no UberX
            e entre {faixa(pop3)} no 99Pop. Uma corrida de 10 km e 20 minutos fica entre {faixa(uberX10)} no UberX e
            entre {faixa(pop10)} no 99Pop. Viagens longas ficam mais baratas por km: 100 km de UberX custam entre{' '}
            {faixa(uberX100)}, sem contar pedágio.
          </p>
          <p>
            A cidade também pesa. Pelos recibos analisados, São Paulo e Rio de Janeiro ficam acima da média nacional,
            enquanto Brasília e Belo Horizonte ficam na média ou um pouco abaixo. A tabela do simulador acima já aplica
            esse ajuste quando você escolhe a cidade.
          </p>

          <h2>Por que o preço muda tanto de um momento para outro</h2>
          <p>
            O principal motivo é o <strong>preço dinâmico</strong>. Quando há mais gente pedindo carro do que motoristas
            disponíveis numa região, o app aumenta o preço para atrair motoristas e reduzir a fila. A 99 diz que
            recalcula a oferta e a demanda a cada dois minutos, e o Uber funciona de forma parecida. Com dinâmico de
            1,5x, aquela corrida de 10 km de UberX passa para algo entre {faixa(uberX10din)}.
          </p>
          <ul>
            <li>
              <strong>Horário de pico:</strong> das 7h às 9h e das 17h às 20h em dias úteis, quando todo mundo vai ou
              volta do trabalho.
            </li>
            <li>
              <strong>Chuva:</strong> a demanda sobe de repente e muitos motoristas param de rodar, então o dinâmico
              dispara.
            </li>
            <li>
              <strong>Eventos:</strong> saída de show, jogo de futebol ou festa concentra milhares de pedidos no mesmo
              lugar e horário.
            </li>
            <li>
              <strong>Madrugada e feriados:</strong> há menos motoristas na rua, principalmente nas sextas e sábados à
              noite e em datas como Réveillon e Carnaval.
            </li>
            <li>
              <strong>Trânsito e rota:</strong> se o app prevê congestionamento, o tempo estimado aumenta e o preço
              acompanha. Mudar o destino no meio da viagem também recalcula o valor.
            </li>
          </ul>

          <h2>Uber ou 99: diferenças para o passageiro</h2>
          <p>
            As categorias são equivalentes: <strong>UberX e 99Pop</strong> são as opções econômicas, com carros
            comuns; <strong>Uber Comfort e 99Plus</strong> oferecem carros mais novos e espaçosos, com motoristas
            mais bem avaliados; e <strong>Uber Black e 99Premier</strong> são as categorias executivas, com sedãs e
            SUVs de padrão superior. A 99Premier ainda existe em poucas cidades, por isso o simulador não mostra
            estimativa para ela.
          </p>
          <p>
            Na prática, as principais diferenças estão no preço em cada horário, no tempo de espera e nas promoções.
            O Uber tem o programa de assinatura Uber One, que devolve créditos em parte das viagens, e, em várias
            cidades, uma opção de prioridade (você paga um pouco mais para ser buscado antes) e outra em que você aceita
            esperar mais em troca de um preço menor. A 99 tem o Pop Expresso, que custa de 10% a 30% a mais que o Pop
            para encontrar um motorista mais rápido, e o 99 Negocia, em que você sugere um valor e os motoristas
            aceitam ou fazem contraproposta.
          </p>

          <h2>Dicas para pagar menos na corrida</h2>
          <ul>
            <li>
              <strong>Compare os dois apps sempre.</strong> Leva 30 segundos e, com dinâmico, a diferença entre Uber e 99
              para o mesmo trajeto pode passar de 30%.
            </li>
            <li>
              <strong>Espere o dinâmico baixar.</strong> Picos de demanda costumam durar pouco. Esperar 10 a 15 minutos
              depois de um show ou de uma chuva forte pode economizar bastante.
            </li>
            <li>
              <strong>Ande até uma rua próxima.</strong> O dinâmico é calculado por região. Sair da porta do estádio ou do
              aeroporto e caminhar alguns quarteirões pode mudar o preço.
            </li>
            <li>
              <strong>Use as opções de espera.</strong> A opção de esperar mais por um preço menor no Uber e o 99 Negocia
              ajudam quando você não tem pressa.
            </li>
            <li>
              <strong>Fique atento a cupons e assinaturas.</strong> Para quem anda de app toda semana, Uber One e as
              promoções da 99 podem compensar.
            </li>
            <li>
              <strong>Planeje viagens longas.</strong> Para ir ao aeroporto ou a outra cidade, simule antes: às vezes
              ônibus executivo, metrô ou transfer até um ponto central saem bem mais em conta.
            </li>
          </ul>

          <h2>Você é motorista?</h2>
          <p>
            Esta página é para quem vai pedir uma corrida. Se você dirige para Uber ou 99, a conta é outra: o que importa
            é quanto sobra depois de combustível, manutenção e desgaste do carro. Use a calculadora{' '}
            <a href="/calculadoras/vale-a-pena-corrida">Vale a pena essa corrida?</a> para ver o lucro real de cada
            corrida antes de aceitar (dá até para mandar o print da tela), e o <a href="/diario">diário do motorista</a>{' '}
            para anotar o faturamento e os km rodados de cada dia e saber quanto você ganha de verdade por hora.
          </p>

          <p className="text-xs text-gray-500">
            <strong>Sobre os dados:</strong> estimativas do CustoKm atualizadas em {TARIFAS_ATUALIZADAS_EM}, calculadas a
            partir de recibos de corridas de {TARIFAS_PERIODO_AMOSTRA} publicados nos{' '}
            <a href="https://dadosabertos.camara.leg.br/" target="_blank" rel="noopener">
              dados abertos da Câmara dos Deputados
            </a>
            . O CustoKm não tem relação com Uber ou 99. Os preços reais são definidos pelos apps e podem mudar a qualquer
            momento.
          </p>
        </div>
      </div>

      <FaqSection items={faq} />
    </>
  );
}
