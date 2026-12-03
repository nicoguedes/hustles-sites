'use client';

import { useEffect, useRef, useState } from 'react';

// Origem e destino → distância e tempo de carro, só com serviços gratuitos do OpenStreetMap:
// Photon (busca de endereço, aceita autocomplete) e OSRM (rota). Sem chave de API.
// Se algum falhar, o simulador continua funcionando com km/min manuais.

export interface Lugar {
  label: string;
  detalhe: string;
  lat: number;
  lon: number;
  cidade?: string;
  /** true quando o número digitado não existe no mapa e usamos o trecho da rua no bairro */
  aprox?: boolean;
}

export interface Rota {
  km: number;
  min: number; // já com fator de trânsito
  cidade?: string; // cidade da origem
}

interface PhotonFeature {
  geometry: { coordinates: [number, number] };
  properties: {
    name?: string;
    street?: string;
    housenumber?: string;
    district?: string;
    city?: string;
    state?: string;
    countrycode?: string;
    type?: string;
  };
}

const BBOX_BRASIL = '-74,-34,-34,6';
const inputClass =
  'w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-base text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 placeholder-gray-500';

function toLugar(f: PhotonFeature): Lugar {
  const p = f.properties;
  const rua = [p.street, p.housenumber].filter(Boolean).join(', ');
  const label = p.name && p.name !== p.street ? p.name : rua || p.name || p.district || p.city || 'Local';
  const detalhe = [p.name && rua && p.name !== p.street ? rua : '', p.district, p.city, p.state].filter(Boolean).join(' · ');
  return { label, detalhe, lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], cidade: p.city };
}

const CEP_RE = /^\s*(\d{5})-?(\d{3})\s*$/;

/** Número da casa digitado ("Rua X, 455" → "455"), ignorando CEPs. */
function numeroDigitado(q: string): string | null {
  if (CEP_RE.test(q)) return null;
  const m = q.match(/(?:,|\s|nº|n°)\s*(\d{1,5})(?!\d)/);
  return m ? m[1] : null;
}

/** CEP → rua + bairro (BrasilAPI) → busca o trecho da rua naquele bairro. */
async function buscarCep(q: string, perto?: { lat: number; lon: number }): Promise<Lugar[]> {
  const m = q.match(CEP_RE)!;
  const res = await fetch(`https://brasilapi.com.br/api/cep/v2/${m[1]}${m[2]}`);
  if (!res.ok) return [];
  const c = (await res.json()) as { street?: string; neighborhood?: string; city?: string; state?: string };
  if (!c.city) return [];
  const termo = [c.street, c.neighborhood, c.city].filter(Boolean).join(', ');
  const achados = await buscarPhoton(termo, perto);
  const rotulo = `${c.street || c.neighborhood || c.city} (CEP ${m[1]}-${m[2]})`;
  return achados.slice(0, 3).map((l) => ({ ...l, label: rotulo, aprox: true }));
}

async function buscar(q: string, perto?: { lat: number; lon: number }): Promise<Lugar[]> {
  if (CEP_RE.test(q)) return buscarCep(q, perto);
  const lugares = await buscarPhoton(q, perto);
  const num = numeroDigitado(q);
  if (!num) return lugares;
  // Número que existe no mapa vem primeiro; se não existir, mantemos o número no rótulo
  // e oferecemos os trechos da rua por bairro (avenidas longas aparecem divididas por bairro).
  const exatos = lugares.filter((l) => l.numero === num);
  if (exatos.length) return [...exatos, ...lugares.filter((l) => l.numero !== num)];
  return lugares.map((l) =>
    l.tipo === 'street'
      ? { ...l, label: `${l.label}, ${num}`, detalhe: `≈ trecho ${l.detalhe}`, aprox: true }
      : l,
  );
}

