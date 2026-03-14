'use client';

import { useState, useMemo } from 'react';
import { MoneyInput } from '@hustles/ui';

function formatBRL(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }

type Sistema = 'sac' | 'price';
interface AmortizationRow { mes: number; parcela: number; amortizacao: number; juros: number; saldoDevedor: number; }

function calcularPrice(vf: number, tm: number, p: number): AmortizationRow[] {
  const rows: AmortizationRow[] = []; if (vf <= 0 || p <= 0) return rows;
  let saldo = vf; const parcela = tm === 0 ? vf / p : (vf * tm * Math.pow(1 + tm, p)) / (Math.pow(1 + tm, p) - 1);
  for (let i = 1; i <= p; i++) { const juros = saldo * tm; const amort = parcela - juros; saldo = Math.max(0, saldo - amort); rows.push({ mes: i, parcela, amortizacao: amort, juros, saldoDevedor: saldo }); }
  return rows;
}

function calcularSAC(vf: number, tm: number, p: number): AmortizationRow[] {
  const rows: AmortizationRow[] = []; if (vf <= 0 || p <= 0) return rows;
  const amortConst = vf / p; let saldo = vf;
  for (let i = 1; i <= p; i++) { const juros = saldo * tm; const parcela = amortConst + juros; saldo = Math.max(0, saldo - amortConst); rows.push({ mes: i, parcela, amortizacao: amortConst, juros, saldoDevedor: saldo }); }
  return rows;
}

