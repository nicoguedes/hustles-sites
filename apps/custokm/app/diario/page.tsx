import type { Metadata } from 'next';
import { DiarioApp } from './DiarioApp';
import { InstallApp } from '../components/InstallApp';
import { FaqSection } from '../components/FaqSection';

export const metadata: Metadata = {
  title: 'Diário do Motorista de Aplicativo — Controle de Ganhos e Metas Grátis',
  description:
    'Controle de ganhos para motorista de Uber e 99: anote faturamento, km e horas do dia e veja o lucro real, a meta da semana e o ganho por hora. Grátis, salvo na nuvem com sua conta Google.',
  keywords: [
    'controle de ganhos motorista de aplicativo',
    'planilha motorista uber',
    'diário motorista uber',
    'controle de gastos motorista aplicativo',
    'meta diária motorista uber',
    'app para controlar ganhos uber e 99',
  ],
  alternates: { canonical: '/diario' },
  openGraph: {
    title: 'Diário do Motorista — Controle de Ganhos e Metas para Uber e 99',
    description: 'Anote o dia em 30 segundos e veja seu lucro real, a meta da semana e o ganho por hora. Grátis.',
    url: 'https://custokm.com.br/diario',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function DiarioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Diário do Motorista — CustoKm',
            url: 'https://custokm.com.br/diario',
            description:
              'Controle de ganhos para motoristas de aplicativo: faturamento por app, km, horas, lucro real e metas diária e semanal.',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any (web browser)',
            inLanguage: 'pt-BR',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            featureList: [
              'Meta de lucro diária e semanal',
              'Lucro real descontando o custo por km do carro',
              'Faturamento separado por Uber, 99 e outros apps',
              'Ganho por hora e por km',
              'Exportação para planilha (CSV)',
              'Sincronização na nuvem com conta Google',
            ],
            publisher: { '@type': 'Organization', name: 'CustoKm', url: 'https://custokm.com.br' },
          }),
        }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <p className="mb-2 inline-block rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
          Novo · grátis
        </p>
        <h1 className="text-3xl font-bold font-display text-white">Diário do motorista de aplicativo</h1>
        <p className="mt-2 text-gray-400">
          Anote quanto ganhou no dia e acompanhe a meta da semana. Use só o faturamento ou ative o{' '}
          <strong className="text-gray-200">lucro real</strong>, descontando o seu gasto do dia.
        </p>

        <div className="mt-6">
          <InstallApp />
          <DiarioApp />
        </div>
      </div>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="prose prose-invert max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
          <h2>Controle de ganhos para motorista de Uber e 99</h2>
          <p>
            O app de corrida mostra quanto você faturou, mas não quanto sobrou. Combustível, manutenção, seguro,
            IPVA e a desvalorização do carro consomem boa parte do valor de cada corrida — e é por isso que tantos
            motoristas trabalham muitas horas e terminam o mês com menos do que esperavam. Pesquisas com motoristas
            mostram que só uma pequena parte consegue bater a meta de renda dentro da jornada que considera razoável,
            e a maioria acompanha apenas o faturamento, não o lucro.
          </p>
          <p>
            O Diário do Motorista do CustoKm resolve isso com um hábito simples: no fim do dia, você anota quanto
            faturou em cada aplicativo. Se quiser só acompanhar o faturamento e a meta, é isso. Se quiser ver o lucro
            real, ative o modo lucro: o diário desconta o seu gasto do dia (combustível, carro, alimentação), que já
            vem preenchido com o seu valor de costume — estimado pela{' '}
            <a href="/calculadoras/custo-km">calculadora de custo por km</a> e sempre editável.
          </p>

          <h2>Como usar o diário em 3 passos</h2>
          <ol>
            <li>
              <strong>Escolha o modo e a meta.</strong> Meta de faturamento por dia, ou meta de lucro — nesse caso
              o diário mostra quanto você precisa faturar para chegar lá, somando o seu gasto diário.
            </li>
            <li>
              <strong>No fim do dia, anote os números.</strong> Faturamento da Uber, da 99 e de outros apps — e, no
              modo lucro, o gasto do dia, se for diferente do de costume. Horas e km são opcionais.
            </li>
            <li>
              <strong>Acompanhe a semana e o mês.</strong> Veja quanto falta para a meta, qual app paga melhor por
              hora e quanto o carro custou de verdade. Exporte tudo para planilha quando precisar.
            </li>
          </ol>

          <h2>Lucro real x faturamento: a conta que muda tudo</h2>
          <p>
            Imagine um dia em que você faturou R$ 350 rodando 220 km. Se o custo total do seu carro é de R$ 0,90 por
            km, o carro custou R$ 198 nesse dia — e o lucro real foi de R$ 152, não R$ 350. Em 10 horas online,
            isso dá R$ 15,20 por hora. Quando você enxerga esse número todos os dias, fica mais fácil decidir quais
            corridas aceitar, em quais horários vale a pena rodar e quando parar.
          </p>
          <p>
            Para avaliar cada corrida antes de aceitar, use a{' '}
            <a href="/calculadoras/vale-a-pena-corrida">calculadora de corrida</a>, que mostra o R$/km incluindo a
            busca do passageiro e o valor mínimo para aceitar. Para saber quanto custa o combustível na sua região,
            veja o <a href="/preco-combustivel">preço médio da gasolina por estado</a>.
          </p>

          <h2>Seus dados ficam seguros</h2>
          <p>
            O login é feito com sua conta Google, sem criar senha. Guardamos apenas seu nome, e-mail e os números
            que você anotar no diário, usados somente para mostrar seus resultados. Não vendemos nem compartilhamos
            seus dados, e você pode apagar sua conta e todos os registros a qualquer momento, direto no diário.
            Detalhes na <a href="/privacidade">política de privacidade</a>.
          </p>
        </div>
      </section>

      <FaqSection
        items={[
          {
            q: 'O diário do motorista é grátis?',
            a: 'Sim. O diário é gratuito, sem limite de registros. Você só precisa entrar com uma conta Google para seus dados ficarem salvos e acessíveis em qualquer celular ou computador.',
          },
          {
            q: 'Como o diário calcula o lucro real?',
            a: 'No modo lucro, o lucro do dia é o faturamento menos o seu gasto do dia (combustível, carro, alimentação). O gasto vem preenchido com o seu valor de costume — estimado pela calculadora de custo por km do CustoKm, que considera combustível, manutenção, seguro, IPVA, depreciação ou aluguel — e você pode editar quando quiser. Se preferir, use só o modo faturamento.',
          },
          {
            q: 'Preciso anotar cada corrida?',
            a: 'Não. Basta anotar o total do dia por aplicativo. Horas online e km são opcionais. Leva menos de um minuto e já é suficiente para acompanhar faturamento, lucro e metas.',
          },
          {
            q: 'Posso usar o diário para a declaração do MEI ou do imposto de renda?',
            a: 'Você pode exportar todos os registros para uma planilha (CSV) e usar como controle do faturamento mensal. Para a declaração, confira os valores oficiais nos relatórios de ganhos de cada aplicativo e, se tiver dúvidas, consulte um contador.',
          },
          {
            q: 'Como apago meus dados?',
            a: 'No final da página do diário, logado, clique em “Apagar minha conta e meus dados”. Sua conta, seus registros e suas metas são excluídos na hora.',
          },
        ]}
      />
    </>
  );
}
