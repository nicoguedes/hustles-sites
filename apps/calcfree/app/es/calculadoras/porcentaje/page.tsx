'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

type Modo = 'cuanto' | 'quePorcentaje' | 'cambio';

export default function CalculadoraPorcentajePage() {
  const [modo, setModo] = useState<Modo>('cuanto');

  // Modo 1: ¿Cuánto es X% de Y?
  const [porciento1, setPorciento1] = useState('25');
  const [valor1, setValor1] = useState('200');

  // Modo 2: X es qué % de Y?
  const [valorX, setValorX] = useState('50');
  const [valorY, setValorY] = useState('200');

  // Modo 3: Cambio % de X a Y
  const [valorDesde, setValorDesde] = useState('80');
  const [valorHasta, setValorHasta] = useState('100');

  const resultado1 = (parseFloat(porciento1) || 0) / 100 * (parseFloat(valor1) || 0);
  const resultado2 =
    (parseFloat(valorY) || 0) !== 0
      ? ((parseFloat(valorX) || 0) / (parseFloat(valorY) || 0)) * 100
      : 0;
  const resultado3 =
    (parseFloat(valorDesde) || 0) !== 0
      ? (((parseFloat(valorHasta) || 0) - (parseFloat(valorDesde) || 0)) / (parseFloat(valorDesde) || 0)) * 100
      : 0;

  const modos: { key: Modo; label: string }[] = [
    { key: 'cuanto', label: '¿Cuánto es X% de Y?' },
    { key: 'quePorcentaje', label: 'X es qué % de Y?' },
    { key: 'cambio', label: 'Cambio % de X a Y' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Porcentaje',
            url: 'https://calcfree.org/es/calculadoras/porcentaje',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            inLanguage: 'es',
            description:
              'Calcula porcentajes de forma rápida: cuánto es X% de Y, qué porcentaje es un número de otro y variación porcentual.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Porcentaje
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calcula porcentajes de forma rápida y sencilla con tres modos de cálculo diferentes.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Mode selector */}
          <div className="calc-card">
            <div className="flex rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
              {modos.map((m) => (
                <button
                  key={m.key}
                  onClick={() => setModo(m.key)}
                  className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    modo === m.key
                      ? 'bg-white text-primary-600 shadow-sm dark:bg-gray-600 dark:text-primary-400'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Modo 1: ¿Cuánto es X% de Y? */}
          {modo === 'cuanto' && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                ¿Cuánto es <span className="text-primary-600 dark:text-primary-400">X%</span> de{' '}
                <span className="text-primary-600 dark:text-primary-400">Y</span>?
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="porciento1" className="calc-label">Porcentaje (%)</label>
                  <input
                    id="porciento1"
                    type="number"
                    className="calc-input"
                    value={porciento1}
                    onChange={(e) => setPorciento1(e.target.value)}
                    placeholder="25"
                  />
                </div>
                <div>
                  <label htmlFor="valor1" className="calc-label">Valor</label>
                  <input
                    id="valor1"
                    type="number"
                    className="calc-input"
                    value={valor1}
                    onChange={(e) => setValor1(e.target.value)}
                    placeholder="200"
                  />
                </div>
              </div>
              <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                <p className="text-sm text-gray-500 dark:text-gray-400">Resultado</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {new Intl.NumberFormat('es-ES', { maximumFractionDigits: 4 }).format(resultado1)}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  El {porciento1}% de {valor1} es {new Intl.NumberFormat('es-ES', { maximumFractionDigits: 4 }).format(resultado1)}
                </p>
              </div>
            </div>
          )}

          {/* Modo 2: X es qué % de Y? */}
          {modo === 'quePorcentaje' && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                <span className="text-primary-600 dark:text-primary-400">X</span> es qué % de{' '}
                <span className="text-primary-600 dark:text-primary-400">Y</span>?
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="valorX" className="calc-label">Valor X</label>
                  <input
                    id="valorX"
                    type="number"
                    className="calc-input"
                    value={valorX}
                    onChange={(e) => setValorX(e.target.value)}
                    placeholder="50"
                  />
                </div>
                <div>
                  <label htmlFor="valorY" className="calc-label">Valor Y</label>
                  <input
                    id="valorY"
                    type="number"
                    className="calc-input"
                    value={valorY}
                    onChange={(e) => setValorY(e.target.value)}
                    placeholder="200"
                  />
                </div>
              </div>
              <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                <p className="text-sm text-gray-500 dark:text-gray-400">Resultado</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(resultado2)}%
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {valorX} es el {new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(resultado2)}% de {valorY}
                </p>
              </div>
            </div>
          )}

          {/* Modo 3: Cambio porcentual */}
          {modo === 'cambio' && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Cambio porcentual de{' '}
                <span className="text-primary-600 dark:text-primary-400">X</span> a{' '}
                <span className="text-primary-600 dark:text-primary-400">Y</span>
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="valorDesde" className="calc-label">Valor inicial</label>
                  <input
                    id="valorDesde"
                    type="number"
                    className="calc-input"
                    value={valorDesde}
                    onChange={(e) => setValorDesde(e.target.value)}
                    placeholder="80"
                  />
                </div>
                <div>
                  <label htmlFor="valorHasta" className="calc-label">Valor final</label>
                  <input
                    id="valorHasta"
                    type="number"
                    className="calc-input"
                    value={valorHasta}
                    onChange={(e) => setValorHasta(e.target.value)}
                    placeholder="100"
                  />
                </div>
              </div>
              <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                <p className="text-sm text-gray-500 dark:text-gray-400">Resultado</p>
                <p className={`text-3xl font-bold ${resultado3 >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {resultado3 >= 0 ? '+' : ''}{new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(resultado3)}%
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {resultado3 >= 0 ? 'Aumento' : 'Disminución'} del{' '}
                  {new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(Math.abs(resultado3))}%
                </p>
              </div>
            </div>
          )}

          {/* Ad placeholder */}
          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>¿Cómo calcular porcentajes?</h2>
            <p>
              Un porcentaje es una forma de expresar una proporción como una fracción de 100.
              Por ejemplo, el 25% significa 25 de cada 100. Los porcentajes son fundamentales
              en finanzas, estadísticas, descuentos, impuestos y muchos otros ámbitos de la
              vida cotidiana.
            </p>

            <h3>Tres tipos de cálculos con porcentajes</h3>
            <ul>
              <li>
                <strong>¿Cuánto es X% de Y?</strong> — Ideal para calcular descuentos, propinas,
                impuestos o comisiones. La fórmula es: resultado = (X / 100) &times; Y.
              </li>
              <li>
                <strong>X es qué % de Y?</strong> — Útil para saber qué proporción representa
                una cantidad respecto al total. La fórmula es: porcentaje = (X / Y) &times; 100.
              </li>
              <li>
                <strong>Cambio porcentual de X a Y</strong> — Permite calcular aumentos o
                disminuciones porcentuales. La fórmula es: cambio = ((Y - X) / X) &times; 100.
              </li>
            </ul>

            <h3>Ejemplos prácticos</h3>
            <p>
              Si un artículo cuesta 80 &euro; y tiene un descuento del 20%, el descuento es de
              16 &euro; (el 20% de 80), y pagarás 64 &euro;. Si tu salario sube de 1.500 &euro; a
              1.650 &euro;, el aumento porcentual es del 10%.
            </p>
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
