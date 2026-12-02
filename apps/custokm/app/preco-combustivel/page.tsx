import type { Metadata } from 'next';
import {
  FUEL_PERIOD_LABEL,
  FUEL_PREVIOUS_PERIOD_LABEL,
  STATE_UFS,
  getFuelPrice,
  hasStatePrice,
  ufSlug,
} from '../data/fuel';
import { FaqSection } from '../components/FaqSection';
import {
  ANP_SOURCE_URL,
  Change,
  JsonLd,
  LAST_COLLECTION_BR,
  breadcrumbJsonLd,
  brl,
  datasetJsonLd,
  etanolRatio,
  inState,
  monthChange,
  pct0,
  stateName,
} from './shared';

const gasBR = getFuelPrice('BR', 'gasolina');
const etaBR = getFuelPrice('BR', 'etanol');
const gnvBR = getFuelPrice('BR', 'gnv');

const byGas = [...STATE_UFS].sort((a, b) => getFuelPrice(a, 'gasolina') - getFuelPrice(b, 'gasolina'));
const cheapest = byGas[0];
const priciest = byGas[byGas.length - 1];
const etanolStates = STATE_UFS.filter((uf) => etanolRatio(uf) <= 0.7);

export const metadata: Metadata = {
  title: `Preço da Gasolina Hoje por Estado — Média ANP ${FUEL_PERIOD_LABEL}`,
  description: `Preço médio da gasolina (${brl(gasBR)}), etanol (${brl(etaBR)}) e GNV (${brl(gnvBR)}) no Brasil e em cada estado, segundo a ANP (${FUEL_PERIOD_LABEL}). Veja onde o etanol compensa e o custo do combustível por km.`,
  alternates: { canonical: '/preco-combustivel' },
  openGraph: {
    title: `Preço da gasolina, etanol e GNV por estado — ${FUEL_PERIOD_LABEL}`,
    description: `Média ANP: gasolina ${brl(gasBR)}, etanol ${brl(etaBR)}, GNV ${brl(gnvBR)}. Tabela completa por estado, atualizada todo mês.`,
    url: 'https://custokm.com.br/preco-combustivel',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function PrecoCombustivelPage() {
  const url = 'https://custokm.com.br/preco-combustivel';
  return (
    <>
      <JsonLd
        data={datasetJsonLd(
          `Preço médio de combustíveis por estado — ANP, ${FUEL_PERIOD_LABEL}`,
          `Preço médio de revenda de gasolina comum, etanol hidratado e GNV em cada estado brasileiro e média nacional, a partir do Levantamento de Preços de Combustíveis da ANP (última coleta em ${LAST_COLLECTION_BR}). Estados sem amostra de GNV usam a média nacional nas calculadoras.`,
          url,
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Início', url: 'https://custokm.com.br' },
          { name: 'Preço do combustível', url },
        ])}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <nav className="text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <a href="/" className="hover:text-green-400">Início</a> <span aria-hidden="true">›</span> Preço do combustível
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold font-display text-white">
          Preço da gasolina hoje por estado
        </h1>
        <p className="mt-4 text-gray-300 leading-relaxed max-w-3xl">
          O preço médio da <strong>gasolina comum no Brasil em {FUEL_PERIOD_LABEL} foi de {brl(gasBR)}</strong> por
          litro, segundo a ANP. O etanol custou em média {brl(etaBR)} e o GNV {brl(gnvBR)} por m³. A gasolina mais
          barata estava {inState(cheapest)} ({brl(getFuelPrice(cheapest, 'gasolina'))}) e a mais cara{' '}
          {inState(priciest)} ({brl(getFuelPrice(priciest, 'gasolina'))}).
        </p>
        <p className="mt-2 text-xs text-gray-500">
          Fonte:{' '}
          <a href={ANP_SOURCE_URL} target="_blank" rel="noopener" className="underline hover:text-green-400">
            ANP — Levantamento de Preços de Combustíveis
          </a>
          , última coleta em {LAST_COLLECTION_BR}. Atualizado automaticamente quando a ANP publica novos dados.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {(
            [
              ['Gasolina', gasBR, 'litro', monthChange('BR', 'gasolina')],
              ['Etanol', etaBR, 'litro', monthChange('BR', 'etanol')],
              ['GNV', gnvBR, 'm³', monthChange('BR', 'gnv')],
            ] as const
          ).map(([label, v, un, ch]) => (
            <div key={label} className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
              <p className="text-xs text-gray-500">{label} · média Brasil</p>
              <p className="mt-1 text-2xl font-bold text-white">{brl(v)}</p>
              <p className="text-xs text-gray-500">
                por {un} · <Change value={ch} />
              </p>
            </div>
          ))}
        </div>
        {FUEL_PREVIOUS_PERIOD_LABEL && (
          <p className="mt-2 text-xs text-gray-600">Variação em relação a {FUEL_PREVIOUS_PERIOD_LABEL}.</p>
        )}

        <h2 className="mt-12 text-2xl font-bold font-display text-white">
          Preço médio do combustível em cada estado ({FUEL_PERIOD_LABEL})
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-800">
          <table className="w-full text-sm">
            <thead className="bg-gray-900 text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Estado</th>
                <th className="px-4 py-3 text-right font-medium">Gasolina</th>
                <th className="px-4 py-3 text-right font-medium">Etanol</th>
                <th className="px-4 py-3 text-right font-medium">GNV</th>
                <th className="px-4 py-3 text-right font-medium">Etanol/Gasolina</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {byGas.map((uf) => {
                const r = etanolRatio(uf);
                return (
                  <tr key={uf} className="hover:bg-gray-900/60">
                    <td className="px-4 py-2.5">
                      <a href={`/preco-combustivel/${ufSlug(uf)}`} className="text-gray-200 hover:text-green-400">
                        {stateName(uf)} <span className="text-gray-600">({uf})</span>
                      </a>
                    </td>
                    <td className="px-4 py-2.5 text-right text-white">{brl(getFuelPrice(uf, 'gasolina'))}</td>
                    <td className="px-4 py-2.5 text-right text-gray-300">{brl(getFuelPrice(uf, 'etanol'))}</td>
                    <td className="px-4 py-2.5 text-right text-gray-300">
                      {hasStatePrice(uf, 'gnv') ? brl(getFuelPrice(uf, 'gnv')) : <span className="text-gray-600">sem amostra</span>}
                    </td>
                    <td className={`px-4 py-2.5 text-right ${r <= 0.7 ? 'text-green-400' : 'text-gray-400'}`}>
                      {pct0(r)} {r <= 0.7 ? '· etanol compensa' : ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-gray-600">Ordenado da gasolina mais barata para a mais cara. Clique no estado para ver os detalhes.</p>

        <div className="prose prose-invert max-w-none mt-12 prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
          <h2>Quanto custa o combustível por km rodado?</h2>
          <p>
            O custo do combustível por quilômetro é o preço do litro dividido pelo consumo do carro (km/l). Com a
            gasolina a {brl(gasBR)}, um carro compacto que faz 13 km/l gasta {brl(gasBR / 13)} por km, e um sedã que
            faz 11 km/l gasta {brl(gasBR / 11)} por km. Para quem roda 200 km por dia como motorista de aplicativo,
            isso significa entre {brl((gasBR / 13) * 200)} e {brl((gasBR / 11) * 200)} por dia só de combustível,
            antes de manutenção, seguro, IPVA e depreciação.
          </p>
          <p>
            Com o etanol a {brl(etaBR)} e consumo de 9 km/l, o custo fica em {brl(etaBR / 9)} por km. No GNV, com
            o m³ a {brl(gnvBR)} e rendimento de cerca de 13 km/m³, o custo cai para {brl(gnvBR / 13)} por km, o
            que explica por que tantos motoristas de aplicativo convertem o carro.
          </p>

          <h2>Em quais estados o etanol compensa?</h2>
          <p>
            A regra prática é: o etanol compensa quando custa até 70% do preço da gasolina, porque rende cerca de
            30% menos por litro. Na média nacional de {FUEL_PERIOD_LABEL}, o etanol custou {pct0(etaBR / gasBR)} do
            preço da gasolina.{' '}
            {etanolStates.length > 0
              ? `O etanol compensou em ${etanolStates.length} estados: ${etanolStates.map(stateName).join(', ')}.`
              : 'Nenhum estado ficou abaixo dos 70% neste mês.'}{' '}
            O ideal é testar no seu próprio carro, já que o rendimento real varia com o motor e o jeito de dirigir.
          </p>

          <h2>Por que o preço da gasolina muda de um estado para outro?</h2>
          <p>
            A diferença vem principalmente do frete (distância das refinarias e bases de distribuição), da
            concorrência entre postos em cada cidade e das margens de distribuição e revenda. Desde 2023 o ICMS
            sobre a gasolina é um valor fixo por litro, igual em todo o país, então o imposto estadual pesa menos na
            diferença entre estados do que antes. Estados do Norte, longe das refinarias, costumam ter o
            combustível mais caro.
          </p>

          <h2>De onde vêm esses dados?</h2>
          <p>
            Os preços são as médias mensais do Levantamento de Preços de Combustíveis da Agência Nacional do
            Petróleo (ANP), que coleta semanalmente os preços de venda em milhares de postos de todo o Brasil. O
            CustoKm baixa os dados abertos da ANP e recalcula as médias automaticamente sempre que um novo mês é
            publicado. Como é uma média, o preço no seu posto pode ser diferente — nas calculadoras do CustoKm você
            pode editar o valor.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <a href="/calculadoras/custo-km" className="block rounded-2xl border border-green-500/30 bg-green-500/10 p-5 hover:border-green-500/60">
            <p className="font-semibold text-white">Calcule seu custo por km →</p>
            <p className="mt-1 text-sm text-gray-400">Combustível, manutenção, seguro, IPVA e depreciação do seu carro.</p>
          </a>
          <a href="/calculadoras/vale-a-pena-corrida" className="block rounded-2xl border border-gray-800 bg-gray-900 p-5 hover:border-green-500/40">
            <p className="font-semibold text-white">Vale a pena essa corrida? →</p>
            <p className="mt-1 text-sm text-gray-400">Envie o print do Uber ou 99 e veja o lucro real.</p>
          </a>
        </div>
      </div>

      <FaqSection
        items={[
          {
            q: 'Qual o preço médio da gasolina hoje no Brasil?',
            a: `Segundo a ANP, o preço médio da gasolina comum no Brasil em ${FUEL_PERIOD_LABEL} foi de ${brl(gasBR)} por litro. O etanol custou em média ${brl(etaBR)} e o GNV ${brl(gnvBR)} por m³. Os valores são atualizados todo mês com os dados abertos da ANP.`,
          },
          {
            q: 'Qual estado tem a gasolina mais barata?',
            a: `Em ${FUEL_PERIOD_LABEL}, a gasolina mais barata estava ${inState(cheapest)}, com média de ${brl(getFuelPrice(cheapest, 'gasolina'))} por litro. A mais cara estava ${inState(priciest)}, com ${brl(getFuelPrice(priciest, 'gasolina'))}.`,
          },
          {
            q: 'Como saber se o etanol compensa mais que a gasolina?',
            a: `Divida o preço do etanol pelo preço da gasolina. Se o resultado for até 0,70 (70%), o etanol compensa. Na média nacional de ${FUEL_PERIOD_LABEL}, a relação foi de ${pct0(etaBR / gasBR)}.`,
          },
          {
            q: 'Com que frequência os preços são atualizados?',
            a: 'Os dados vêm do levantamento da ANP, que publica as médias mensais com cerca de um mês de defasagem. O CustoKm verifica toda semana e atualiza as páginas automaticamente quando um novo mês é publicado.',
          },
        ]}
      />
    </>
  );
}
