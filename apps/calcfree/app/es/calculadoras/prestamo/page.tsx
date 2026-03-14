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

function calcularPrestamo(
  monto: number,
  tasaAnual: number,
  plazoMeses: number
): { cuotaMensual: number; totalPagar: number; totalIntereses: number; amortizacion: AmortizationRow[] } {
  if (monto <= 0 || tasaAnual <= 0 || plazoMeses <= 0) {
    return { cuotaMensual: 0, totalPagar: 0, totalIntereses: 0, amortizacion: [] };
  }

  const tasaMensual = tasaAnual / 100 / 12;
  const cuotaMensual =
    (monto * tasaMensual * Math.pow(1 + tasaMensual, plazoMeses)) /
    (Math.pow(1 + tasaMensual, plazoMeses) - 1);

  const totalPagar = cuotaMensual * plazoMeses;
  const totalIntereses = totalPagar - monto;

  const amortizacion: AmortizationRow[] = [];
  let saldo = monto;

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

  return { cuotaMensual, totalPagar, totalIntereses, amortizacion };
}

export default function CalculadoraPrestamoPage() {
  const [monto, setMonto] = useState('10000');
  const [tasa, setTasa] = useState('7');
  const [plazo, setPlazo] = useState('36');
  const [unidadPlazo, setUnidadPlazo] = useState<'meses' | 'anos'>('meses');
  const [tablaAbierta, setTablaAbierta] = useState(false);

  const montoNum = parseFloat(monto) || 0;
  const tasaNum = parseFloat(tasa) || 0;
  const plazoNum = parseFloat(plazo) || 0;
  const plazoMeses = unidadPlazo === 'anos' ? plazoNum * 12 : plazoNum;

  const resultado = calcularPrestamo(montoNum, tasaNum, plazoMeses);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Préstamo',
            url: 'https://calcfree.org/es/calculadoras/prestamo',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'es',
            description:
              'Calcula la cuota mensual de tu préstamo, el total de intereses y consulta la tabla de amortización completa.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Préstamo
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calcula la cuota mensual, el total de intereses y consulta la tabla de amortización de tu préstamo.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="monto" className="calc-label">
                  Monto del préstamo (&euro;)
                </label>
                <input
                  id="monto"
                  type="number"
                  className="calc-input"
                  value={monto}
                  onChange={(e) => setMonto(e.target.value)}
                  min="0"
                  step="1000"
                  placeholder="10000"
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
                  max="100"
                  step="0.1"
                  placeholder="7"
                />
              </div>
              <div>
                <label htmlFor="plazo" className="calc-label">
                  Plazo
                </label>
                <input
                  id="plazo"
                  type="number"
                  className="calc-input"
                  value={plazo}
                  onChange={(e) => setPlazo(e.target.value)}
                  min="1"
                  step="1"
                  placeholder="36"
                />
              </div>
              <div>
                <label className="calc-label">Unidad de plazo</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setUnidadPlazo('meses')}
                    className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      unidadPlazo === 'meses'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                    }`}
                  >
                    Meses
                  </button>
                  <button
                    onClick={() => setUnidadPlazo('anos')}
                    className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      unidadPlazo === 'anos'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                    }`}
                  >
                    Años
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Resultado
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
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
                  Total a pagar
                </p>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {formatEUR(resultado.totalPagar)}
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
            </div>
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
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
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
            <h2>¿Cómo funciona la calculadora de préstamo?</h2>
            <p>
              Esta calculadora utiliza el sistema de amortización francés, el más habitual en
              préstamos personales y al consumo. En este sistema, la cuota mensual es fija
              durante toda la vida del préstamo, aunque la proporción que va a capital e
              intereses varía con el tiempo.
            </p>

            <h3>¿Qué es la tabla de amortización?</h3>
            <p>
              La tabla de amortización muestra mes a mes cómo se distribuye tu cuota entre el
              pago de capital (reducción de la deuda) y el pago de intereses. Al principio, la
              mayor parte de la cuota corresponde a intereses, y a medida que avanza el plazo,
              se invierte la proporción.
            </p>

            <h3>Consejos antes de solicitar un préstamo</h3>
            <ul>
              <li>
                <strong>Compara diferentes ofertas:</strong> incluso una diferencia pequeña en la
                tasa de interés puede suponer un ahorro significativo a lo largo del préstamo.
              </li>
              <li>
                <strong>Considera el plazo:</strong> un plazo más largo reduce la cuota mensual,
                pero aumenta el total de intereses pagados.
              </li>
              <li>
                <strong>Lee la letra pequeña:</strong> presta atención a comisiones de apertura,
                seguros obligatorios y penalizaciones por amortización anticipada.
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
