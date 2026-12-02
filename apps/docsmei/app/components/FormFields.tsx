'use client';

import { useState } from 'react';
import {
  type CepInfo,
  type CnpjInfo,
  docError,
  docKind,
  lookupCep,
  lookupCnpj,
  maskCep,
  maskCnpj,
  maskCpf,
  maskCpfCnpj,
} from './docUtils';

export const inputClass =
  'w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

const inputErrorClass = ' border-red-400 dark:border-red-500 focus:ring-red-400 focus:border-red-400';

export function Field({ label, children, hint, error }: { label: string; children: React.ReactNode; hint?: string; error?: string | null }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</span>
      {children}
      {error ? (
        <span className="block mt-1 text-xs text-red-600 dark:text-red-400" role="alert">{error}</span>
      ) : hint ? (
        <span className="block mt-1 text-xs text-gray-500 dark:text-gray-400">{hint}</span>
      ) : null}
    </label>
  );
}

/**
 * Campo de CPF/CNPJ com máscara e validação dos dígitos verificadores.
 * Aceita o CNPJ alfanumérico (letras nas 12 primeiras posições), em uso desde julho de 2026.
 * Com `onCnpjFound`, mostra o botão "Buscar" para preencher dados pela BrasilAPI.
 */
export function DocInput({
  label,
  value,
  onChange,
  accept = 'ambos',
  onCnpjFound,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  accept?: 'cpf' | 'cnpj' | 'ambos';
  onCnpjFound?: (info: CnpjInfo) => void;
}) {
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const mask = accept === 'cpf' ? maskCpf : accept === 'cnpj' ? maskCnpj : maskCpfCnpj;
  const error = touched ? docError(value, accept) : null;
  const canLookup = !!onCnpjFound && docKind(value) === 'cnpj' && !docError(value, 'cnpj');
  const placeholder = accept === 'cpf' ? '000.000.000-00' : accept === 'cnpj' ? '00.000.000/0000-00' : 'CPF ou CNPJ';

  const handleLookup = async () => {
    if (!onCnpjFound) return;
    setLoading(true);
    setMsg(null);
    try {
      const info = await lookupCnpj(value);
      onCnpjFound(info);
      const sit = info.situacao && info.situacao.toUpperCase() !== 'ATIVA' ? ` Atenção: situação cadastral ${info.situacao}.` : '';
      setMsg({ type: sit ? 'err' : 'ok', text: `Dados preenchidos a partir da Receita Federal.${sit}` });
    } catch (e) {
      setMsg({ type: 'err', text: e instanceof Error ? e.message : 'Falha na consulta.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Field label={label} error={error}>
      <div className="flex gap-2">
        <input
          type="text"
          inputMode={accept === 'cpf' ? 'numeric' : 'text'}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(mask(e.target.value))}
          onBlur={() => setTouched(true)}
          className={inputClass + (error ? inputErrorClass : '')}
          placeholder={placeholder}
          aria-invalid={!!error}
        />
        {onCnpjFound && (
          <button
            type="button"
            onClick={handleLookup}
            disabled={!canLookup || loading}
            title="Preencher razão social e endereço pelo CNPJ (BrasilAPI)"
            className="shrink-0 px-3 py-2 text-xs font-semibold rounded-lg border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        )}
      </div>
      {msg && (
        <span className={`block mt-1 text-xs ${msg.type === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
          {msg.text}
        </span>
      )}
    </Field>
  );
}

/** Campo de CEP com máscara e preenchimento automático do endereço (BrasilAPI). */
export function CepInput({ value, onChange, onFound }: { value: string; onChange: (v: string) => void; onFound: (info: CepInfo) => void }) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const search = async (cep: string) => {
    setLoading(true);
    setMsg(null);
    try {
      onFound(await lookupCep(cep));
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Falha na consulta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Field label="CEP" error={msg} hint="Digite o CEP para preencher rua, bairro, cidade e UF automaticamente.">
      <div className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          value={value}
          onChange={(e) => {
            const v = maskCep(e.target.value);
            onChange(v);
            if (v.length === 9 && v !== value) search(v);
          }}
          className={inputClass}
          placeholder="01310-100"
        />
        <button
          type="button"
          onClick={() => search(value)}
          disabled={value.replace(/\D/g, '').length !== 8 || loading}
          className="shrink-0 px-3 py-2 text-xs font-semibold rounded-lg border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
    </Field>
  );
}
