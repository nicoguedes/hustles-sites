import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  FUEL_PERIOD_LABEL,
  FUEL_PREVIOUS_PERIOD_LABEL,
  STATE_UFS,
  UF_REGION,
  fuelRank,
  getFuelPrice,
  hasStatePrice,
  ufFromSlug,
  ufSlug,
  type Combustivel,
} from '../../data/fuel';
import { FaqSection } from '../../components/FaqSection';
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
  pctU,
  stateName,
} from '../shared';

export function generateStaticParams() {
  return STATE_UFS.map((uf) => ({ estado: ufSlug(uf) }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { estado: string } }): Metadata {
  const uf = ufFromSlug(params.estado);
  if (!uf) return {};
  const gas = getFuelPrice(uf, 'gasolina');
  const eta = getFuelPrice(uf, 'etanol');
  const path = `/preco-combustivel/${params.estado}`;
  return {
    title: `Preço da Gasolina ${inState(uf).replace(/^(em|no|na) /, (m) => m)} — ${brl(gas)} (${FUEL_PERIOD_LABEL})`,
    description: `Preço médio da gasolina ${inState(uf)}: ${brl(gas)}; etanol: ${brl(eta)} (ANP, ${FUEL_PERIOD_LABEL}). Compare com a média nacional, veja se o etanol compensa e quanto custa o combustível por km.`,
    alternates: { canonical: path },
    openGraph: {
      title: `Preço da gasolina e etanol ${inState(uf)} — ${FUEL_PERIOD_LABEL}`,
      description: `Gasolina ${brl(gas)} · Etanol ${brl(eta)} · média ANP ${FUEL_PERIOD_LABEL}.`,
      url: `https://custokm.com.br${path}`,
      images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630 }],
    },
  };
}

const LABEL: Record<Combustivel, string> = { gasolina: 'Gasolina comum', etanol: 'Etanol', gnv: 'GNV', eletrico: 'Elétrico' };

