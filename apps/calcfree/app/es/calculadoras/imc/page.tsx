'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

type UnidadPeso = 'kg' | 'lbs';
type UnidadAltura = 'cm' | 'ft';

interface CategoriaIMC {
  nombre: string;
  rango: string;
  color: string;
  bgColor: string;
}

const categorias: CategoriaIMC[] = [
  { nombre: 'Bajo peso', rango: '< 18,5', color: 'text-blue-600 dark:text-blue-400', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  { nombre: 'Normal', rango: '18,5 – 24,9', color: 'text-green-600 dark:text-green-400', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  { nombre: 'Sobrepeso', rango: '25 – 29,9', color: 'text-yellow-600 dark:text-yellow-400', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' },
  { nombre: 'Obesidad grado I', rango: '30 – 34,9', color: 'text-orange-600 dark:text-orange-400', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  { nombre: 'Obesidad grado II', rango: '35 – 39,9', color: 'text-red-500 dark:text-red-400', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  { nombre: 'Obesidad grado III', rango: '≥ 40', color: 'text-red-700 dark:text-red-300', bgColor: 'bg-red-200 dark:bg-red-900/40' },
];

function obtenerCategoria(imc: number): CategoriaIMC {
  if (imc < 18.5) return categorias[0];
  if (imc < 25) return categorias[1];
  if (imc < 30) return categorias[2];
  if (imc < 35) return categorias[3];
  if (imc < 40) return categorias[4];
  return categorias[5];
}

export default function CalculadoraIMCPage() {
  const [peso, setPeso] = useState('70');
  const [altura, setAltura] = useState('170');
  const [unidadPeso, setUnidadPeso] = useState<UnidadPeso>('kg');
  const [unidadAltura, setUnidadAltura] = useState<UnidadAltura>('cm');
  const [pies, setPies] = useState('5');
  const [pulgadas, setPulgadas] = useState('7');

  const pesoKg = unidadPeso === 'kg' ? parseFloat(peso) || 0 : (parseFloat(peso) || 0) * 0.453592;
  const alturaM = (() => {
    if (unidadAltura === 'cm') return (parseFloat(altura) || 0) / 100;
    const totalPulgadas = (parseFloat(pies) || 0) * 12 + (parseFloat(pulgadas) || 0);
    return totalPulgadas * 0.0254;
  })();

  const imc = alturaM > 0 ? pesoKg / (alturaM * alturaM) : 0;
  const categoria = obtenerCategoria(imc);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de IMC',
            url: 'https://calcfree.org/es/calculadoras/imc',
            applicationCategory: 'HealthApplication',
            operatingSystem: 'Any',
            inLanguage: 'es',
            description:
              'Calcula tu Índice de Masa Corporal (IMC) de forma gratuita. Descubre si tu peso está en el rango saludable.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de IMC
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calcula tu Índice de Masa Corporal y descubre en qué categoría se encuentra tu peso.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="peso" className="calc-label mb-0">
                    Peso
                  </label>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setUnidadPeso('kg')}
                      className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                        unidadPeso === 'kg'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      kg
                    </button>
                    <button
                      onClick={() => setUnidadPeso('lbs')}
                      className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                        unidadPeso === 'lbs'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      lbs
                    </button>
                  </div>
                </div>
                <input
                  id="peso"
                  type="number"
                  className="calc-input"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  min="0"
                  step="1"
                  placeholder={unidadPeso === 'kg' ? '70' : '154'}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="calc-label mb-0">Altura</label>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setUnidadAltura('cm')}
                      className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                        unidadAltura === 'cm'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      cm
                    </button>
                    <button
                      onClick={() => setUnidadAltura('ft')}
                      className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                        unidadAltura === 'ft'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      pies
                    </button>
                  </div>
                </div>
                {unidadAltura === 'cm' ? (
                  <input
                    id="altura"
                    type="number"
                    className="calc-input"
                    value={altura}
                    onChange={(e) => setAltura(e.target.value)}
                    min="0"
                    step="1"
                    placeholder="170"
                  />
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      className="calc-input"
                      value={pies}
                      onChange={(e) => setPies(e.target.value)}
                      min="0"
                      placeholder="5"
                    />
                    <input
                      type="number"
                      className="calc-input"
                      value={pulgadas}
                      onChange={(e) => setPulgadas(e.target.value)}
                      min="0"
                      max="11"
                      placeholder="7"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Tu IMC
            </h2>

            {imc > 0 && (
              <>
                <div className="mb-6 text-center">
                  <p className={`text-5xl font-bold ${categoria.color}`}>
                    {imc.toFixed(1)}
                  </p>
                  <p className={`mt-2 text-lg font-semibold ${categoria.color}`}>
                    {categoria.nombre}
                  </p>
                </div>

                {/* Category scale */}
                <div className="space-y-2">
                  {categorias.map((cat) => {
                    const esActual = cat.nombre === categoria.nombre;
                    return (
                      <div
                        key={cat.nombre}
                        className={`flex items-center justify-between rounded-lg px-4 py-2 transition-all ${
                          esActual ? `${cat.bgColor} ring-2 ring-current ${cat.color}` : 'bg-gray-50 dark:bg-gray-800/50'
                        }`}
                      >
                        <span className={`text-sm font-medium ${esActual ? cat.color : 'text-gray-700 dark:text-gray-300'}`}>
                          {cat.nombre}
                        </span>
                        <span className={`text-sm ${esActual ? cat.color : 'text-gray-500 dark:text-gray-400'}`}>
                          IMC {cat.rango}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Ad placeholder */}
          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>¿Qué es el Índice de Masa Corporal (IMC)?</h2>
            <p>
              El Índice de Masa Corporal (IMC) es una medida que relaciona el peso con la
              estatura de una persona. Se utiliza ampliamente como un indicador general del
              estado nutricional y para identificar posibles riesgos para la salud asociados
              con el peso corporal.
            </p>

            <h3>¿Cómo se calcula el IMC?</h3>
            <p>
              La fórmula del IMC es sencilla: <strong>IMC = peso (kg) / altura (m)&sup2;</strong>.
              Por ejemplo, una persona que pesa 70 kg y mide 1,70 m tiene un IMC de 24,2,
              lo que se considera un peso normal.
            </p>

            <h3>Categorías del IMC según la OMS</h3>
            <ul>
              <li><strong>Bajo peso:</strong> IMC inferior a 18,5</li>
              <li><strong>Peso normal:</strong> IMC entre 18,5 y 24,9</li>
              <li><strong>Sobrepeso:</strong> IMC entre 25 y 29,9</li>
              <li><strong>Obesidad grado I:</strong> IMC entre 30 y 34,9</li>
              <li><strong>Obesidad grado II:</strong> IMC entre 35 y 39,9</li>
              <li><strong>Obesidad grado III:</strong> IMC de 40 o superior</li>
            </ul>

            <h3>Limitaciones del IMC</h3>
            <p>
              El IMC es un indicador útil pero tiene limitaciones. No distingue entre masa
              muscular y grasa corporal, por lo que personas muy musculosas pueden tener un
              IMC alto sin tener exceso de grasa. Tampoco tiene en cuenta la distribución de
              la grasa corporal, la edad ni el sexo. Para una evaluación completa de tu salud,
              consulta siempre con un profesional médico.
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
