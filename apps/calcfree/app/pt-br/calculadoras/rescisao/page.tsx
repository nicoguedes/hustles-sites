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

function daysBetween(start: Date, end: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((end.getTime() - start.getTime()) / msPerDay);
}

function monthsBetween(start: Date, end: Date): number {
  return (
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth())
  );
}

type MotivoDesligamento =
  | 'sem_justa_causa'
  | 'pedido_demissao'
  | 'justa_causa';

type TipoAvisoPrevio = 'trabalhado' | 'indenizado' | 'nao_se_aplica';

interface RescisaoResult {
  label: string;
  value: number;
  applicable: boolean;
}

export default function RescisaoCalculatorPage() {
  const today = new Date().toISOString().split('T')[0];

  const [salario, setSalario] = useState<string>('3000');
  const [dataAdmissao, setDataAdmissao] = useState<string>('2022-01-10');
  const [dataDesligamento, setDataDesligamento] = useState<string>(today);
  const [motivo, setMotivo] = useState<MotivoDesligamento>('sem_justa_causa');
  const [avisoPrevio, setAvisoPrevio] = useState<TipoAvisoPrevio>('indenizado');
  const [saldoFGTS, setSaldoFGTS] = useState<string>('');

  const results = useMemo(() => {
    const sal = parseFloat(salario) || 0;
    if (sal <= 0) return null;

    const admissao = new Date(dataAdmissao + 'T00:00:00');
    const desligamento = new Date(dataDesligamento + 'T00:00:00');

    if (isNaN(admissao.getTime()) || isNaN(desligamento.getTime())) return null;
    if (desligamento <= admissao) return null;

    const totalDias = daysBetween(admissao, desligamento);
    const totalMeses = monthsBetween(admissao, desligamento);

    // Dias trabalhados no último mês
    const diaNoMes = desligamento.getDate();

    // Saldo de salário
    const saldoSalario = (sal / 30) * diaNoMes;

    // Meses trabalhados desde última férias (simplified: months mod 12)
    const mesesDesdeUltimaFerias = totalMeses % 12 || (totalMeses >= 12 ? 12 : totalMeses);

    // Férias proporcionais + 1/3
    const feriasProporcionais = (sal / 12) * mesesDesdeUltimaFerias;
    const tercoFerias = feriasProporcionais / 3;
    const feriasProporcionaisTotal = feriasProporcionais + tercoFerias;
    const feriasProporcionaisApplicable = motivo !== 'justa_causa';

    // Férias vencidas + 1/3 (if more than 12 months worked)
    const feriasVencidas = sal + sal / 3;
    const feriasVencidasApplicable =
      motivo !== 'justa_causa' && totalMeses >= 12;

    // 13º proporcional
    const mesesNoAno = desligamento.getMonth() + 1; // Jan=1
    const decimoTerceiro = (sal / 12) * mesesNoAno;
    const decimoTerceiroApplicable = motivo !== 'justa_causa';

    // Aviso prévio indenizado
    const anosCompletos = Math.floor(totalMeses / 12);
    const diasAviso = Math.min(30 + 3 * anosCompletos, 90);
    const valorAviso = (sal / 30) * diasAviso;
    const avisoApplicable =
      motivo === 'sem_justa_causa' && avisoPrevio === 'indenizado';

    // Multa 40% FGTS
    const fgtsInput = parseFloat(saldoFGTS);
    let saldoFGTSCalc: number;
    if (fgtsInput > 0) {
      saldoFGTSCalc = fgtsInput;
    } else {
      saldoFGTSCalc = 0.08 * sal * totalMeses;
    }
    const multaFGTS = saldoFGTSCalc * 0.4;
    const multaFGTSApplicable = motivo === 'sem_justa_causa';

    const items: RescisaoResult[] = [
      {
        label: 'Saldo de salário',
        value: saldoSalario,
        applicable: true,
      },
      {
        label: 'Férias proporcionais + 1/3',
        value: feriasProporcionaisTotal,
        applicable: feriasProporcionaisApplicable,
      },
      {
        label: 'Férias vencidas + 1/3',
        value: feriasVencidas,
        applicable: feriasVencidasApplicable,
      },
      {
        label: '13º salário proporcional',
        value: decimoTerceiro,
        applicable: decimoTerceiroApplicable,
      },
      {
        label: 'Aviso prévio indenizado',
        value: valorAviso,
        applicable: avisoApplicable,
      },
      {
        label: 'Multa de 40% do FGTS',
        value: multaFGTS,
        applicable: multaFGTSApplicable,
      },
    ];

    const total = items.reduce(
      (sum, item) => sum + (item.applicable ? item.value : 0),
      0
    );

    return { items, total, diasAviso, totalMeses };
  }, [salario, dataAdmissao, dataDesligamento, motivo, avisoPrevio, saldoFGTS]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Rescisão Trabalhista',
            url: 'https://calcfree.org/pt-br/calculadoras/rescisao',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'pt-BR',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculadora de Rescisão Trabalhista
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calcule o valor da sua rescisão trabalhista com saldo de salário,
          férias, 13º, aviso prévio e multa do FGTS.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="salario" className="calc-label">
                  Salário bruto mensal (R$)
                </label>
                <input
                  id="salario"
                  type="number"
                  className="calc-input"
                  value={salario}
                  onChange={(e) => setSalario(e.target.value)}
                  min="0"
                  step="100"
                />
              </div>
              <div>
                <label htmlFor="dataAdmissao" className="calc-label">
                  Data de admissão
                </label>
                <input
                  id="dataAdmissao"
                  type="date"
                  className="calc-input"
                  value={dataAdmissao}
                  onChange={(e) => setDataAdmissao(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="dataDesligamento" className="calc-label">
                  Data de desligamento
                </label>
                <input
                  id="dataDesligamento"
                  type="date"
                  className="calc-input"
                  value={dataDesligamento}
                  onChange={(e) => setDataDesligamento(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="motivo" className="calc-label">
                  Motivo do desligamento
                </label>
                <select
                  id="motivo"
                  className="calc-input"
                  value={motivo}
                  onChange={(e) =>
                    setMotivo(e.target.value as MotivoDesligamento)
                  }
                >
                  <option value="sem_justa_causa">
                    Demissão sem justa causa
                  </option>
                  <option value="pedido_demissao">Pedido de demissão</option>
                  <option value="justa_causa">Demissão por justa causa</option>
                </select>
              </div>
              <div>
                <label htmlFor="avisoPrevio" className="calc-label">
                  Aviso prévio
                </label>
                <select
                  id="avisoPrevio"
                  className="calc-input"
                  value={avisoPrevio}
                  onChange={(e) =>
                    setAvisoPrevio(e.target.value as TipoAvisoPrevio)
                  }
                >
                  <option value="trabalhado">Trabalhado</option>
                  <option value="indenizado">Indenizado</option>
                  <option value="nao_se_aplica">Não se aplica</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="saldoFGTS" className="calc-label">
                  Saldo de FGTS estimado (R$){' '}
                  <span className="text-gray-400">— opcional</span>
                </label>
                <input
                  id="saldoFGTS"
                  type="number"
                  className="calc-input"
                  value={saldoFGTS}
                  onChange={(e) => setSaldoFGTS(e.target.value)}
                  min="0"
                  step="100"
                  placeholder="Deixe vazio para estimativa automática"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          {results && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Detalhamento da Rescisão
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Verba
                      </th>
                      <th className="px-3 py-2 text-right font-medium text-gray-500 dark:text-gray-400">
                        Valor
                      </th>
                      <th className="px-3 py-2 text-center font-medium text-gray-500 dark:text-gray-400">
                        Situação
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.items.map((item) => (
                      <tr
                        key={item.label}
                        className={`border-b border-gray-100 dark:border-gray-800 ${
                          !item.applicable ? 'opacity-40' : ''
                        }`}
                      >
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-200">
                          {item.label}
                        </td>
                        <td className="px-3 py-2 text-right font-medium text-gray-900 dark:text-white">
                          {item.applicable ? formatBRL(item.value) : '—'}
                        </td>
                        <td className="px-3 py-2 text-center">
                          {item.applicable ? (
                            <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                              Aplicável
                            </span>
                          ) : (
                            <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-500">
                              Não se aplica
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-emerald-300 dark:border-emerald-700">
                      <td className="px-3 py-3 text-base font-bold text-gray-900 dark:text-white">
                        Total da rescisão
                      </td>
                      <td className="px-3 py-3 text-right text-xl font-bold text-emerald-600 dark:text-emerald-400">
                        {formatBRL(results.total)}
                      </td>
                      <td />
                    </tr>
                  </tfoot>
                </table>
              </div>

              {results.items[4].applicable && (
                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  Aviso prévio calculado: {results.diasAviso} dias (30 +
                  3 por ano trabalhado, máximo 90).
                </p>
              )}
            </div>
          )}

          <AdPlaceholder format="banner" />

          {/* SEO Content */}
          <div className="calc-card prose prose-sm max-w-none dark:prose-invert">
            <h2>O que é a Rescisão Trabalhista?</h2>
            <p>
              A rescisão trabalhista é o encerramento do contrato de trabalho
              entre empregado e empregador. Os valores devidos variam de acordo
              com o motivo do desligamento.
            </p>

            <h3>Demissão sem justa causa</h3>
            <p>
              Quando o empregador dispensa o funcionário sem motivo justificado.
              O trabalhador tem direito a todas as verbas rescisórias: saldo de
              salário, férias proporcionais e vencidas com 1/3 constitucional,
              13º salário proporcional, aviso prévio (trabalhado ou indenizado)
              e multa de 40% sobre o saldo do FGTS.
            </p>

            <h3>Pedido de demissão</h3>
            <p>
              Quando o próprio funcionário pede para sair. Nesse caso, ele tem
              direito a saldo de salário, férias proporcionais e vencidas com
              1/3 e 13º salário proporcional. Não há multa de 40% do FGTS nem
              aviso prévio indenizado pelo empregador.
            </p>

            <h3>Demissão por justa causa</h3>
            <p>
              Quando o empregador dispensa o funcionário por motivo grave
              previsto na CLT (artigo 482). O trabalhador recebe apenas o saldo
              de salário e férias vencidas (se houver). Perde o direito a férias
              proporcionais, 13º proporcional, aviso prévio e multa do FGTS.
            </p>

            <h3>Como funciona o aviso prévio?</h3>
            <p>
              Para demissão sem justa causa, o aviso prévio é de 30 dias
              acrescidos de 3 dias por ano de serviço, até o máximo de 90 dias.
              Pode ser trabalhado ou indenizado (pago em dinheiro).
            </p>

            <h3>Como é calculada a multa do FGTS?</h3>
            <p>
              Na demissão sem justa causa, o empregador deve pagar uma multa de
              40% sobre o saldo total do FGTS acumulado durante o contrato. Se
              você não souber o saldo exato, nossa calculadora estima com base
              em 8% do salário por mês trabalhado.
            </p>
          </div>
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}