export default function EstadoPage({ params }: { params: { estado: string } }) {
  const uf = ufFromSlug(params.estado);
  if (!uf) notFound();

  const name = stateName(uf);
  const url = `https://custokm.com.br/preco-combustivel/${params.estado}`;
  const gas = getFuelPrice(uf, 'gasolina');
  const eta = getFuelPrice(uf, 'etanol');
  const gasBR = getFuelPrice('BR', 'gasolina');
  const etaBR = getFuelPrice('BR', 'etanol');
  const hasGnv = hasStatePrice(uf, 'gnv');
  const gnv = getFuelPrice(uf, 'gnv');
  const ratio = etanolRatio(uf);
  const etanolCompensa = ratio <= 0.7;
  const rankGas = fuelRank(uf, 'gasolina')!;
  const diffGas = gas / gasBR - 1;
  const region = UF_REGION[uf];
  const regionStates = STATE_UFS.filter((u) => UF_REGION[u] === region && u !== uf).sort(
    (a, b) => getFuelPrice(a, 'gasolina') - getFuelPrice(b, 'gasolina'),
  );
  const chGas = monthChange(uf, 'gasolina');

  // Combustível mais barato por km (consumos típicos: gasolina 12 km/l, etanol 8,4 km/l, GNV 13 km/m³)
  const perKm = {
    gasolina: gas / 12,
    etanol: eta / 8.4,
    ...(hasGnv ? { gnv: gnv / 13 } : {}),
  } as Record<string, number>;
  const best = Object.entries(perKm).sort((a, b) => a[1] - b[1])[0][0] as Combustivel;
  const kmMes = 200 * 25;

  const posLabel =
    rankGas.pos <= 3
      ? `uma das gasolinas mais baratas do país (${rankGas.pos}º de ${rankGas.total})`
      : rankGas.pos > rankGas.total - 3
        ? `uma das gasolinas mais caras do país (${rankGas.pos}º de ${rankGas.total}, do mais barato ao mais caro)`
        : `a ${rankGas.pos}ª gasolina mais barata entre ${rankGas.total} estados`;

  return (
    <>
      <JsonLd
        data={datasetJsonLd(
          `Preço médio de combustíveis ${inState(uf)} — ANP, ${FUEL_PERIOD_LABEL}`,
          `Preço médio de revenda de gasolina comum, etanol hidratado${hasGnv ? ' e GNV' : ''} ${inState(uf)}, calculado a partir do Levantamento de Preços de Combustíveis da ANP (última coleta em ${LAST_COLLECTION_BR}).`,
          url,
          uf,
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Início', url: 'https://custokm.com.br' },
          { name: 'Preço do combustível', url: 'https://custokm.com.br/preco-combustivel' },
          { name, url },
        ])}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <nav className="text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <a href="/" className="hover:text-green-400">Início</a> <span aria-hidden="true">›</span>{' '}
          <a href="/preco-combustivel" className="hover:text-green-400">Preço do combustível</a>{' '}
          <span aria-hidden="true">›</span> {name}
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold font-display text-white">
          Preço da gasolina {inState(uf)}
        </h1>
        <p className="mt-4 text-gray-300 leading-relaxed">
          O preço médio da <strong>gasolina comum {inState(uf)} em {FUEL_PERIOD_LABEL} foi de {brl(gas)}</strong> por
          litro, segundo a ANP — {Math.abs(diffGas) < 0.005 ? 'praticamente igual à' : diffGas > 0 ? `${pctU(diffGas)} acima da` : `${pctU(diffGas)} abaixo da`}{' '}
          média nacional ({brl(gasBR)}). O etanol custou {brl(eta)}
          {hasGnv ? ` e o GNV ${brl(gnv)} por m³` : ''}. É {posLabel}.
        </p>
        <p className="mt-2 text-xs text-gray-500">
          Fonte:{' '}
          <a href={ANP_SOURCE_URL} target="_blank" rel="noopener" className="underline hover:text-green-400">
            ANP — Levantamento de Preços de Combustíveis
          </a>
          , última coleta em {LAST_COLLECTION_BR}.
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-800">
          <table className="w-full text-sm">
            <thead className="bg-gray-900 text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Combustível</th>
                <th className="px-4 py-3 text-right font-medium">{name}</th>
                <th className="px-4 py-3 text-right font-medium">Média Brasil</th>
                <th className="px-4 py-3 text-right font-medium">
                  Variação{FUEL_PREVIOUS_PERIOD_LABEL ? ` vs. ${FUEL_PREVIOUS_PERIOD_LABEL}` : ''}
                </th>
                <th className="px-4 py-3 text-right font-medium">Ranking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {(['gasolina', 'etanol', 'gnv'] as Combustivel[]).map((c) => {
                const has = hasStatePrice(uf, c);
                const rank = fuelRank(uf, c);
                return (
                  <tr key={c}>
                    <td className="px-4 py-2.5 text-gray-200">
                      {LABEL[c]} <span className="text-gray-600">(R$/{c === 'gnv' ? 'm³' : 'litro'})</span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold text-white">
                      {has ? brl(getFuelPrice(uf, c)) : <span className="font-normal text-gray-600">sem amostra</span>}
                    </td>
                    <td className="px-4 py-2.5 text-right text-gray-400">{brl(getFuelPrice('BR', c))}</td>
                    <td className="px-4 py-2.5 text-right">{has ? <Change value={monthChange(uf, c)} /> : '—'}</td>
                    <td className="px-4 py-2.5 text-right text-gray-400">{rank ? `${rank.pos}º de ${rank.total}` : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-gray-600">Ranking do preço mais barato (1º) ao mais caro entre os estados.</p>

        <div className="prose prose-invert max-w-none mt-10 prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
          <h2>Etanol ou gasolina {inState(uf)}: qual compensa?</h2>
          <p>
            {inState(uf).charAt(0).toUpperCase() + inState(uf).slice(1)}, o etanol custou {pct0(ratio)} do preço da
            gasolina em {FUEL_PERIOD_LABEL} (média nacional: {pct0(etaBR / gasBR)}).{' '}
            {etanolCompensa
              ? 'Como ficou abaixo de 70%, o etanol compensa para a maioria dos carros flex: mesmo rendendo cerca de 30% menos, o custo por km sai menor.'
              : 'Como ficou acima de 70%, a gasolina tende a compensar mais: o etanol rende cerca de 30% menos por litro e não cobre a diferença de preço.'}{' '}
            Na prática, com consumo de 12 km/l na gasolina e 8,4 km/l no etanol, o custo por km fica em{' '}
            {brl(gas / 12)} na gasolina e {brl(eta / 8.4)} no etanol.
          </p>

          <h2>Quanto custa o combustível por km {inState(uf)}?</h2>
          <ul>
            <li>
              <strong>Gasolina</strong> (carro de 12 km/l): {brl(perKm.gasolina)} por km
            </li>
            <li>
              <strong>Etanol</strong> (carro de 8,4 km/l): {brl(perKm.etanol)} por km
            </li>
            {hasGnv && (
              <li>
                <strong>GNV</strong> (13 km/m³): {brl(perKm.gnv)} por km
              </li>
            )}
          </ul>
          <p>
            Para um motorista de aplicativo que roda 200 km por dia, 25 dias por mês ({kmMes.toLocaleString('pt-BR')} km),
            o combustível mais barato {inState(uf)} é o <strong>{best === 'gnv' ? 'GNV' : best}</strong>, com gasto de cerca
            de {brl(perKm[best] * kmMes)} por mês. Na gasolina, o mesmo trajeto custaria {brl(perKm.gasolina * kmMes)}.
            Lembre que o combustível é só parte do custo: manutenção, seguro, IPVA e depreciação costumam somar mais
            R$ 0,25 a R$ 0,50 por km.
          </p>

          {regionStates.length > 0 && (
            <>
              <h2>Comparação com outros estados da região {region}</h2>
              <ul>
                {regionStates.map((u) => (
                  <li key={u}>
                    <a href={`/preco-combustivel/${ufSlug(u)}`}>{stateName(u)}</a>: gasolina{' '}
                    {brl(getFuelPrice(u, 'gasolina'))}, etanol {brl(getFuelPrice(u, 'etanol'))}
                  </li>
                ))}
              </ul>
            </>
          )}

          {chGas != null && FUEL_PREVIOUS_PERIOD_LABEL && (
            <>
              <h2>O preço da gasolina subiu ou caiu {inState(uf)}?</h2>
              <p>
                Em relação a {FUEL_PREVIOUS_PERIOD_LABEL}, o preço médio da gasolina {inState(uf)}{' '}
                {Math.abs(chGas) < 0.0005 ? 'ficou estável' : chGas > 0 ? `subiu ${pctU(chGas)}` : `caiu ${pctU(chGas)}`}
                . Os dados são atualizados todo mês, quando a ANP publica um novo levantamento.
              </p>
            </>
          )}
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <a href={`/calculadoras/custo-km?uf=${uf}`} className="block rounded-2xl border border-green-500/30 bg-green-500/10 p-5 hover:border-green-500/60">
            <p className="font-semibold text-white">Calcule seu custo por km →</p>
            <p className="mt-1 text-sm text-gray-400">A calculadora já vem com o preço médio {inState(uf)}. Edite com o valor do seu posto.</p>
          </a>
          <a href="/preco-combustivel" className="block rounded-2xl border border-gray-800 bg-gray-900 p-5 hover:border-green-500/40">
            <p className="font-semibold text-white">Ver todos os estados →</p>
            <p className="mt-1 text-sm text-gray-400">Tabela completa de gasolina, etanol e GNV no Brasil.</p>
          </a>
        </div>
      </div>

      <FaqSection
        items={[
          {
            q: `Qual o preço médio da gasolina ${inState(uf)}?`,
            a: `Segundo a ANP, o preço médio da gasolina comum ${inState(uf)} em ${FUEL_PERIOD_LABEL} foi de ${brl(gas)} por litro. A média nacional no mesmo período foi de ${brl(gasBR)}.`,
          },
          {
            q: `O etanol compensa ${inState(uf)}?`,
            a: `${etanolCompensa ? 'Sim' : 'Em geral, não'}. ${inState(uf).charAt(0).toUpperCase() + inState(uf).slice(1)}, o etanol (${brl(eta)}) custou ${pct0(ratio)} do preço da gasolina (${brl(gas)}). A regra prática é que o etanol compensa quando custa até 70% da gasolina.`,
          },
          {
            q: `Quanto um motorista de aplicativo gasta de combustível por mês ${inState(uf)}?`,
            a: `Rodando 200 km por dia, 25 dias por mês, um carro que faz 12 km/l gasta cerca de ${brl(perKm.gasolina * kmMes)} por mês na gasolina ${inState(uf)}. Com o combustível mais barato para o seu carro, o gasto pode cair para cerca de ${brl(perKm[best] * kmMes)}.`,
          },
        ]}
      />
    </>
  );
}
