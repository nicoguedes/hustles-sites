'use client';

import { useState, useMemo, useEffect } from 'react';
import { MoneyInput } from '@hustles/ui';

function formatBRL(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }
function monthsBetween(start: Date, end: Date) { return (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()); }

/**
 * Months counted for férias/13º proporcionais (CLT): each full month, plus one more when the
 * remaining fraction is 15 days or more.
 */
function avosEntre(start: Date, end: Date): { completos: number; avos: number } {
  // `end` is inclusive (last day worked): count up to the following day.
  const fim = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
  let completos = monthsBetween(start, fim);
  if (new Date(start.getFullYear(), start.getMonth() + completos, start.getDate()) > fim) completos -= 1;
  completos = Math.max(completos, 0);
  const base = new Date(start.getFullYear(), start.getMonth() + completos, start.getDate());
  const diasRestantes = Math.round((fim.getTime() - base.getTime()) / 86400000);
  return { completos, avos: completos + (diasRestantes >= 15 ? 1 : 0) };
}

type MotivoDesligamento = 'sem_justa_causa' | 'pedido_demissao' | 'justa_causa';
type TipoAvisoPrevio = 'trabalhado' | 'indenizado' | 'nao_se_aplica';
interface RescisaoResult { label: string; value: number; applicable: boolean; }

