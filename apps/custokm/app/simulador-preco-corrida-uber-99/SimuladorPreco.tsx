'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORIAS,
  CIDADES,
  DINAMICA_OPCOES,
  DISTANCIAS_TABELA,
  TARIFAS_ATUALIZADAS_EM,
  TARIFAS_PERIODO_AMOSTRA,
  estimarCorrida,
  tempoParaDistancia,
  type AppCorrida,
  type CategoriaId,
  type Estimativa,
  type TarifaEstimada,
} from '../data/tarifas-corrida';
import { RotaInputs, type Rota } from './RotaInputs';

// Centro aproximado das cidades com tarifa própria (para priorizar endereços próximos na busca)
const CENTRO: Record<string, { lat: number; lon: number }> = {
  'sao-paulo': { lat: -23.55, lon: -46.63 },
  'rio-de-janeiro': { lat: -22.91, lon: -43.17 },
  'belo-horizonte': { lat: -19.92, lon: -43.94 },
  brasilia: { lat: -15.79, lon: -47.88 },
  'porto-alegre': { lat: -30.03, lon: -51.23 },
  salvador: { lat: -12.97, lon: -38.5 },
  curitiba: { lat: -25.43, lon: -49.27 },
};

// Cidade do endereço de origem → cidade com tarifa (inclui regiões metropolitanas)
const ALIAS: Record<string, string> = {
  'são paulo': 'sao-paulo', guarulhos: 'sao-paulo', osasco: 'sao-paulo', 'santo andré': 'sao-paulo', 'são bernardo do campo': 'sao-paulo', barueri: 'sao-paulo',
  'rio de janeiro': 'rio-de-janeiro', niterói: 'rio-de-janeiro', 'duque de caxias': 'rio-de-janeiro',
  'belo horizonte': 'belo-horizonte', contagem: 'belo-horizonte', confins: 'belo-horizonte', 'lagoa santa': 'belo-horizonte',
  brasília: 'brasilia', taguatinga: 'brasilia', ceilândia: 'brasilia', guará: 'brasilia', 'águas claras': 'brasilia',
  'porto alegre': 'porto-alegre', canoas: 'porto-alegre',
  salvador: 'salvador', 'lauro de freitas': 'salvador',
  curitiba: 'curitiba', 'são josé dos pinhais': 'curitiba',
};
const cidadeDoEndereco = (c?: string) => (c && ALIAS[c.toLowerCase()]) || 'outra';

const brl0 = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v);
const brl2 = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
const faixa = (e: Estimativa) => `${brl0(Math.floor(e.baixo))} – ${brl0(Math.ceil(e.alto))}`;
const parseNum = (s: string) => parseFloat(s.replace(',', '.')) || 0;
const fmtMult = (m: number) => `${m.toFixed(1).replace('.', ',')}x`;

const inputClass =
  'w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-base text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 placeholder-gray-500';

