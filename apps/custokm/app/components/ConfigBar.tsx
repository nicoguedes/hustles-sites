'use client';

import { useState } from 'react';
import { resetConfig } from '../lib/motoristaConfig';

/** Avisos sobre dados salvos que expiraram + botão para restaurar os valores padrão. */
export function ConfigBar({ avisos }: { avisos: string[] }) {
  const [fechado, setFechado] = useState(false);

  const restaurar = () => {
    resetConfig();
    // Recarrega sem parâmetros (?uf=…) para começar do zero com os valores atualizados
    window.location.href = window.location.pathname;
  };

  return (
    <div className="mb-4 space-y-2">
      {!fechado && avisos.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-200">
          <div className="flex-1 space-y-1">
            {avisos.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
          <button type="button" onClick={() => setFechado(true)} className="text-blue-300 hover:text-white" aria-label="Fechar aviso">
            ×
          </button>
        </div>
      )}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={restaurar}
          className="text-xs text-gray-500 hover:text-green-400 underline-offset-2 hover:underline"
          title="Apaga os dados salvos neste navegador e volta para os valores padrão atualizados"
        >
          ↺ Restaurar valores padrão
        </button>
      </div>
    </div>
  );
}
