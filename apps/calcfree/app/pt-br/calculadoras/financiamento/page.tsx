'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPct(value: number): string {
  return value.toFixed(2).replace('.', ',') + '%';
}

type Sistema = 'sac' | 'price';

interface AmortizationRow {
  mes: number;
  parcela: number;
  amortizacao: number;
  juros: number;
  saldoDevedor: number;
}

function calcularPrice(
  valorFinanciado: number,
  taxaMensal: number,
  prazo: number
): AmortizationRow[] {
  const rows: AmortizationRow[] = [];
  if (valorFinanciado <= 0 || prazo <= 0) return rows;

  let saldo = valorFinanciado;
  let parcela: number;

  if (taxaMensal === 0) {
    parcela = valorFinanciado / prazo;
  } else {
    parcela =
      (valorFinanciado *
        taxaMensal *
        Math.pow(1 + taxaMensal, prazo)) /
      (Math.pow(1 + taxaMensal, prazo) - 1);
  }

  for (let i = 1; i <= prazo; i++) {
    const juros = saldo * taxaMensal;
    const amortizacao = parcela - juros;
    saldo = Math.max(0, saldo - amortizacao);

    rows.push({
      mes: i,
      parcela,
      amortizacao,
      juros,
      saldoDevedor: saldo,
    });
  }

  return rows;
}

function calcularSAC(
  valorFinanciado: number,
  taxaMensal: number,
  prazo: number
): AmortizationRow[] {
  const rows: AmortizationRow[] = [];
  if (valorFinanciado <= 0 || prazo <= 0) return rows;

  const amortizacaoConstante = valorFinanciado / prazo;
  let saldo = valorFinanciado;

  for (let i = 1; i <= prazo; i++) {
    const juros = saldo * taxaMensal;
    const parcela = amortizacaoConstante + juros;
    saldo = Math.max(0, saldo - amortizacaoConstante);

    rows.push({
      mes: i,
      parcela,
      amortizacao: amortizacaoConstante,
      juros,
      saldoDevedor: saldo,
    });
  }

  return rows;
}

