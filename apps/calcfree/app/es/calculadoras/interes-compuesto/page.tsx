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

function calcularInteresCompuesto(
  capital: number,
  aporteMensual: number,
  tasaAnual: number,
  anos: number
) {
  const tasaMensual = tasaAnual / 100 / 12;
  const meses = anos * 12;
  let saldo = capital;

  for (let i = 0; i < meses; i++) {
    saldo = saldo * (1 + tasaMensual) + aporteMensual;
  }

  const totalInvertido = capital + aporteMensual * meses;
  const interesesGanados = saldo - totalInvertido;

  return {
    montoFinal: saldo,
    totalInvertido,
    interesesGanados,
  };
}

export default function CalculadoraInteresCompuestoPage() {
  const [capital, setCapital] = useState('10000');
  const [aporteMensual, setAporteMensual] = useState('200');
  const [tasa, setTasa] = useState('8');
  const [periodo, setPeriodo] = useState('10');

  const capitalNum = parseFloat(capital) || 0;
  const aporteNum = parseFloat(aporteMensual) || 0;
  const tasaNum = parseFloat(tasa) || 0;
  const periodoNum = parseFloat(periodo) || 0;

  const resultado = calcularInteresCompuesto(capitalNum, aporteNum, tasaNum, periodoNum);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Interés Compuesto',
            url: 'https://calcfree.org/es/calculadoras/interes-compuesto',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'es',
            description:
              'Calcula el interés compuesto de tus inversiones con aportes mensuales. Simulador de inversiones gratis.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Interés Compuesto
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simula cómo crecen tus inversiones con el poder del interés compuesto y los aportes mensuales.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="capital" className="calc-label">
                  Capital inicial (&euro;)
                </label>
                <input
                  id="capital"
                  type="number"
                  className="calc-input"
                  value={capital}
                  onChange={(e) => setCapital(e.target.value)}
                  min="0"
                  step="1000"
                  placeholder="10000"
                />
              </div>
              <div>
                <label htmlFor="aporteMensual" className="calc-label">
                  Aporte mensual (&euro;)
                </label>
                <input
                  id="aporteMensual"
                  type="number"
                  className="calc-input"
                  value={aporteMensual}
                  onChange={(e) => setAporteMensual(e.target.value)}
                  min="0"
                  step="50"
                  placeholder="200"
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
                  placeholder="8"
                />
              </div>
              <div>
                <label htmlFor="periodo" className="calc-label">
                  Período (años)
                </label>
                <input
                  id="periodo"
                  type="number"
                  className="calc-input"
                  value={periodo}
                  onChange={(e) => setPeriodo(e.target.value)}
                  min="1"
                  max="50"
                  step="1"
                  placeholder="10"
                />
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
                  Monto final
                </p>
                <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {formatEUR(resultado.montoFinal)}
                </p>
              </div>
              <div className="rounded-lg bg-indigo-50 p-4 dark:bg-indigo-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total invertido
                </p>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {formatEUR(resultado.totalInvertido)}
                </p>
              </div>
              <div className="rounded-lg bg-violet-50 p-4 dark:bg-violet-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Intereses ganados
                </p>
                <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">
                  {formatEUR(resultado.interesesGanados)}
                </p>
              </div>
            </div>

            {/* Visual breakdown */}
            {resultado.montoFinal > 0 && (
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Capital e inversión vs. intereses</span>
                  <span>
                    {((resultado.interesesGanados / resultado.montoFinal) * 100).toFixed(1)}% en intereses
                  </span>
                </div>
                <div className="flex h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className="bg-indigo-500 transition-all"
                    style={{
                      width: `${(resultado.totalInvertido / resultado.montoFinal) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-violet-500 transition-all"
                    style={{
                      width: `${(resultado.interesesGanados / resultado.montoFinal) * 100}%`,
                    }}
                  />
                </div>
                <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" /> Total invertido
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-2 w-2 rounded-full bg-violet-500" /> Intereses ganados
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Ad placeholder */}
          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>¿Qué es el interés compuesto?</h2>
            <p>
              El interés compuesto es el interés que se calcula sobre el capital inicial y
              también sobre los intereses acumulados de períodos anteriores. Es lo que Albert
              Einstein supuestamente llamó &ldquo;la fuerza más poderosa del universo&rdquo;,
              y es la base del crecimiento de cualquier inversión a largo plazo.
            </p>

            <h3>¿Cómo funciona esta calculadora?</h3>
            <p>
              Nuestra calculadora de interés compuesto te permite simular el crecimiento de
              tu inversión introduciendo cuatro datos clave: el capital inicial, el aporte
              mensual que piensas hacer, la tasa de interés anual esperada y el período de
              tiempo en años. El cálculo se realiza mes a mes, aplicando la tasa de interés
              mensual sobre el saldo acumulado.
            </p>

            <h3>La fórmula del interés compuesto</h3>
            <p>
              La fórmula básica es: <strong>A = P(1 + r/n)^(nt)</strong>, donde A es el monto
              final, P es el capital inicial, r es la tasa de interés anual, n es el número de
              veces que se capitaliza por año y t es el tiempo en años.
            </p>

            <h3>Consejos para maximizar tus rendimientos</h3>
            <ul>
              <li>
                <strong>Empieza cuanto antes:</strong> el tiempo es el factor más importante en
                el interés compuesto. Cuanto antes empieces a invertir, más tiempo tendrá tu
                dinero para crecer.
              </li>
              <li>
                <strong>Aporta regularmente:</strong> los aportes mensuales constantes, por
                pequeños que sean, generan un impacto enorme a largo plazo.
              </li>
              <li>
                <strong>Reinvierte los rendimientos:</strong> no retires los intereses ganados;
                deja que sigan generando más intereses.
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