export function Rescisao() {
  const [salario, setSalario] = useState(3000);
  const [dataAdmissao, setDataAdmissao] = useState('2022-01-10');
  // Default to today, set after mount (computing it during render caused a hydration mismatch).
  const [dataDesligamento, setDataDesligamento] = useState('');
  useEffect(() => {
    const now = new Date();
    setDataDesligamento((v) => v || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`);
  }, []);
  const [motivo, setMotivo] = useState<MotivoDesligamento>('sem_justa_causa');
  const [avisoPrevio, setAvisoPrevio] = useState<TipoAvisoPrevio>('indenizado');
  const [saldoFGTS, setSaldoFGTS] = useState(0);

  const results = useMemo(() => {
    if (salario <= 0) return null;
    const admissao = new Date(dataAdmissao + 'T00:00:00');
    const desligamento = new Date(dataDesligamento + 'T00:00:00');
    if (isNaN(admissao.getTime()) || isNaN(desligamento.getTime()) || desligamento <= admissao) return null;
    const { completos: totalMeses } = avosEntre(admissao, desligamento);
    // Days worked in the dismissal month (from admission day if hired that same month).
    const inicioMes = admissao.getFullYear() === desligamento.getFullYear() && admissao.getMonth() === desligamento.getMonth()
      ? admissao.getDate() : 1;
    const diasTrabalhadosNoMes = Math.min(desligamento.getDate() - inicioMes + 1, 30);
    const saldoSalario = (salario / 30) * diasTrabalhadosNoMes;
    // Férias: months of the current (incomplete) aquisitivo period, with the 15-day rule.
    // Previously, at exactly 12/24/... months it counted a full proportional period on top of
    // the férias vencidas (double counting).
    const anosCompletos = Math.floor(totalMeses / 12);
    const inicioPeriodo = new Date(admissao.getFullYear() + anosCompletos, admissao.getMonth(), admissao.getDate());
    const mesesPeriodoAtual = Math.min(avosEntre(inicioPeriodo, desligamento).avos, 12);
    const feriasProporcionais = (salario / 12) * (mesesPeriodoAtual % 12);
    const feriasProporcionaisTotal = feriasProporcionais + feriasProporcionais / 3;
    const feriasVencidas = salario + salario / 3;
    // 13º: months worked in the dismissal year (from admission if hired that year), 15-day rule.
    const inicioAno = admissao.getFullYear() === desligamento.getFullYear() ? admissao : new Date(desligamento.getFullYear(), 0, 1);
    const mesesNoAno = Math.min(avosEntre(inicioAno, desligamento).avos, 12);
    const decimoTerceiro = (salario / 12) * mesesNoAno;
    const diasAviso = Math.min(30 + 3 * anosCompletos, 90);
    const valorAviso = (salario / 30) * diasAviso;
    const saldoFGTSCalc = saldoFGTS > 0 ? saldoFGTS : 0.08 * salario * totalMeses;
    const multaFGTS = saldoFGTSCalc * 0.4;

    const items: RescisaoResult[] = [
      { label: 'Saldo de salário', value: saldoSalario, applicable: true },
      { label: 'Férias proporcionais + 1/3', value: feriasProporcionaisTotal, applicable: motivo !== 'justa_causa' },
      { label: 'Férias vencidas + 1/3', value: feriasVencidas, applicable: totalMeses >= 12 },
      { label: '13º salário proporcional', value: decimoTerceiro, applicable: motivo !== 'justa_causa' },
      { label: 'Aviso prévio indenizado', value: valorAviso, applicable: motivo === 'sem_justa_causa' && avisoPrevio === 'indenizado' },
      { label: 'Multa de 40% do FGTS', value: multaFGTS, applicable: motivo === 'sem_justa_causa' },
    ];
    const total = items.reduce((s, i) => s + (i.applicable ? i.value : 0), 0);
    return { items, total, diasAviso, totalMeses };
  }, [salario, dataAdmissao, dataDesligamento, motivo, avisoPrevio, saldoFGTS]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de Rescisão Trabalhista', url: 'https://calcfree.org/pt-br/rescisao', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calculadora de Rescisão Trabalhista</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Calcule o valor da sua rescisão trabalhista com saldo de salário, férias, 13º, aviso prévio e multa do FGTS.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2"><label htmlFor="salario" className="calc-label">Salário bruto mensal (R$)</label><MoneyInput id="salario" value={salario} onChange={setSalario} locale="pt-BR" className="calc-input" /></div>
              <div><label htmlFor="dataAdmissao" className="calc-label">Data de admissão</label><input id="dataAdmissao" type="date" className="calc-input" value={dataAdmissao} onChange={(e) => setDataAdmissao(e.target.value)} /></div>
              <div><label htmlFor="dataDesligamento" className="calc-label">Data de desligamento</label><input id="dataDesligamento" type="date" className="calc-input" value={dataDesligamento} onChange={(e) => setDataDesligamento(e.target.value)} /></div>
              <div><label htmlFor="motivo" className="calc-label">Motivo do desligamento</label><select id="motivo" className="calc-input" value={motivo} onChange={(e) => setMotivo(e.target.value as MotivoDesligamento)}><option value="sem_justa_causa">Demissão sem justa causa</option><option value="pedido_demissao">Pedido de demissão</option><option value="justa_causa">Demissão por justa causa</option></select></div>
              <div><label htmlFor="avisoPrevio" className="calc-label">Aviso prévio</label><select id="avisoPrevio" className="calc-input" value={avisoPrevio} onChange={(e) => setAvisoPrevio(e.target.value as TipoAvisoPrevio)}><option value="trabalhado">Trabalhado</option><option value="indenizado">Indenizado</option><option value="nao_se_aplica">Não se aplica</option></select></div>
              <div className="sm:col-span-2"><label htmlFor="saldoFGTS" className="calc-label">Saldo de FGTS estimado (R$) <span className="text-gray-400">-- opcional</span></label><MoneyInput id="saldoFGTS" value={saldoFGTS} onChange={setSaldoFGTS} locale="pt-BR" className="calc-input" placeholder="Deixe vazio para estimativa automática" /></div>
            </div>
          </div>
          {results && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Detalhamento da Rescisão</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-gray-200 dark:border-gray-700"><th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Verba</th><th className="px-3 py-2 text-right font-medium text-gray-500 dark:text-gray-400">Valor</th><th className="px-3 py-2 text-center font-medium text-gray-500 dark:text-gray-400">Situação</th></tr></thead>
                  <tbody>
                    {results.items.map((item) => (
                      <tr key={item.label} className={`border-b border-gray-100 dark:border-gray-800 ${!item.applicable ? 'opacity-40' : ''}`}>
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-200">{item.label}</td>
                        <td className="px-3 py-2 text-right font-medium text-gray-900 dark:text-white">{item.applicable ? formatBRL(item.value) : '—'}</td>
                        <td className="px-3 py-2 text-center">{item.applicable ? <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Aplicável</span> : <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-500">Não se aplica</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot><tr className="border-t-2 border-emerald-300 dark:border-emerald-700"><td className="px-3 py-3 text-base font-bold text-gray-900 dark:text-white">Total da rescisão</td><td className="px-3 py-3 text-right text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatBRL(results.total)}</td><td /></tr></tfoot>
                </table>
              </div>
            </div>
          )}
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}