function ResultCard({
  app,
  tarifa,
  nomeSemDados,
  est,
  km,
}: {
  app: AppCorrida;
  tarifa: TarifaEstimada | null;
  nomeSemDados: string;
  est: Estimativa | null;
  km: number;
}) {
  const marca = app === 'uber' ? 'Uber' : '99';
  if (!tarifa || !est) {
    return (
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{marca}</p>
        <p className="text-sm text-gray-400">{nomeSemDados}</p>
        <p className="mt-3 text-sm text-gray-400">
          Sem estimativa: não encontramos recibos suficientes desta categoria, e ela só existe em algumas cidades.
          Confira o preço no app.
        </p>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-green-500/30 bg-gray-900 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{marca}</p>
          <p className="text-sm text-gray-300">{tarifa.nome}</p>
        </div>
        {tarifa.confianca === 'baixa' && (
          <span
            className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-400"
            title={`Estimativa baseada em apenas ${tarifa.amostras} recibos`}
          >
            poucos dados
          </span>
        )}
      </div>
      <p className="mt-3 text-2xl sm:text-3xl font-bold text-white leading-tight">{faixa(est)}</p>
      <p className="mt-1 text-xs text-gray-400">
        mais provável: <span className="font-semibold text-green-400">{brl0(est.central)}</span>
        {km > 0 && <> · {brl2(est.central / km)}/km</>}
      </p>
      {est.aplicouMinima && <p className="mt-1 text-[11px] text-gray-500">Corrida curta: vale a tarifa mínima.</p>}
    </div>
  );
}

export function SimuladorPreco() {
  const [kmStr, setKmStr] = useState('10');
  const [minStr, setMinStr] = useState('20');
  const [cidadeId, setCidadeId] = useState('outra');
  const [categoriaId, setCategoriaId] = useState<CategoriaId>('economica');
  const [dinamica, setDinamica] = useState(1);
  const [modo, setModo] = useState<'rota' | 'manual'>('rota');
  const [temRota, setTemRota] = useState(false);
  const resultadoRef = useRef<HTMLDivElement>(null);
  const [resultadoVisivel, setResultadoVisivel] = useState(true);
  useEffect(() => {
    const el = resultadoRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(([e]) => setResultadoVisivel(e.isIntersecting), { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const aplicarRota = (r: Rota | null) => {
    if (!r) return setTemRota(false);
    setKmStr(String(r.km).replace('.', ','));
    setMinStr(String(r.min));
    setCidadeId(cidadeDoEndereco(r.cidade));
    setTemRota(true);
  };

  const km = parseNum(kmStr);
  const min = parseNum(minStr);
  const cidade = CIDADES.find((c) => c.id === cidadeId) ?? CIDADES[CIDADES.length - 1];
  const categoria = CATEGORIAS.find((c) => c.id === categoriaId) ?? CATEGORIAS[0];

  const resultado = useMemo(() => {
    const uber = estimarCorrida(categoria.uber, 'uber', km, min, cidade.fator, dinamica);
    const nn = categoria.noventaENove
      ? estimarCorrida(categoria.noventaENove, '99', km, min, cidade.fator, dinamica)
      : null;
    // Ritmo urbano informado pelo usuário (min/km), usado para estimar o tempo da tabela
    const ritmo = km > 0 && min > 0 ? min / km : 2;
    const tabela = DISTANCIAS_TABELA.map((d) => {
      const t = tempoParaDistancia(d, ritmo);
      return {
        km: d,
        min: t,
        uber: estimarCorrida(categoria.uber, 'uber', d, t, cidade.fator, dinamica),
        nn: categoria.noventaENove
          ? estimarCorrida(categoria.noventaENove, '99', d, t, cidade.fator, dinamica)
          : null,
      };
    });
    return { uber, nn, tabela };
  }, [categoria, cidade, km, min, dinamica]);

  // No modo origem/destino, só mostra a estimativa depois que a rota foi calculada
  const valido = km > 0 && (modo === 'manual' || temRota);

  return (
    <div>
      {/* Desktop: entradas à esquerda, resultado fixo à direita */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:items-start">
      {/* Entradas */}
      <div className="rounded-2xl border-2 border-green-500/30 bg-gray-900 p-4 sm:p-6">
        <div className="mb-4 inline-flex rounded-xl bg-gray-800 p-1 text-sm font-medium" role="tablist">
          {(
            [
              ['rota', 'Origem e destino'],
              ['manual', 'Distância e tempo'],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={modo === m}
              onClick={() => setModo(m)}
              className={`rounded-lg px-3 py-2 transition-all ${modo === m ? 'bg-green-500 text-gray-950' : 'text-gray-400'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {modo === 'rota' ? (
          <RotaInputs onRota={aplicarRota} perto={CENTRO[cidadeId]} />
        ) : (
          <>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label htmlFor="sim-km" className="block text-sm font-medium text-gray-300 mb-1">
              Distância (km)
            </label>
            <input
              id="sim-km"
              type="text"
              inputMode="decimal"
              value={kmStr}
              onChange={(e) => setKmStr(e.target.value.replace(/[^0-9.,]/g, ''))}
              placeholder="10"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="sim-min" className="block text-sm font-medium text-gray-300 mb-1">
              Tempo estimado (min)
            </label>
            <input
              id="sim-min"
              type="text"
              inputMode="numeric"
              value={minStr}
              onChange={(e) => setMinStr(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="20"
              className={inputClass}
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Dica: veja a distância e o tempo da rota no Google Maps ou no Waze.
        </p>
          </>
        )}

        <div className="mt-4">
          <label htmlFor="sim-cidade" className="block text-sm font-medium text-gray-300 mb-1">
            Cidade
          </label>
          <select
            id="sim-cidade"
            value={cidadeId}
            onChange={(e) => setCidadeId(e.target.value)}
            className={inputClass}
          >
            {CIDADES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          <p className="block text-sm font-medium text-gray-300 mb-1">Categoria</p>
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Categoria">
            {CATEGORIAS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={categoriaId === c.id}
                onClick={() => setCategoriaId(c.id)}
                className={`rounded-xl px-2 py-2.5 text-left transition-all ${
                  categoriaId === c.id
                    ? 'bg-green-500 text-gray-950'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <span className="block text-sm font-semibold">{c.label}</span>
                <span className={`block text-[11px] leading-tight ${categoriaId === c.id ? 'text-gray-900' : 'text-gray-500'}`}>
                  {c.descricao}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <p className="block text-sm font-medium text-gray-300 mb-1">
            Preço dinâmico <span className="font-normal text-gray-500">(opcional)</span>
          </p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Multiplicador de preço dinâmico">
            {DINAMICA_OPCOES.map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={dinamica === m}
                onClick={() => setDinamica(m)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  dinamica === m ? 'bg-green-500 text-gray-950' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {m === 1 ? 'Normal (1,0x)' : fmtMult(m)}
              </button>
            ))}
          </div>
          <p className="mt-1 text-xs text-gray-500">Use 1,5x ou 2,0x para horário de pico, chuva ou fim de show.</p>
        </div>
      </div>

      {/* Resultado */}
      <div ref={resultadoRef} id="sim-resultado" className="mt-6 lg:mt-0 lg:sticky lg:top-20 scroll-mt-20" aria-live="polite">
        <h2 className="text-lg font-bold text-white">
          {valido ? (
            <>
              Estimativa para {String(km).replace('.', ',')} km e {min} min em {cidade.nome === 'Outra cidade (média)' ? 'média no Brasil' : cidade.nome}
              {dinamica > 1 && <> com dinâmico de {fmtMult(dinamica)}</>}
            </>
          ) : (
            modo === 'rota' ? 'Escolha a origem e o destino para ver o preço' : 'Digite a distância da corrida'
          )}
        </h2>
        {valido && (
          <div className="mt-3 grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
            <ResultCard app="uber" tarifa={categoria.uber} nomeSemDados={categoria.uber.nome} est={resultado.uber} km={km} />
            <ResultCard
              app="99"
              tarifa={categoria.noventaENove}
              nomeSemDados={categoria.nome99}
              est={resultado.nn}
              km={km}
            />
          </div>
        )}
        <div className="mt-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
          <p className="text-xs leading-relaxed text-amber-200/80">
            <strong className="text-amber-300">Valores aproximados, atualizados em {TARIFAS_ATUALIZADAS_EM}.</strong>{' '}
            Uber e 99 não publicam tabela oficial de preço por km no Brasil: esta é uma estimativa feita a partir de
            centenas de recibos reais de corridas ({TARIFAS_PERIODO_AMOSTRA}). O preço no app pode ser diferente por causa do preço dinâmico, pedágio,
            taxa de aeroporto, rota escolhida, tempo de espera e promoções.
          </p>
        </div>
      </div>

      </div>

      {/* Celular: barra fixa com o resultado enquanto ele não está visível na tela */}
      {valido && !resultadoVisivel && (
        <button
          type="button"
          onClick={() => resultadoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="lg:hidden fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl border border-green-500/40 bg-gray-900/95 px-4 py-3 text-left shadow-2xl backdrop-blur"
        >
          <span className="text-sm text-gray-300">
            <span className="text-gray-500">Uber</span>{' '}
            <strong className="text-white">{resultado.uber ? faixa(resultado.uber) : '—'}</strong>
            <span className="mx-2 text-gray-600">·</span>
            <span className="text-gray-500">99</span>{' '}
            <strong className="text-white">{resultado.nn ? faixa(resultado.nn) : '—'}</strong>
          </span>
          <span className="shrink-0 text-xs font-semibold text-green-400">Ver ↓</span>
        </button>
      )}

      {/* Tabela por distância */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-white">
          Quanto custa 5, 10, 15, 20, 30, 50 e 100 km de Uber e 99
        </h2>
        <p className="mt-1 text-sm text-gray-400">
          {categoria.label} ({categoria.descricao}) · {cidade.nome}
          {dinamica > 1 && <> · dinâmico {fmtMult(dinamica)}</>}
        </p>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-gray-800">
          <table className="w-full text-sm">
            <thead className="bg-gray-900 text-gray-400">
              <tr>
                <th scope="col" className="px-3 py-3 text-left font-medium">Distância</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">Tempo</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">{categoria.uber.nome}</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">{categoria.nome99}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {resultado.tabela.map((l) => (
                <tr key={l.km} className="hover:bg-gray-900/60">
                  <th scope="row" className="px-3 py-2.5 text-left font-medium text-gray-200">{l.km} km</th>
                  <td className="px-3 py-2.5 text-right text-gray-500">~{l.min} min</td>
                  <td className="px-3 py-2.5 text-right text-white whitespace-nowrap">{faixa(l.uber)}</td>
                  <td className="px-3 py-2.5 text-right text-gray-300 whitespace-nowrap">
                    {l.nn ? faixa(l.nn) : <span className="text-gray-600">sem dados</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Tempo da tabela: o ritmo da sua corrida ({valido && min > 0 ? `${(min / km).toFixed(1).replace('.', ',')} min/km` : '2 min/km'}) até
          15 km e cerca de 1 min/km depois disso (vias expressas e rodovias). Viagens longas podem ter pedágio, que é
          cobrado à parte.
        </p>
      </div>

      {/* Como calculamos */}
      <details className="group mt-6 rounded-2xl border border-gray-800 bg-gray-900">
        <summary className="cursor-pointer list-none p-4 sm:p-5 text-sm font-semibold text-gray-300 flex items-center justify-between">
          Ver os valores usados no cálculo
          <span className="text-green-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
        </summary>
        <div className="px-4 pb-5 sm:px-5 text-xs text-gray-400 space-y-3">
          <p>
            Componentes <strong className="text-gray-300">estimados</strong> (não oficiais) para {cidade.nome}, já com o
            fator da cidade ({String(cidade.fator).replace('.', ',')}x) e as taxas fixas do app embutidas na parte fixa:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="text-gray-500">
                <tr>
                  <th className="py-1 text-left font-medium">Categoria</th>
                  <th className="py-1 text-right font-medium">Fixo</th>
                  <th className="py-1 text-right font-medium">Por km</th>
                  <th className="py-1 text-right font-medium">Por min</th>
                  <th className="py-1 text-right font-medium">Mínima</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {[categoria.uber, categoria.noventaENove].map((t) =>
                  t ? (
                    <tr key={t.nome}>
                      <td className="py-1.5 text-gray-300">{t.nome}</td>
                      <td className="py-1.5 text-right">{brl2(t.base * cidade.fator)}</td>
                      <td className="py-1.5 text-right">{brl2(t.porKm * cidade.fator)}</td>
                      <td className="py-1.5 text-right">{brl2(t.porMin * cidade.fator)}</td>
                      <td className="py-1.5 text-right">{brl2(t.minima * cidade.fator)}</td>
                    </tr>
                  ) : null,
                )}
              </tbody>
            </table>
          </div>
          <p>
            Fórmula: (fixo + km × preço por km + minutos × preço por minuto) × dinâmico, respeitando a tarifa mínima. A
            faixa mostra de onde caíram 60% das corridas reais parecidas.{' '}
            {cidade.confianca === 'baixa' && (
              <span className="text-amber-400">
                Atenção: temos poucos recibos de {cidade.nome} ({cidade.amostras}), então o ajuste da cidade é menos preciso.
              </span>
            )}
          </p>
        </div>
      </details>
    </div>
  );
}
