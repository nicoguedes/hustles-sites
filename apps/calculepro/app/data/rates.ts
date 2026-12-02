// Taxas de referência do Banco Central, geradas no build por scripts/fetch-rates.mjs.
import rates from './rates.json';

export const RATES = rates;

/** Ex.: "1 de dezembro de 2026" (data do último dado do CDI). */
export const RATES_DATE_LABEL = new Date(`${rates.series.cdi.date}T12:00:00`).toLocaleDateString('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export const fmtTaxa = (v: number) =>
  new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
