'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

function formatEUR(value: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

interface AmortizationRow {
  mes: number;
  cuota: number;
  capital: number;
  intereses: number;
  saldoPendiente: number;
}

function calcularHipoteca(
  precioVivienda: number,
  enganche: number,
  tasaAnual: number,
  plazoAnos: number
): {
  montoHipoteca: number;
  cuotaMensual: number;
  totalIntereses: number;
  totalPagar: number;
  amortizacion: AmortizationRow[];
} {
  const montoHipoteca = precioVivienda - enganche;

  if (montoHipoteca <= 0 || tasaAnual <= 0 || plazoAnos <= 0) {
    return {
      montoHipoteca: Math.max(montoHipoteca, 0),
      cuotaMensual: 0,
      totalIntereses: 0,
      totalPagar: 0,
      amortizacion: [],
    };
  }

  const tasaMensual = tasaAnual / 100 / 12;
  const plazoMeses = plazoAnos * 12;
  const cuotaMensual =
    (montoHipoteca * tasaMensual * Math.pow(1 + tasaMensual, plazoMeses)) /
    (Math.pow(1 + tasaMensual, plazoMeses) - 1);

  const totalPagar = cuotaMensual * plazoMeses;
  const totalIntereses = totalPagar - montoHipoteca;

  const amortizacion: AmortizationRow[] = [];
  let saldo = montoHipoteca;

  for (let i = 1; i <= plazoMeses; i++) {
    const interesesMes = saldo * tasaMensual;
    const capitalMes = cuotaMensual - interesesMes;
    saldo -= capitalMes;

    amortizacion.push({
      mes: i,
      cuota: cuotaMensual,
      capital: capitalMes,
      intereses: interesesMes,
      saldoPendiente: Math.max(saldo, 0),
    });
  }

  return { montoHipoteca, cuotaMensual, totalIntereses, totalPagar, amortizacion };
}

export default function CalculadoraHipotecaPage() {
  const [precioVivienda, setPrecioVivienda] = useState('250000');
  const [enganche, setEnganche] = useState('50000');
  const [tasa, setTasa] = useState('3.5');
  const [plazo, setPlazo] = useState('25');
  const [tablaAbierta, setTablaAbierta] = useState(false);

  const precioNum = parseFloat(precioVivienda) || 0;
  const engancheNum = parseFloat(enganche) || 0;
  const tasaNum = parseFloat(tasa) || 0;
  const plazoNum = parseFloat(plazo) || 0;

  const resultado = calcularHipoteca(precioNum, engancheNum, tasaNum, plazoNum);
  const porcentajeEnganche = precioNum > 0 ? (engancheNum / precioNum) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Hipoteca',
            url: 'https://calcfree.org/es/calculadoras/hipoteca',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'es',
            description:
              'Simula tu hipoteca: calcula la cuota mensual, el total de intereses y consulta la tabla de amortización completa.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Hipoteca
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simula tu hipoteca con cuota mensual, total de intereses y tabla de amortización completa.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="precioVivienda" className="calc-label">
                  Precio de la vivienda (&euro;)
                </label>
                <input
                  id="precioVivienda"
                  type="number"
                  className="calc-input"
                  value={precioVivienda}
                  onChange={(e) => setPrecioVivienda(e.target.value)}
                  min="0"
                  step="5000"
                  placeholder="250000"
                />
              </div>
              <div>
                <label htmlFor="enganche" className="calc-label">
                  Entrada / Enganche (&euro;)
                  <span className="ml-2 text-xs text-gray-400">
                    ({porcentajeEnganche.toFixed(1)}%)
                  </span>
                </label>
                <input
                  id="enganche"
                  type="number"
                  className="calc-input"
                  value={enganche}
                  onChange={(e) => setEnganche(e.target.value)}
                  min="0"
                  step="1000"
                  placeholder="50000"
                />
              </div>
              <div>
                <label htmlFor="tasa" className="calc-label">
                  Tasa de interés anual (%)
                </label>
                <input
                  id="tasa"
                  type="number"
                  className="calc-input"
                  value={tasa}
                  onChange={(e) => setTasa(e.target.value)}
                  min="0"
                  max="30"
                  step="0.1"
                  placeholder="3.5"
                />
              </div>
              <div>
                <label htmlFor="plazo" className="calc-label">
                  Plazo (años)
                </label>
                <input
                  id="plazo"
                  type="number"
                  className="calc-input"
                  value={plazo}
                  onChange={(e) => setPlazo(e.target.value)}
                  min="1"
                  max="40"
                  step="1"
                  placeholder="25"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Resultado
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Cuota mensual
                </p>
                <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {formatEUR(resultado.cuotaMensual)}
                </p>
              </div>
              <div className="rounded-lg bg-indigo-50 p-4 dark:bg-indigo-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Monto hipoteca
                </p>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {formatEUR(resultado.montoHipoteca)}
                </p>
              </div>
              <div className="rounded-lg bg-violet-50 p-4 dark:bg-violet-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total de intereses
                </p>
                <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">
                  {formatEUR(resultado.totalIntereses)}
                </p>
              </div>
              <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total a pagar
                </p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {formatEUR(resultado.totalPagar)}
                </p>
              </div>
            </div>

            {/* Visual breakdown */}
            {resultado.totalPagar > 0 && (
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Capital vs. intereses</span>
                  <span>
                    {((resultado.totalIntereses / resultado.totalPagar) * 100).toFixed(1)}% en intereses
                  </span>
                </div>
                <div className="flex h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className="bg-indigo-500 transition-all"
                    style={{
                      width: `${(resultado.montoHipoteca / resultado.totalPagar) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-violet-500 transition-all"
                    style={{
                      width: `${(resultado.totalIntereses / resultado.totalPagar) * 100}%`,
                    }}
                  />
                </div>
                <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" /> Capital
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-2 w-2 rounded-full bg-violet-500" /> Intereses
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Amortization Table */}
          {resultado.amortizacion.length > 0 && (
            <div className="calc-card">
              <button
                onClick={() => setTablaAbierta(!tablaAbierta)}
                className="flex w-full items-center justify-between text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
              >
                <span>Tabla de amortización ({resultado.amortizacion.length} cuotas)</span>
                <svg
                  className={`h-5 w-5 transition-transform ${tablaAbierta ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {tablaAbierta && (
                <div className="mt-4 max-h-96 overflow-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-white dark:bg-gray-900">
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">Mes</th>
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">Cuota</th>
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">Capital</th>
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">Intereses</th>
                        <th className="pb-2 text-right font-medium text-gray-500 dark:text-gray-400">Saldo pendiente</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700 dark:text-gray-300">
                      {resultado.amortizacion.map((row) => (
                        <tr key={row.mes} className="border-b border-gray-100 dark:border-gray-800">
                          <td className="py-2">{row.mes}</td>
                          <td className="py-2">{formatEUR(row.cuota)}</td>
                          <td className="py-2">{formatEUR(row.capital)}</td>
                          <td className="py-2">{formatEUR(row.intereses)}</td>
                          <td className="py-2 text-right">{formatEUR(row.saldoPendiente)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Ad placeholder */}
          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>¿Cómo funciona la calculadora de hipoteca?</h2>
            <p>
              Nuestra calculadora de hipoteca utiliza el sistema de amortización francés,
              el más extendido en España para préstamos hipotecarios a tipo fijo. Introduce
              el precio de la vivienda, la entrada que tienes ahorrada, la tasa de interés
              y el plazo, y obtendrás al instante la cuota mensual y el desglose completo
              de tu hipoteca.
            </p>

            <h3>¿Cuánto necesito de entrada?</h3>
            <p>
              En España, los bancos suelen financiar como máximo el 80% del valor de tasación
              de la vivienda. Esto significa que necesitarás al menos un 20% de entrada, más
              aproximadamente un 10-12% adicional para cubrir los gastos de compraventa
              (impuestos, notaría, registro y gestoría).
            </p>

            <h3>Tipo fijo vs. tipo variable</h3>
            <p>
              Con una hipoteca a tipo fijo, la cuota se mantiene constante durante toda la
              vida del préstamo. Con tipo variable, la cuota se revisa periódicamente en
              función de un índice de referencia (generalmente el euríbor). Esta calculadora
              simula un tipo fijo; si tienes hipoteca variable, úsala para estimar la cuota
              con el tipo de interés actual.
            </p>

            <h3>Consejos para conseguir una buena hipoteca</h3>
            <ul>
              <li>
                <strong>Compara múltiples entidades:</strong> las diferencias de tipo de
                interés entre bancos pueden ahorrarte miles de euros a lo largo de la hipoteca.
              </li>
              <li>
                <strong>Negocia las condiciones:</strong> no aceptes la primera oferta;
                negocia la tasa, las comisiones y los productos vinculados.
              </li>
              <li>
                <strong>Vigila la TAE:</strong> la Tasa Anual Equivalente incluye todos los
                costes del préstamo y es el mejor indicador para comparar ofertas.
              </li>
              <li>
                <strong>No te endeudes en exceso:</strong> la cuota hipotecaria no debería
                superar el 30-35% de tus ingresos netos mensuales.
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
