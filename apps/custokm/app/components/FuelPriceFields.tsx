'use client';

import {
  UF_NAMES,
  UF_OPTIONS,
  FUEL_PERIOD_LABEL,
  getFuelPrice,
  hasStatePrice,
  type Combustivel,
} from '../data/fuel';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

interface Props {
  uf: string;
  combustivel: Combustivel;
  preco: number;
  precoManual: boolean;
  onUfChange: (uf: string) => void;
  onPrecoChange: (preco: number) => void;
  onRestore: () => void;
  inputClass: string;
}

/** Seletor de estado + preço do combustível (pré-preenchido com a média ANP, editável). */
export function FuelPriceFields({
  uf,
  combustivel,
  preco,
  precoManual,
  onUfChange,
  onPrecoChange,
  onRestore,
  inputClass,
}: Props) {
  const unidade = combustivel === 'gnv' ? 'm³' : 'litro';
  const media = getFuelPrice(uf, combustivel);
  const fallbackBR = uf !== 'BR' && !hasStatePrice(uf, combustivel);

  return (
    <>
      <div>
        <label htmlFor="fuel-uf" className="block text-sm font-medium text-gray-300 mb-1">Estado</label>
        <select id="fuel-uf" value={uf} onChange={(e) => onUfChange(e.target.value)} className={inputClass}>
          {UF_OPTIONS.map((u) => (
            <option key={u} value={u}>
              {u === 'BR' ? UF_NAMES[u] : `${UF_NAMES[u]} (${u})`}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="fuel-preco" className="block text-sm font-medium text-gray-300 mb-1">
          Preço do {unidade} (R$)
        </label>
        <input
          id="fuel-preco"
          type="number"
          inputMode="decimal"
          step={0.01}
          min={0}
          value={preco}
          onChange={(e) => onPrecoChange(Number(e.target.value))}
          className={inputClass}
        />
        <p className="mt-1 text-[11px] leading-snug text-gray-500">
          {precoManual ? (
            <>
              Média ANP: {fmt(media)}{' '}
              <button type="button" onClick={onRestore} className="text-green-400 hover:underline">
                usar média
              </button>
            </>
          ) : (
            <>
              Média ANP {fallbackBR ? 'Brasil' : uf === 'BR' ? 'Brasil' : uf} · {FUEL_PERIOD_LABEL}. Edite com o preço do seu posto.
            </>
          )}
        </p>
      </div>
    </>
  );
}