export default function SimuladorFinanciamentoPage() {
  const [valorImovel, setValorImovel] = useState<string>('500000');
  const [entrada, setEntrada] = useState<string>('100000');
  const [entradaMode, setEntradaMode] = useState<'valor' | 'percentual'>('valor');
  const [taxa, setTaxa] = useState<string>('10');
  const [prazo, setPrazo] = useState<string>('360');
  const [sistema, setSistema] = useState<Sistema>('sac');
  const [showFullTable, setShowFullTable] = useState(false);

  const valorImovelNum = parseFloat(valorImovel) || 0;
  const taxaAnual = parseFloat(taxa) || 0;
  const taxaMensal = taxaAnual / 100 / 12;
  const prazoNum = parseInt(prazo, 10) || 0;

  const entradaNum = useMemo(() => {
    if (entradaMode === 'percentual') {
      const pct = parseFloat(entrada) || 0;
      return (pct / 100) * valorImovelNum;
    }
    return parseFloat(entrada) || 0;
  }, [entrada, entradaMode, valorImovelNum]);

  const valorFinanciado = Math.max(0, valorImovelNum - entradaNum);

  const tabelaSAC = useMemo(
    () => calcularSAC(valorFinanciado, taxaMensal, prazoNum),
    [valorFinanciado, taxaMensal, prazoNum]
  );

  const tabelaPrice = useMemo(
    () => calcularPrice(valorFinanciado, taxaMensal, prazoNum),
    [valorFinanciado, taxaMensal, prazoNum]
  );

  const tabela = sistema === 'sac' ? tabelaSAC : tabelaPrice;

  const primeiraParcela = tabela.length > 0 ? tabela[0].parcela : 0;
  const ultimaParcela = tabela.length > 0 ? tabela[tabela.length - 1].parcela : 0;
  const totalJuros = tabela.reduce((sum, row) => sum + row.juros, 0);
  const totalPago = tabela.reduce((sum, row) => sum + row.parcela, 0);

  // Comparison data
  const outroSistema = sistema === 'sac' ? tabelaPrice : tabelaSAC;
  const outroTotalJuros = outroSistema.reduce((sum, row) => sum + row.juros, 0);
  const outroTotalPago = outroSistema.reduce((sum, row) => sum + row.parcela, 0);
  const economiaJuros = Math.abs(totalJuros - outroTotalJuros);

  const displayedRows = showFullTable ? tabela : tabela.slice(0, 12);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Simulador de Financiamento — Tabela SAC e Price',
            url: 'https://calcfree.org/pt-br/calculadoras/financiamento',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'pt-BR',
            description:
              'Simule seu financiamento imobiliário com tabelas SAC e Price. Compare parcelas, juros totais e escolha a melhor opção.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Simulador de Financiamento
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simule seu financiamento imobiliário com as tabelas SAC e Price.
          Compare parcelas, juros totais e encontre a melhor opção.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="valorImovel" className="calc-label">
                  Valor do imóvel (R$)
                </label>
                <input
                  id="valorImovel"
                  type="number"
                  className="calc-input"
                  value={valorImovel}
                  onChange={(e) => setValorImovel(e.target.value)}
                  min="0"
                  step="10000"
                  placeholder="500000"
                />
              </div>
              <div>
                <label htmlFor="entrada" className="calc-label">
                  Entrada ({entradaMode === 'valor' ? 'R$' : '%'})
                </label>
                <div className="flex gap-2">
                  <input
                    id="entrada"
                    type="number"
                    className="calc-input flex-1"
                    value={entrada}
                    onChange={(e) => setEntrada(e.target.value)}
                    min="0"
                    step={entradaMode === 'valor' ? '1000' : '1'}
                  />
                  <select
                    value={entradaMode}
                    onChange={(e) => {
                      const newMode = e.target.value as 'valor' | 'percentual';
                      if (newMode === 'percentual' && entradaMode === 'valor') {
                        const pct = valorImovelNum > 0
                          ? ((parseFloat(entrada) || 0) / valorImovelNum) * 100
                          : 20;
                        setEntrada(pct.toFixed(0));
                      } else if (newMode === 'valor' && entradaMode === 'percentual') {
                        const val = ((parseFloat(entrada) || 0) / 100) * valorImovelNum;
                        setEntrada(val.toFixed(0));
                      }
                      setEntradaMode(newMode);
                    }}
                    className="calc-input w-24"
                  >
                    <option value="valor">R$</option>
                    <option value="percentual">%</option>
                  </select>
                </div>
                {entradaMode === 'percentual' && (
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    = {formatBRL(entradaNum)}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="taxa" className="calc-label">
                  Taxa de juros anual (%)
                </label>
                <input
                  id="taxa"
                  type="number"
                  className="calc-input"
                  value={taxa}
                  onChange={(e) => setTaxa(e.target.value)}
                  min="0"
                  max="100"
                  step="0.1"
                />
              </div>
              <div>
                <label htmlFor="prazo" className="calc-label">
                  Prazo (meses)
                </label>
                <input
                  id="prazo"
                  type="number"
                  className="calc-input"
                  value={prazo}
                  onChange={(e) => setPrazo(e.target.value)}
                  min="1"
                  max="420"
                  step="1"
                />
                <input
                  type="range"
                  className="mt-2 w-full accent-emerald-600"
                  value={prazo}
                  onChange={(e) => setPrazo(e.target.value)}
                  min="12"
                  max="420"
                  step="12"
                />
                <div className="mt-1 flex justify-between text-xs text-gray-400">
                  <span>1 ano</span>
                  <span>{prazoNum > 0 ? `${Math.floor(prazoNum / 12)} anos` : ''}</span>
                  <span>35 anos</span>
                </div>
              </div>
            </div>

            {/* Sistema toggle */}
            <div className="mt-5">
              <p className="calc-label">Sistema de amortização</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSistema('sac')}
                  className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    sistema === 'sac'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="block font-semibold">Tabela SAC</span>
                  <span className="block text-xs opacity-80">
                    Parcelas decrescentes
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSistema('price')}
                  className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    sistema === 'price'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="block font-semibold">Tabela Price</span>
                  <span className="block text-xs opacity-80">
                    Parcelas fixas
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Resultado — {sistema === 'sac' ? 'Tabela SAC' : 'Tabela Price'}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Valor financiado
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatBRL(valorFinanciado)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Primeira parcela
                </p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {formatBRL(primeiraParcela)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Última parcela
                </p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {formatBRL(ultimaParcela)}
                </p>
              </div>
              <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total de juros
                </p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {formatBRL(totalJuros)}
                </p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20 sm:col-span-2 lg:col-span-2">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total pago
                </p>
                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                  {formatBRL(totalPago)}
                </p>
              </div>
            </div>

            {/* Comparison box */}
            {tabela.length > 0 && (
              <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800 dark:bg-emerald-900/10">
                <h3 className="mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200">
                  Comparação: SAC vs Price
                </h3>
                <div className="grid gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Juros totais (SAC)</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatBRL(sistema === 'sac' ? totalJuros : outroTotalJuros)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Juros totais (Price)</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatBRL(sistema === 'price' ? totalJuros : outroTotalJuros)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Economia com SAC</p>
                    <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatBRL(economiaJuros)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <AdPlaceholder format="banner" />

          {/* Amortization Table */}
          {tabela.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Tabela de amortização — {sistema === 'sac' ? 'SAC' : 'Price'}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Mês
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Parcela
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Amortização
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Juros
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Saldo devedor
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700 dark:text-gray-300">
                    {displayedRows.map((row) => (
                      <tr
                        key={row.mes}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                        <td className="px-3 py-2">{row.mes}</td>
                        <td className="px-3 py-2 font-medium">
                          {formatBRL(row.parcela)}
                        </td>
                        <td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">
                          {formatBRL(row.amortizacao)}
                        </td>
                        <td className="px-3 py-2 text-red-500 dark:text-red-400">
                          {formatBRL(row.juros)}
                        </td>
                        <td className="px-3 py-2">{formatBRL(row.saldoDevedor)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {tabela.length > 12 && (
                <button
                  onClick={() => setShowFullTable(!showFullTable)}
                  className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  {showFullTable
                    ? 'Mostrar menos'
                    : `Mostrar todos os ${tabela.length} meses`}
                </button>
              )}
            </div>
          )}

          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Tabela SAC vs Tabela Price: qual escolher?</h2>
            <p>
              Na hora de contratar um financiamento imobiliário no Brasil,
              você precisa escolher entre dois sistemas de amortização: a
              Tabela SAC e a Tabela Price. Cada uma tem vantagens e desvantagens
              que impactam diretamente o valor das parcelas e o total de juros
              pagos.
            </p>

            <h3>O que é a Tabela SAC?</h3>
            <p>
              SAC significa <strong>Sistema de Amortização Constante</strong>.
              Nesse modelo, o valor da amortização (a parte que reduz a dívida)
              é fixo todos os meses. Como os juros incidem sobre o saldo devedor,
              que diminui a cada mês, as parcelas começam mais altas e vão
              diminuindo ao longo do tempo.
            </p>
            <ul>
              <li>Parcelas decrescentes — a primeira é a mais alta</li>
              <li>Amortização constante em cada período</li>
              <li>Total de juros pagos é menor que na Price</li>
              <li>Exige maior capacidade de pagamento no início</li>
            </ul>

            <h3>O que é a Tabela Price?</h3>
            <p>
              A Tabela Price, também chamada de <strong>Sistema Francês de
              Amortização</strong>, é o modelo onde todas as parcelas têm o mesmo
              valor. No início, a maior parte da parcela corresponde a juros;
              com o tempo, a proporção se inverte e a amortização passa a ser
              maior.
            </p>
            <ul>
              <li>Parcelas fixas durante todo o financiamento</li>
              <li>Mais fácil para planejamento financeiro</li>
              <li>Total de juros pagos é maior que na SAC</li>
              <li>Parcela inicial é menor que na SAC</li>
            </ul>

            <h3>Qual sistema é melhor para mim?</h3>
            <p>
              Se você tem capacidade financeira para pagar parcelas iniciais
              mais altas, a <strong>Tabela SAC</strong> costuma ser mais
              vantajosa, pois o total de juros pagos é menor. Já a{' '}
              <strong>Tabela Price</strong> pode ser ideal para quem precisa de
              parcelas previsíveis e mais acessíveis no começo do financiamento.
            </p>

            <h3>Dicas para o seu financiamento</h3>
            <ul>
              <li>
                Dê a maior entrada possível para reduzir o valor financiado e os
                juros totais.
              </li>
              <li>
                Compare taxas de juros entre diferentes bancos e instituições.
              </li>
              <li>
                Considere amortizações extraordinárias sempre que possível para
                reduzir o prazo ou o valor das parcelas.
              </li>
              <li>
                Lembre-se de incluir custos adicionais como seguros, taxas de
                registro e ITBI no seu planejamento.
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar ad */}
        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}
