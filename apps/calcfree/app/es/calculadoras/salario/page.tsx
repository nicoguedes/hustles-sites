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

type Frecuencia = 'hora' | 'diario' | 'semanal' | 'quincenal' | 'mensual' | 'anual';

const frecuencias: { key: Frecuencia; label: string; horasMultiplier: number }[] = [
  { key: 'hora', label: 'Por hora', horasMultiplier: 1 },
  { key: 'diario', label: 'Diario', horasMultiplier: 8 },
  { key: 'semanal', label: 'Semanal', horasMultiplier: 40 },
  { key: 'quincenal', label: 'Quincenal', horasMultiplier: 80 },
  { key: 'mensual', label: 'Mensual', horasMultiplier: 173.33 },
  { key: 'anual', label: 'Anual', horasMultiplier: 2080 },
];

function convertirSalario(monto: number, desde: Frecuencia): Record<Frecuencia, number> {
  const horasPorAno = 2080;
  const porHora = (() => {
    switch (desde) {
      case 'hora': return monto;
      case 'diario': return monto / 8;
      case 'semanal': return monto / 40;
      case 'quincenal': return monto / 80;
      case 'mensual': return monto / 173.33;
      case 'anual': return monto / horasPorAno;
    }
  })();

  return {
    hora: porHora,
    diario: porHora * 8,
    semanal: porHora * 40,
    quincenal: porHora * 80,
    mensual: porHora * 173.33,
    anual: porHora * horasPorAno,
  };
}

export default function CalculadoraSalarioPage() {
  const [monto, setMonto] = useState('2000');
  const [frecuencia, setFrecuencia] = useState<Frecuencia>('mensual');

  const montoNum = parseFloat(monto) || 0;
  const resultados = convertirSalario(montoNum, frecuencia);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Salario',
            url: 'https://calcfree.org/es/calculadoras/salario',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'es',
            description:
              'Convierte tu salario entre por hora, diario, semanal, quincenal, mensual y anual. Convertidor de sueldo gratis.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Salario
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Convierte tu sueldo entre diferentes frecuencias de pago: por hora, diario, semanal, quincenal, mensual y anual.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="monto" className="calc-label">
                  Monto (&euro;)
                </label>
                <input
                  id="monto"
                  type="number"
                  className="calc-input"
                  value={monto}
                  onChange={(e) => setMonto(e.target.value)}
                  min="0"
                  step="100"
                  placeholder="2000"
                />
              </div>
              <div>
                <label className="calc-label">Frecuencia de pago</label>
                <div className="grid grid-cols-3 gap-2">
                  {frecuencias.map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setFrecuencia(f.key)}
                      className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        frecuencia === f.key
                          ? 'bg-primary-50 ring-2 ring-primary-500 dark:bg-primary-900/20'
                          : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span
                        className={
                          frecuencia === f.key
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-gray-700 dark:text-gray-300'
                        }
                      >
                        {f.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Equivalencias salariales
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {frecuencias.map((f) => (
                <div
                  key={f.key}
                  className={`rounded-lg p-4 ${
                    f.key === frecuencia
                      ? 'bg-primary-50 ring-2 ring-primary-500 dark:bg-primary-900/20'
                      : 'bg-gray-50 dark:bg-gray-800/50'
                  }`}
                >
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {f.label}
                  </p>
                  <p
                    className={`text-xl font-bold ${
                      f.key === frecuencia
                        ? 'text-primary-600 dark:text-primary-400'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {formatEUR(resultados[f.key])}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Ad placeholder */}
          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>¿Cómo convertir tu salario?</h2>
            <p>
              Nuestra calculadora de salario te permite convertir tu sueldo entre distintas
              frecuencias de pago de manera instantánea. Es especialmente útil cuando necesitas
              comparar ofertas de trabajo que expresan el salario de formas diferentes, o cuando
              quieres saber cuánto ganas realmente por hora.
            </p>

            <h3>Base de cálculo</h3>
            <p>
              La conversión se basa en una jornada laboral estándar de 40 horas semanales
              (8 horas al día, 5 días a la semana), lo que equivale a 2.080 horas trabajadas
              al año y aproximadamente 173,33 horas al mes.
            </p>

            <h3>¿Por qué es importante conocer tu salario por hora?</h3>
            <p>
              Conocer tu salario por hora te ayuda a evaluar mejor el valor de tu tiempo. Te
              permite comparar diferentes ofertas laborales de manera justa, calcular si las
              horas extra compensan, y tomar decisiones financieras más informadas sobre
              cómo gastas tu tiempo.
            </p>

            <h3>Consideraciones importantes</h3>
            <ul>
              <li>
                <strong>Salario bruto vs. neto:</strong> esta calculadora muestra conversiones
                sobre el monto que introduzcas, sin tener en cuenta impuestos ni cotizaciones
                a la seguridad social.
              </li>
              <li>
                <strong>Pagas extra:</strong> en España, muchos convenios incluyen 14 pagas
                anuales en lugar de 12. Tenlo en cuenta al hacer tus cálculos.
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
