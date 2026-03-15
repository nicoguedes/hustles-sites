'use client';

import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import type { Vehicle } from '../data/vehicles';

interface VehicleSelectorProps {
  vehicles: Vehicle[];
  selectedVehicleName: string | null;
  onSelect: (vehicle: Vehicle) => void;
  onClear: () => void;
}

/** Normalize string for accent-insensitive search */
function normalize(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function VehicleSelector({ vehicles, selectedVehicleName, onSelect, onClear }: VehicleSelectorProps) {
  const [query, setQuery] = useState(selectedVehicleName ?? '');
  const [open, setOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Sync external selectedVehicleName into display
  useEffect(() => {
    setQuery(selectedVehicleName ?? '');
  }, [selectedVehicleName]);

  const filtered = useMemo(() => {
    if (!query.trim()) return vehicles;
    const q = normalize(query);
    return vehicles.filter((v) => normalize(v.name).includes(q) || normalize(v.brand).includes(q));
  }, [query, vehicles]);

  // Group by brand
  const grouped = useMemo(() => {
    const map = new Map<string, Vehicle[]>();
    for (const v of filtered) {
      const arr = map.get(v.brand) ?? [];
      arr.push(v);
      map.set(v.brand, arr);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  // Flat list for keyboard navigation
  const flatList = useMemo(() => filtered, [filtered]);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightIndex >= 0 && listRef.current) {
      const el = listRef.current.querySelector(`[data-index="${highlightIndex}"]`);
      el?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightIndex]);

  const handleSelect = useCallback((vehicle: Vehicle) => {
    setQuery(vehicle.name);
    setOpen(false);
    setHighlightIndex(-1);
    onSelect(vehicle);
  }, [onSelect]);

  const handleClear = useCallback(() => {
    setQuery('');
    setOpen(false);
    setHighlightIndex(-1);
    onClear();
  }, [onClear]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(i + 1, flatList.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && highlightIndex >= 0 && highlightIndex < flatList.length) {
      e.preventDefault();
      handleSelect(flatList[highlightIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setHighlightIndex(-1);
    }
  };

  // Assign a global flat index to each vehicle for keyboard nav
  let flatIndex = 0;

  return (
    <div ref={wrapperRef} className="relative mb-4">
      <label className="block text-sm font-medium text-gray-300 mb-1">
        <svg className="w-4 h-4 inline-block mr-1 -mt-0.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 0z" />
        </svg>
        Preencher dados do veículo
      </label>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setHighlightIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Digite o modelo do carro (ex: Fiat Mobi, Onix...)"
          className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 placeholder-gray-500 pr-20"
        />
        {selectedVehicleName && (
          <button
            onClick={handleClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
            title="Limpar seleção"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Limpar
          </button>
        )}
      </div>

      {open && filtered.length > 0 && (
        <div
          ref={listRef}
          className="absolute z-50 mt-1 w-full max-h-64 overflow-y-auto rounded-xl border border-gray-700 bg-gray-800 shadow-xl"
        >
          {grouped.map(([brand, items]) => (
            <div key={brand}>
              <div className="sticky top-0 bg-gray-900 px-4 py-1.5 text-xs font-bold text-green-400 uppercase tracking-wider border-b border-gray-700">
                {brand}
              </div>
              {items.map((vehicle) => {
                const idx = flatList.indexOf(vehicle);
                const isHighlighted = idx === highlightIndex;
                return (
                  <button
                    key={vehicle.name}
                    data-index={idx}
                    onClick={() => handleSelect(vehicle)}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      isHighlighted
                        ? 'bg-green-500/20 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <span className="font-medium">{vehicle.name}</span>
                    <span className="ml-2 text-xs text-gray-500">
                      {vehicle.consumoGasolina} km/l
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {open && query.trim() && filtered.length === 0 && (
        <div className="absolute z-50 mt-1 w-full rounded-xl border border-gray-700 bg-gray-800 shadow-xl p-4 text-center text-xs text-gray-500">
          Ainda não temos esse veículo na base. Preencha os dados abaixo manualmente.
        </div>
      )}
    </div>
  );
}