async function buscarPhoton(q: string, perto?: { lat: number; lon: number }): Promise<(Lugar & { numero?: string; tipo?: string })[]> {
  // Busca bastante resultados: avenidas longas vêm em vários trechos, um por bairro
  const params = new URLSearchParams({ q, limit: '25', bbox: BBOX_BRASIL });
  if (perto) {
    params.set('lat', String(perto.lat));
    params.set('lon', String(perto.lon));
  }
  const res = await fetch(`https://photon.komoot.io/api/?${params}`);
  if (!res.ok) throw new Error('busca');
  const data = (await res.json()) as { features: PhotonFeature[] };
  return data.features
    .filter((f) => f.properties.countrycode === 'BR')
    .map((f) => ({ ...toLugar(f), numero: f.properties.housenumber, tipo: f.properties.type }));
}

async function reverso(lat: number, lon: number): Promise<Lugar | null> {
  const res = await fetch(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lon}&limit=1`);
  if (!res.ok) return null;
  const data = (await res.json()) as { features: PhotonFeature[] };
  return data.features[0] ? { ...toLugar(data.features[0]), lat, lon } : null;
}

async function calcularRota(a: Lugar, b: Lugar): Promise<Rota> {
  const url = `https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=false`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('rota');
  const data = (await res.json()) as { code: string; routes: { distance: number; duration: number }[] };
  if (data.code !== 'Ok' || !data.routes[0]) throw new Error('rota');
  const km = data.routes[0].distance / 1000;
  // OSRM calcula com a rua livre; corridas urbanas levam bem mais por causa do trânsito
  const fator = km < 40 ? 1.4 : 1.15;
  const min = Math.max(1, Math.round((data.routes[0].duration / 60) * fator));
  return { km: Math.round(km * 10) / 10, min, cidade: a.cidade };
}

function CampoEndereco({
  id,
  rotulo,
  placeholder,
  valor,
  onSelect,
  perto,
  extra,
}: {
  id: string;
  rotulo: string;
  placeholder: string;
  valor: Lugar | null;
  onSelect: (l: Lugar | null) => void;
  perto?: { lat: number; lon: number };
  extra?: React.ReactNode;
}) {
  const [texto, setTexto] = useState('');
  const [sugestoes, setSugestoes] = useState<Lugar[]>([]);
  const [aberto, setAberto] = useState(false);
  const [erro, setErro] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (valor) setTexto(valor.label);
  }, [valor]);

  const onChange = (v: string) => {
    setTexto(v);
    if (valor) onSelect(null);
    clearTimeout(timer.current);
    if (v.trim().length < 3) {
      setSugestoes([]);
      return;
    }
    timer.current = setTimeout(async () => {
      try {
        setErro(false);
        const res = await buscar(v, perto);
        // Sem sugestões repetidas (ruas aparecem em vários trechos do mesmo bairro)
        const vistos = new Set<string>();
        setSugestoes(res.filter((l) => !vistos.has(`${l.label}|${l.detalhe}`) && vistos.add(`${l.label}|${l.detalhe}`)).slice(0, 8));
        setAberto(true);
      } catch {
        setErro(true);
      }
    }, 350);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">
          {rotulo}
        </label>
        {extra}
      </div>
      <input
        id={id}
        type="text"
        autoComplete="off"
        value={texto}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => sugestoes.length && setAberto(true)}
        onBlur={() => setTimeout(() => setAberto(false), 150)}
        placeholder={placeholder}
        className={inputClass}
        role="combobox"
        aria-expanded={aberto}
        aria-controls={`${id}-lista`}
      />
      {erro && <p className="mt-1 text-xs text-amber-400">Busca de endereço indisponível agora — use “Distância e tempo”.</p>}
      {aberto && sugestoes.length > 0 && (
        <ul id={`${id}-lista`} role="listbox" className="absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-gray-700 bg-gray-900 shadow-xl">
          {sugestoes.map((s, i) => (
            <li key={`${s.lat},${s.lon},${i}`} role="option" aria-selected={false}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onSelect(s);
                  setTexto(s.label);
                  setAberto(false);
                }}
                className="block w-full px-4 py-2.5 text-left hover:bg-gray-800"
              >
                <span className="block text-sm text-white">{s.label}</span>
                {s.detalhe && <span className="block text-xs text-gray-500">{s.detalhe}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Campos de origem e destino; quando ambos são escolhidos, calcula a rota e devolve km/min/cidade. */
export function RotaInputs({ onRota, perto }: { onRota: (r: Rota | null) => void; perto?: { lat: number; lon: number } }) {
  const [origem, setOrigem] = useState<Lugar | null>(null);
  const [destino, setDestino] = useState<Lugar | null>(null);
  const [status, setStatus] = useState<'idle' | 'calculando' | 'ok' | 'erro'>('idle');
  const [rota, setRota] = useState<Rota | null>(null);
  const [localizando, setLocalizando] = useState(false);
  // Sem cidade escolhida, prioriza endereços perto do visitante (localização aproximada pelo IP)
  const [geo, setGeo] = useState<{ lat: number; lon: number } | undefined>();
  useEffect(() => {
    fetch('/api/geo')
      .then((r) => r.json())
      .then((g) => g.lat && setGeo({ lat: g.lat, lon: g.lon }))
      .catch(() => {});
  }, []);
  const pertoOrigem = perto ?? geo;

  useEffect(() => {
    if (!origem || !destino) {
      setRota(null);
      setStatus('idle');
      return;
    }
    let cancel = false;
    setStatus('calculando');
    calcularRota(origem, destino)
      .then((r) => {
        if (cancel) return;
        setRota(r);
        setStatus('ok');
        onRota(r);
      })
      .catch(() => !cancel && setStatus('erro'));
    return () => {
      cancel = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [origem, destino]);

  const usarLocalizacao = () => {
    if (!navigator.geolocation) return;
    setLocalizando(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const l = await reverso(pos.coords.latitude, pos.coords.longitude).catch(() => null);
        setOrigem(l ?? { label: 'Minha localização', detalhe: '', lat: pos.coords.latitude, lon: pos.coords.longitude });
        setLocalizando(false);
      },
      () => setLocalizando(false),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    );
  };

  return (
    <div className="space-y-3">
      <CampoEndereco
        id="sim-origem"
        rotulo="Origem"
        placeholder="Endereço, local ou CEP. Ex.: Av. Paulista, 1000"
        valor={origem}
        onSelect={setOrigem}
        perto={pertoOrigem}
        extra={
          <button type="button" onClick={usarLocalizacao} className="mb-1 text-xs text-green-400 hover:underline">
            {localizando ? 'Localizando…' : '📍 Usar minha localização'}
          </button>
        }
      />
      <CampoEndereco
        id="sim-destino"
        rotulo="Destino"
        placeholder="Para onde vai? Endereço, local ou CEP"
        valor={destino}
        onSelect={setDestino}
        perto={origem ? { lat: origem.lat, lon: origem.lon } : pertoOrigem}
      />
      <div className="min-h-[1.25rem] text-sm">
        {status === 'calculando' && <span className="text-gray-400">Calculando a rota…</span>}
        {status === 'ok' && rota && (
          <span className="text-gray-300">
            Rota de <strong className="text-white">{rota.km.toLocaleString('pt-BR')} km</strong> · cerca de{' '}
            <strong className="text-white">{rota.min} min</strong> com trânsito
          </span>
        )}
        {status === 'ok' && (origem?.aprox || destino?.aprox) && (
          <span className="mt-1 block text-xs text-amber-400/90">
            Endereço aproximado: o número não está no mapa, então usamos o trecho da rua no bairro escolhido.
          </span>
        )}
        {status === 'erro' && <span className="text-amber-400">Não conseguimos calcular a rota agora. Use “Distância e tempo”.</span>}
      </div>
      <p className="text-[11px] text-gray-600">
        Endereços e rotas: ©{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline">
          OpenStreetMap
        </a>{' '}
        (Photon, OSRM). O app pode escolher outro caminho.
      </p>
    </div>
  );
}