export function Financiamento() {
  const [valorImovel, setValorImovel] = useState(500000);
  const [entrada, setEntrada] = useState(100000);
  const [taxa, setTaxa] = useState('10');
  const [prazo, setPrazo] = useState('360');
  const [sistema, setSistema] = useState<Sistema>('sac');
  const [showFullTable, setShowFullTable] = useState(false);

  const taxaMensal = (parseFloat(taxa) || 0) / 100 / 12;
  const prazoNum = parseInt(prazo, 10) || 0;
  const valorFinanciado = Math.max(0, valorImovel - entrada);

  const tabelaSAC = useMemo(() => calcularSAC(valorFinanciado, taxaMensal, prazoNum), [valorFinanciado, taxaMensal, prazoNum]);
  const tabelaPrice = useMemo(() => calcularPrice(valorFinanciado, taxaMensal, prazoNum), [valorFinanciado, taxaMensal, prazoNum]);
  const tabela = sistema === 'sac' ? tabelaSAC : tabelaPrice;

  const primeiraParcela = tabela.length > 0 ? tabela[0].parcela : 0;
  const ultimaParcela = tabela.length > 0 ? tabela[tabela.length - 1].parcela : 0;
  const totalJuros = tabela.reduce((s, r) => s + r.juros, 0);
  const totalPago = tabela.reduce((s, r) => s + r.parcela, 0);
  const outroSistema = sistema === 'sac' ? tabelaPrice : tabelaSAC;
  const outroTotalJuros = outroSistema.reduce((s, r) => s + r.juros, 0);
  const economiaJuros = Math.abs(totalJuros - outroTotalJuros);
  const displayedRows = showFullTable ? tabela : tabela.slice(0, 12);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Simulador de Financiamento — Tabela SAC e Price', url: 'https://calcfree.org/pt-br/financiamento', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Qual a diferença entre Tabela SAC e Tabela Price?',
                acceptedAnswer: { '@type': 'Answer', text: 'Na Tabela SAC (Sistema de Amortização Constante), as parcelas são decrescentes — começam maiores e diminuem ao longo do tempo. Na Tabela Price, as parcelas são fixas durante todo o financiamento. A SAC costuma gerar menos juros totais.' },
              },
              {
                '@type': 'Question',
                name: 'Qual sistema de amortização é mais vantajoso?',
                acceptedAnswer: { '@type': 'Answer', text: 'Geralmente a Tabela SAC é mais vantajosa em termos de juros totais pagos, pois a amortização constante reduz o saldo devedor mais rapidamente. Porém, a Tabela Price pode ser melhor para quem precisa de parcelas iniciais menores e previsíveis.' },
              },
              {
                '@type': 'Question',
                name: 'Quanto de entrada preciso dar no financiamento imobiliário?',
                acceptedAnswer: { '@type': 'Answer', text: 'A maioria dos bancos brasileiros exige uma entrada mínima de 20% do valor do imóvel. Alguns programas como o Minha Casa Minha Vida podem aceitar entradas menores. Quanto maior a entrada, menores serão as parcelas e os juros totais.' },
              },
              {
                '@type': 'Question',
                name: 'Qual o prazo máximo de financiamento imobiliário no Brasil?',
                acceptedAnswer: { '@type': 'Answer', text: 'O prazo máximo de financiamento imobiliário no Brasil é de 420 meses (35 anos). O prazo mais comum é de 360 meses (30 anos). Prazos mais longos reduzem a parcela mensal, mas aumentam significativamente o total de juros pagos.' },
              },
            ],
          }),
        }}
      />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Simulador de Financiamento</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Simule seu financiamento imobiliário com as tabelas SAC e Price. Compare parcelas, juros totais e encontre a melhor opção.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="valorImovel" className="calc-label">Valor do imóvel (R$)</label><MoneyInput id="valorImovel" value={valorImovel} onChange={setValorImovel} locale="pt-BR" className="calc-input" /></div>
              <div><label htmlFor="entrada" className="calc-label">Entrada (R$)</label><MoneyInput id="entrada" value={entrada} onChange={setEntrada} locale="pt-BR" className="calc-input" /></div>
              <div><label htmlFor="taxa" className="calc-label">Taxa de juros anual (%)</label><input id="taxa" type="number" className="calc-input" value={taxa} onChange={(e) => setTaxa(e.target.value)} min="0" max="100" step="0.1" /></div>
              <div><label htmlFor="prazo" className="calc-label">Prazo (meses)</label><input id="prazo" type="number" className="calc-input" value={prazo} onChange={(e) => setPrazo(e.target.value)} min="1" max="420" step="1" /></div>
            </div>
            <div className="mt-5"><p className="calc-label">Sistema de amortização</p><div className="flex gap-2">
              <button type="button" onClick={() => setSistema('sac')} className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${sistema === 'sac' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}><span className="block font-semibold">Tabela SAC</span><span className="block text-xs opacity-80">Parcelas decrescentes</span></button>
              <button type="button" onClick={() => setSistema('price')} className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${sistema === 'price' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}><span className="block font-semibold">Tabela Price</span><span className="block text-xs opacity-80">Parcelas fixas</span></button>
            </div></div>
          </div>
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Resultado — {sistema === 'sac' ? 'Tabela SAC' : 'Tabela Price'}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Valor financiado</p><p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatBRL(valorFinanciado)}</p></div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Primeira parcela</p><p className="text-lg sm:text-xl font-bold text-teal-600 dark:text-teal-400">{formatBRL(primeiraParcela)}</p></div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Última parcela</p><p className="text-lg sm:text-xl font-bold text-teal-600 dark:text-teal-400">{formatBRL(ultimaParcela)}</p></div>
              <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total de juros</p><p className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">{formatBRL(totalJuros)}</p></div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20 sm:col-span-2 lg:col-span-2"><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total pago</p><p className="text-lg sm:text-xl font-bold text-cyan-600 dark:text-cyan-400">{formatBRL(totalPago)}</p></div>
            </div>
            {tabela.length > 0 && (<div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800 dark:bg-emerald-900/10"><h3 className="mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200">Comparação: SAC vs Price</h3><div className="grid gap-3 text-sm sm:grid-cols-3"><div><p className="text-gray-500 dark:text-gray-400">Juros totais (SAC)</p><p className="font-semibold text-gray-900 dark:text-white">{formatBRL(sistema === 'sac' ? totalJuros : outroTotalJuros)}</p></div><div><p className="text-gray-500 dark:text-gray-400">Juros totais (Price)</p><p className="font-semibold text-gray-900 dark:text-white">{formatBRL(sistema === 'price' ? totalJuros : outroTotalJuros)}</p></div><div><p className="text-gray-500 dark:text-gray-400">Economia com SAC</p><p className="font-semibold text-emerald-600 dark:text-emerald-400">{formatBRL(economiaJuros)}</p></div></div></div>)}
          </div>
          {tabela.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Tabela de amortização — {sistema === 'sac' ? 'SAC' : 'Price'}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-gray-200 dark:border-gray-700"><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Mês</th><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Parcela</th><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Amortização</th><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Juros</th><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Saldo devedor</th></tr></thead>
                  <tbody className="text-gray-700 dark:text-gray-300">{displayedRows.map((row) => (<tr key={row.mes} className="border-b border-gray-100 dark:border-gray-800"><td className="px-3 py-2">{row.mes}</td><td className="px-3 py-2 font-medium">{formatBRL(row.parcela)}</td><td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">{formatBRL(row.amortizacao)}</td><td className="px-3 py-2 text-red-500 dark:text-red-400">{formatBRL(row.juros)}</td><td className="px-3 py-2">{formatBRL(row.saldoDevedor)}</td></tr>))}</tbody>
                </table>
              </div>
              {tabela.length > 12 && <button onClick={() => setShowFullTable(!showFullTable)} className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">{showFullTable ? 'Mostrar menos' : `Mostrar todos os ${tabela.length} meses`}</button>}
            </div>
          )}
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}
