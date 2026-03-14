'use client';

import { useCallback } from 'react';

interface MoneyInputProps {
  value: number;
  onChange: (value: number) => void;
  locale?: string;
  currency?: string;
  id?: string;
  className?: string;
  min?: number;
  max?: number;
  placeholder?: string;
}

function formatDisplay(value: number, locale: string): string {
  if (value === 0) return '';
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function parseInput(raw: string, locale: string): number {
  // Remove all non-digit characters
  const digits = raw.replace(/\D/g, '');
  return parseInt(digits, 10) || 0;
}

export function MoneyInput({
  value,
  onChange,
  locale = 'pt-BR',
  id,
  className = '',
  min = 0,
  max,
  placeholder,
}: MoneyInputProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const parsed = parseInput(e.target.value, locale);
      if (max !== undefined && parsed > max) return;
      if (parsed < min) return onChange(min);
      onChange(parsed);
    },
    [locale, onChange, min, max]
  );

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      className={className}
      value={formatDisplay(value, locale)}
      onChange={handleChange}
      placeholder={placeholder}
    />
  );
}
