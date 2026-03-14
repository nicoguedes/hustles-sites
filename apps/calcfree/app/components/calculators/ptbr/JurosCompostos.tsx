'use client';

import { useState, useEffect } from 'react';
import { useBrazilRates, MoneyInput } from '@hustles/ui';

function formatBRL(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }
function formatPct(v: number) { return v.toFixed(2).replace('.', ',') + '%'; }

type RatePreset = 'poupanca' | 'cdi' | 'ipca' | 'custom';

export function JurosCompostos() {
  const liveRates = useBrazilRates();
  const [principal, setPrincipal] = useState(1000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState('');
  const [periodValue, setPeriodValue] = useState('5');
  const [periodUnit, setPeriodUnit] = useState<'anos' | 'meses'>('anos');
  const [ratePreset, setRatePreset] = useState<RatePreset>('cdi');

  // Set rate from live API when it loads
  useEffect(() => {
    if (!liveRates.loading && ratePreset !== 'custom') {
      if (ratePreset === 'cdi') setRate(liveRates.cdi.toFixed(2));
      else if (ratePreset === 'poupanca') setRate(liveRates.poupanca.toFixed(2));
      else if (ratePreset === 'ipca') setRate(liveRates.ipca.toFixed(2));
    }
  }, [liveRates.loading, liveRates.cdi, liveRates.poupanca, liveRates.ipca, ratePreset]);

  const handlePreset = (preset: RatePreset) => {
    setRatePreset(preset);
    if (preset === 'poupanca') setRate(liveRates.poupanca.toFixed(2));
    else if (preset === 'cdi') setRate(liveRates.cdi.toFixed(2));
    else if (preset === 'ipca') setRate(liveRates.ipca.toFixed(2));
  };

  const p = principal;
  const m = monthly;
  const annualRate = parseFloat(rate) || 0;
  const r = annualRate / 100 / 12;
  const n = periodUnit === 'anos' ? (parseFloat(periodValue) || 0) * 12 : parseFloat(periodValue) || 0;
  const totalInvestido = p + m * n;
  let valorFinal = 0;
  if (r > 0 && n > 0) { valorFinal = p * Math.pow(1 + r, n) + m * ((Math.pow(1 + r, n) - 1) / r); } else if (n > 0) { valorFinal = p + m * n; }
  const jurosAcumulados = valorFinal - totalInvestido;
  const rentabilidade = totalInvestido > 0 ? (jurosAcumulados / totalInvestido) * 100 : 0;
  const investidoPct = valorFinal > 0 ? (totalInvestido / valorFinal) * 100 : 0;
  const jurosPct = valorFinal > 0 ? (jurosAcumulados / valorFinal) * 100 : 0;

  const rateLabel = (preset: RatePreset) => {
    if (liveRates.loading) {
      return preset === 'poupanca' ? 'Poupança (carregando...)' : preset === 'cdi' ? 'CDI/Selic (carregando...)' : preset === 'ipca' ? 'IPCA (carregando...)' : 'Personalizado';
    }
    return preset === 'poupanca' ? `Poupança (${formatPct(liveRates.poupanca)} a.a.)` : preset === 'cdi' ? `CDI/Selic (${formatPct(liveRates.cdi)} a.a.)` : preset === 'ipca' ? `IPCA (${formatPct(liveRates.ipca)} a.a.)` : 'Personalizado';
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de Juros Compostos', url: 'https://calcfree.org/pt-br/juros-compostos', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'O que são juros compostos?',
                acceptedAnswer: { '@type': 'Answer', text: 'Juros compostos são os juros calculados sobre o valor principal mais os juros acumulados de períodos anteriores. Diferente dos juros simples, os juros compostos fazem seu dinheiro crescer de forma exponencial ao longo do tempo.' },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre juros simples e juros compostos?',
                acceptedAnswer: { '@type': 'Answer', text: 'Nos juros simples, o rendimento é calculado apenas sobre o valor inicial. Nos juros compostos, o rendimento é calculado sobre o valor inicial mais os juros já acumulados. Por isso, os juros compostos geram retornos significativamente maiores a longo prazo.' },
              },
              {
                '@type': 'Question',
                name: 'O CDI e a Selic são juros compostos?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim. Investimentos atrelados ao CDI e à Selic rendem juros compostos. O CDI acompanha de perto a taxa Selic e serve como referência para a maioria dos investimentos de renda fixa no Brasil, como CDBs, LCIs e fundos DI.' },
              },
              {
                '@type': 'Question',
                name: 'A poupança rende juros compostos?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim, a poupança rende juros compostos mensais. Quando a Selic está acima de 8,5% ao ano, o rendimento é de 0,5% ao mês + TR. Quando a Selic está igual ou abaixo de 8,5%, o rendimento é de 70% da Selic + TR.' },
              },
            ],
          }),
        }}
      />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calculadora de Juros Compostos</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Simule seus investimentos e veja o poder dos juros compostos ao longo do tempo. Compare com CDI, Selic e poupança.</p>
        {!liveRates.loading && !liveRates.error && (
          <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
            Taxas atualizadas em tempo real via Banco Central do Brasil (Selic: {formatPct(liveRates.selic)})
          </p>
        )}
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="principal" className="calc-label">Valor inicial (R$)</label><MoneyInput id="principal" className="calc-input" value={principal} onChange={setPrincipal} locale="pt-BR" /></div>
              <div><label htmlFor="monthly" className="calc-label">Aporte mensal (R$)</label><MoneyInput id="monthly" className="calc-input" value={monthly} onChange={setMonthly} locale="pt-BR" /></div>
              <div><label htmlFor="rate" className="calc-label">Taxa de juros anual (%)</label><input id="rate" type="number" className="calc-input" value={rate} onChange={(e) => { setRate(e.target.value); setRatePreset('custom'); }} min="0" max="100" step="0.1" /></div>
              <div><label htmlFor="period" className="calc-label">Período</label><div className="flex gap-2"><input id="period" type="number" className="calc-input flex-1" value={periodValue} onChange={(e) => setPeriodValue(e.target.value)} min="1" step="1" /><select value={periodUnit} onChange={(e) => setPeriodUnit(e.target.value as 'anos' | 'meses')} className="calc-input w-28"><option value="anos">Anos</option><option value="meses">Meses</option></select></div></div>
            </div>
            <div className="mt-5"><p className="calc-label">Taxas de referência</p><div className="flex flex-wrap gap-2">
              {(['poupanca', 'cdi', 'ipca', 'custom'] as RatePreset[]).map((preset) => (<button key={preset} type="button" onClick={() => handlePreset(preset)} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${ratePreset === preset ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}`}>{rateLabel(preset)}</button>))}
            </div></div>
          </div>
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Resultado</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Valor final</p><p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatBRL(valorFinal)}</p></div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total investido</p><p className="text-lg sm:text-xl font-bold text-teal-600 dark:text-teal-400">{formatBRL(totalInvestido)}</p></div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Juros acumulados</p><p className="text-lg sm:text-xl font-bold text-cyan-600 dark:text-cyan-400">{formatBRL(jurosAcumulados)}</p></div>
              <div className="rounded-lg bg-sky-50 p-4 dark:bg-sky-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Rentabilidade</p><p className="text-lg sm:text-xl font-bold text-sky-600 dark:text-sky-400">{formatPct(rentabilidade)}</p></div>
            </div>
            {valorFinal > 0 && (<div className="mt-6"><p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Composição do montante</p><div className="flex h-8 overflow-hidden rounded-full"><div className="flex items-center justify-center bg-teal-500 text-xs font-medium text-white transition-all duration-500" style={{ width: `${investidoPct}%` }}>{investidoPct > 15 && `${investidoPct.toFixed(0)}%`}</div><div className="flex items-center justify-center bg-cyan-500 text-xs font-medium text-white transition-all duration-500" style={{ width: `${jurosPct}%` }}>{jurosPct > 15 && `${jurosPct.toFixed(0)}%`}</div></div><div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400"><span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-full bg-teal-500"></span>Investido</span><span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-full bg-cyan-500"></span>Juros</span></div></div>)}
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}
