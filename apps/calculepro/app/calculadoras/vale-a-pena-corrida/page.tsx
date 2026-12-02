'use client';

import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { createWorker, type Worker } from 'tesseract.js';
import { MoneyInput } from '@hustles/ui';
import { FUEL_DEFAULTS, FUEL_PERIOD_LABEL } from '@/app/data/fuel';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const fmtKm = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 3 }).format(v);

type Combustivel = 'gasolina' | 'etanol' | 'gnv';

const STORAGE_KEY = 'calculepro-motorista-config';

interface MotoristaConfig {
  combustivel: Combustivel;
  precoCombustivel: number;
  consumoKm: number;
  seguro: number;
  manutencao: number;
  parcela: number;
  ipva: number;
  depreciacao: number;
  kmDia: number;
  diasMes: number;
  metaHora: number;
}

function loadConfig(): Partial<MotoristaConfig> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function saveConfig(config: MotoristaConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {}
}

interface OcrResult {
  valor: number | null;
  distancia: number | null;
  tempo: number | null;
  distanciaAtePassageiro: number | null;
}

function parseScreenshot(text: string): OcrResult {
  const result: OcrResult = { valor: null, distancia: null, tempo: null, distanciaAtePassageiro: null };

  // Extrair valor: R$ XX,XX — pega o maior valor (preço da corrida, não distância)
  const valorMatches = text.match(/R\$\s*([\d]+[.,][\d]{2})/g);
  if (valorMatches) {
    const valores = valorMatches.map(m => {
      const num = m.replace(/R\$\s*/, '').replace(',', '.');
      return parseFloat(num);
    });
    // O preço da corrida costuma ser o maior valor em R$
    result.valor = Math.max(...valores);
  }

  // Extrair blocos "A X minutos (Y km)" ou "A X minutos (Y m)"
  // Padrão Uber: "A 2 minutos (450 m)" e "A 9 minutos (2,6 km)"
  const blocoRegex = /[Aa]\s*(\d+)\s*min(?:utos?)?\s*\((\d+[.,]?\d*)\s*(km|m)\)/g;
  const blocos: { tempo: number; distancia: number }[] = [];
  let match;
  while ((match = blocoRegex.exec(text)) !== null) {
    const tempo = parseInt(match[1]);
    let dist = parseFloat(match[2].replace(',', '.'));
    if (match[3] === 'm') dist = dist / 1000; // converter metros para km
    blocos.push({ tempo, distancia: dist });
  }

  if (blocos.length >= 2) {
    // Primeiro bloco = até o passageiro, segundo = corrida
    result.distanciaAtePassageiro = blocos[0].distancia;
    result.distancia = blocos[1].distancia;
    result.tempo = blocos[1].tempo;
  } else if (blocos.length === 1) {
    result.distancia = blocos[0].distancia;
    result.tempo = blocos[0].tempo;
  }

  // Fallback: procurar distância isolada tipo "2,6 km" ou "8 km"
  if (result.distancia === null) {
    const distMatch = text.match(/(\d+[.,]?\d*)\s*km/i);
    if (distMatch) {
      result.distancia = parseFloat(distMatch[1].replace(',', '.'));
    }
  }

  // Fallback: procurar tempo isolado tipo "9 min" ou "15 minutos"
  if (result.tempo === null) {
    const tempoMatch = text.match(/(\d+)\s*min(?:utos?)?/i);
    if (tempoMatch) {
      result.tempo = parseInt(tempoMatch[1]);
    }
  }

  return result;
}

export default function ValeAPenaCorridaPage() {
  // Veículo
  const [combustivel, setCombustivel] = useState<Combustivel>('gasolina');
  const [precoCombustivel, setPrecoCombustivel] = useState(FUEL_DEFAULTS.gasolina);
  const [consumoKm, setConsumoKm] = useState(12);

  // Custos fixos mensais
  const [seguro, setSeguro] = useState(250);
  const [manutencao, setManutencao] = useState(300);
  const [parcela, setParcela] = useState(0);
  const [ipva, setIpva] = useState(200);
  const [depreciacao, setDepreciacao] = useState(400);

  // Operação (para diluir custos fixos)
  const [kmDia, setKmDia] = useState(200);
  const [diasMes, setDiasMes] = useState(25);

  // Meta de ganho por hora
  const [metaHora, setMetaHora] = useState(25);

  // Dados da corrida (string state para permitir campo vazio ao digitar)
  const [valorCorridaStr, setValorCorridaStr] = useState('15,00');
  const [distanciaCorridaStr, setDistanciaCorridaStr] = useState('8');
  const [tempoCorridaStr, setTempoCorridaStr] = useState('20');
  const [distanciaAtePassageiroStr, setDistanciaAtePassageiroStr] = useState('2');

  const valorCorrida = parseFloat(valorCorridaStr.replace(',', '.')) || 0;
  const distanciaCorrida = parseFloat(distanciaCorridaStr.replace(',', '.')) || 0;
  const tempoCorrida = parseFloat(tempoCorridaStr.replace(',', '.')) || 0;
  const distanciaAtePassageiro = parseFloat(distanciaAtePassageiroStr.replace(',', '.')) || 0;

  // Setters para uso pelo OCR
  const setValorCorrida = (v: number) => setValorCorridaStr(v.toFixed(2).replace('.', ','));
  const setDistanciaCorrida = (v: number) => setDistanciaCorridaStr(String(v).replace('.', ','));
  const setTempoCorrida = (v: number) => setTempoCorridaStr(String(v));
  const setDistanciaAtePassageiro = (v: number) => setDistanciaAtePassageiroStr(String(v).replace('.', ','));

  // Carregar config salva
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const saved = loadConfig();
    if (saved.combustivel) setCombustivel(saved.combustivel);
    if (saved.precoCombustivel != null) setPrecoCombustivel(saved.precoCombustivel);
    if (saved.consumoKm != null) setConsumoKm(saved.consumoKm);
    if (saved.seguro != null) setSeguro(saved.seguro);
    if (saved.manutencao != null) setManutencao(saved.manutencao);
    if (saved.parcela != null) setParcela(saved.parcela);
    if (saved.ipva != null) setIpva(saved.ipva);
    if (saved.depreciacao != null) setDepreciacao(saved.depreciacao);
    if (saved.kmDia != null) setKmDia(saved.kmDia);
    if (saved.diasMes != null) setDiasMes(saved.diasMes);
    if (saved.metaHora != null) setMetaHora(saved.metaHora);
    setLoaded(true);
  }, []);

  // Salvar config quando mudar
  useEffect(() => {
    if (!loaded) return;
    saveConfig({ combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, kmDia, diasMes, metaHora });
  }, [loaded, combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, kmDia, diasMes, metaHora]);

  // OCR
  const [ocrStatus, setOcrStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrPreview, setOcrPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const workerRef = useRef<Worker | null>(null);

  const processImage = useCallback(async (file: File) => {
    setOcrStatus('loading');
    setOcrProgress(0);
    setOcrPreview(URL.createObjectURL(file));

    try {
      if (!workerRef.current) {
        workerRef.current = await createWorker('por', undefined, {
          logger: (m: { status: string; progress: number }) => {
            if (m.status === 'recognizing text') {
              setOcrProgress(Math.round(m.progress * 100));
            }
          },
        });
      }
      const { data: { text } } = await workerRef.current.recognize(file);

      const parsed = parseScreenshot(text);

      if (parsed.valor !== null) setValorCorrida(parsed.valor);
      if (parsed.distancia !== null) setDistanciaCorrida(parsed.distancia);
      if (parsed.tempo !== null) setTempoCorrida(parsed.tempo);
      if (parsed.distanciaAtePassageiro !== null) setDistanciaAtePassageiro(parsed.distanciaAtePassageiro);

      setOcrStatus('done');
    } catch {
      setOcrStatus('error');
    }
  }, []);

  // Cleanup worker on unmount
  useEffect(() => {
    return () => { workerRef.current?.terminate(); };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImage(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) processImage(file);
  };

  const resultado = useMemo(() => {
    const kmMes = kmDia * diasMes;

    // Custo combustível por km
    const custoCombustivelKm = consumoKm > 0 ? precoCombustivel / consumoKm : 0;

    // Custos fixos mensais totais
    const custosFixosMes = seguro + manutencao + parcela + ipva + depreciacao;
    const custoFixoKm = kmMes > 0 ? custosFixosMes / kmMes : 0;

    // Custo total por km
    const custoTotalKm = custoCombustivelKm + custoFixoKm;

    // Cálculo da corrida
    const distanciaTotal = distanciaCorrida + distanciaAtePassageiro;
    const custoCorrida = custoTotalKm * distanciaTotal;
    const lucroCorrida = valorCorrida - custoCorrida;

    // Tempo total (incluindo espera/deslocamento até o passageiro — estima 1 min por km)
    const tempoDeslocamento = distanciaAtePassageiro * 2; // ~2 min/km em cidade
    const tempoTotal = tempoCorrida + tempoDeslocamento;

    // Ganho por hora
    const ganhoPorHora = tempoTotal > 0 ? (lucroCorrida / tempoTotal) * 60 : 0;

    // Ganho por km
    const ganhoPorKm = distanciaTotal > 0 ? lucroCorrida / distanciaTotal : 0;

    // Valor por km que o app paga
    const valorPorKm = distanciaCorrida > 0 ? valorCorrida / distanciaCorrida : 0;

    // Percentual de custo
    const pctCusto = valorCorrida > 0 ? (custoCorrida / valorCorrida) * 100 : 0;

    // Veredicto
    const valeAPena = lucroCorrida > 0 && ganhoPorHora >= metaHora;
    const lucrativo = lucroCorrida > 0;

    // Valor mínimo que a corrida deveria pagar
    const valorMinimo = custoCorrida + (metaHora * tempoTotal) / 60;

    return {
      custoTotalKm,
      custoCombustivelKm,
      custoFixoKm,
      distanciaTotal,
      custoCorrida,
      lucroCorrida,
      tempoTotal,
      ganhoPorHora,
      ganhoPorKm,
      valorPorKm,
      pctCusto,
      valeAPena,
      lucrativo,
      valorMinimo,
    };
  }, [combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, kmDia, diasMes, metaHora, valorCorrida, distanciaCorrida, tempoCorrida, distanciaAtePassageiro]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Vale a Pena essa Corrida? - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/vale-a-pena-corrida',
            description: 'Descubra se vale a pena aceitar uma corrida no Uber, 99 ou iFood.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Como saber se uma corrida de Uber vale a pena?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Compare o valor oferecido pelo app com o custo real da corrida, que inclui combustível, desgaste do veículo e o tempo gasto (inclusive o deslocamento até o passageiro). Se o lucro por hora ficar abaixo de R$ 20-25, geralmente a corrida não compensa.',
                },
              },
              {
                '@type': 'Question',
                name: 'Devo considerar a distância até o passageiro no cálculo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim, obrigatoriamente. Os quilômetros rodados até o passageiro têm custo de combustível e desgaste, mas você não recebe nada por eles. Quanto maior a distância até o passageiro, pior a corrida. Evite aceitar corridas com mais de 5 km de deslocamento até o embarque.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o valor mínimo por km para aceitar uma corrida?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O valor mínimo por km depende do seu custo total por km (combustível + custos fixos diluídos). Em média, o custo fica entre R$ 0,70 e R$ 1,20/km. Para ter lucro, o app precisa pagar acima desse valor, considerando também a distância até o passageiro.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como aumentar o lucro como motorista de aplicativo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Trabalhe em horários de pico (manhã, fim de tarde e madrugadas de fim de semana), fique em regiões com alta demanda, recuse corridas com grande deslocamento até o passageiro e conheça seu custo por km para tomar decisões rápidas. Use ferramentas de cálculo para avaliar cada corrida.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Vale a Pena essa Corrida?
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Coloque os dados da corrida e descubra se vale a pena aceitar.
            Considera combustível, desgaste do carro e seu tempo.
          </p>
        </div>

        {/* Upload de Print */}
        <div
          className={`rounded-2xl border-2 border-dashed p-6 mb-6 text-center transition-colors ${
            ocrStatus === 'loading'
              ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-950'
              : ocrStatus === 'done'
                ? 'border-green-400 bg-green-50 dark:bg-green-950'
                : ocrStatus === 'error'
                  ? 'border-red-400 bg-red-50 dark:bg-red-950'
                  : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          {ocrStatus === 'idle' && (
            <>
              <svg className="w-10 h-10 mx-auto text-gray-400 dark:text-gray-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
              </svg>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Tire um print da corrida ou arraste aqui
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Funciona com Uber, 99 e outros apps. Tudo processado no seu celular, sem enviar dados.
              </p>
            </>
          )}

          {ocrStatus === 'loading' && (
            <div>
              <div className="w-12 h-12 mx-auto mb-3 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
              <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
                Lendo imagem... {ocrProgress}%
              </p>
              <div className="w-48 mx-auto mt-2 h-2 bg-indigo-200 dark:bg-indigo-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                  style={{ width: `${ocrProgress}%` }}
                />
              </div>
            </div>
          )}

          {ocrStatus === 'done' && (
            <div className="flex items-center justify-center gap-3">
              {ocrPreview && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ocrPreview} alt="Print da corrida" className="w-16 h-28 object-cover rounded-lg border border-green-300" />
              )}
              <div className="text-left">
                <p className="text-sm font-medium text-green-700 dark:text-green-300">
                  Dados preenchidos automaticamente!
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Confira os valores abaixo e ajuste se necessário. Toque para enviar outro print.
                </p>
              </div>
            </div>
          )}

          {ocrStatus === 'error' && (
            <>
              <p className="text-sm font-medium text-red-700 dark:text-red-300">
                Não consegui ler a imagem. Tente outro print.
              </p>
              <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                Dica: use um print com boa resolução e texto legível.
              </p>
            </>
          )}
        </div>

        {/* Dados da Corrida — PRIMEIRO, é o que o motorista quer usar rápido */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Dados da Corrida
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Valor da corrida (R$)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={valorCorridaStr}
                onChange={(e) => setValorCorridaStr(e.target.value.replace(/[^0-9.,]/g, ''))}
                placeholder="0,00"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Distância (km)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={distanciaCorridaStr}
                onChange={(e) => setDistanciaCorridaStr(e.target.value.replace(/[^0-9.,]/g, ''))}
                placeholder="0"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tempo estimado (min)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={tempoCorridaStr}
                onChange={(e) => setTempoCorridaStr(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="0"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Km até o passageiro
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={distanciaAtePassageiroStr}
                onChange={(e) => setDistanciaAtePassageiroStr(e.target.value.replace(/[^0-9.,]/g, ''))}
                placeholder="0"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Veredicto */}
        <div className={`rounded-2xl p-6 mb-6 border-2 ${
          resultado.valeAPena
            ? 'bg-green-50 dark:bg-green-950 border-green-300 dark:border-green-800'
            : resultado.lucrativo
              ? 'bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-800'
              : 'bg-red-50 dark:bg-red-950 border-red-300 dark:border-red-800'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shrink-0 ${
              resultado.valeAPena
                ? 'bg-green-200 dark:bg-green-900'
                : resultado.lucrativo
                  ? 'bg-amber-200 dark:bg-amber-900'
                  : 'bg-red-200 dark:bg-red-900'
            }`}>
              {resultado.valeAPena ? '✅' : resultado.lucrativo ? '⚠️' : '❌'}
            </div>
            <div>
              <h3 className={`text-xl font-bold ${
                resultado.valeAPena
                  ? 'text-green-800 dark:text-green-200'
                  : resultado.lucrativo
                    ? 'text-amber-800 dark:text-amber-200'
                    : 'text-red-800 dark:text-red-200'
              }`}>
                {resultado.valeAPena
                  ? 'Vale a pena! Aceite essa corrida.'
                  : resultado.lucrativo
                    ? 'Dá lucro, mas abaixo da sua meta.'
                    : 'Não vale a pena. Recuse essa corrida.'}
              </h3>
              <p className={`text-sm mt-1 ${
                resultado.valeAPena
                  ? 'text-green-700 dark:text-green-300'
                  : resultado.lucrativo
                    ? 'text-amber-700 dark:text-amber-300'
                    : 'text-red-700 dark:text-red-300'
              }`}>
                {resultado.lucrativo
                  ? `Lucro de ${fmt(resultado.lucroCorrida)} · ${fmt(resultado.ganhoPorHora)}/hora`
                  : `Prejuízo de ${fmt(Math.abs(resultado.lucroCorrida))} · Valor mínimo: ${fmt(resultado.valorMinimo)}`}
              </p>
            </div>
          </div>
        </div>

        {/* Detalhamento */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Lucro da corrida</p>
            <p className={`text-xl font-bold ${resultado.lucroCorrida >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {fmt(resultado.lucroCorrida)}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Ganho por hora</p>
            <p className={`text-xl font-bold ${resultado.ganhoPorHora >= metaHora ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {fmt(resultado.ganhoPorHora)}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Custo da corrida</p>
            <p className="text-xl font-bold text-red-600 dark:text-red-400">{fmt(resultado.custoCorrida)}</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Custo sobre valor</p>
            <p className="text-xl font-bold text-amber-600 dark:text-amber-400">{resultado.pctCusto.toFixed(0)}%</p>
          </div>
        </div>

        {/* Breakdown da corrida */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Detalhamento da Corrida</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Distância da corrida</span>
              <span className="font-medium text-gray-900 dark:text-white">{distanciaCorrida} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Distância até o passageiro</span>
              <span className="font-medium text-gray-900 dark:text-white">{distanciaAtePassageiro} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-gray-900 dark:text-white">Distância total (ida até passageiro + corrida)</span>
              <span className="text-gray-900 dark:text-white">{resultado.distanciaTotal} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Tempo da corrida</span>
              <span className="font-medium text-gray-900 dark:text-white">{tempoCorrida} min</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-gray-900 dark:text-white">Tempo total estimado (com deslocamento)</span>
              <span className="text-gray-900 dark:text-white">{resultado.tempoTotal} min</span>
            </div>

            <div className="h-2" />

            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-green-600 dark:text-green-400">Valor pago pelo app</span>
              <span className="text-green-600 dark:text-green-400">{fmt(valorCorrida)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) Combustível ({fmtKm(resultado.custoCombustivelKm)}/km × {resultado.distanciaTotal} km)</span>
              <span className="text-red-500">{fmt(resultado.custoCombustivelKm * resultado.distanciaTotal)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) Desgaste/custos fixos ({fmtKm(resultado.custoFixoKm)}/km × {resultado.distanciaTotal} km)</span>
              <span className="text-red-500">{fmt(resultado.custoFixoKm * resultado.distanciaTotal)}</span>
            </div>
            <div className="flex justify-between py-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl px-4 mt-2">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">Lucro da corrida</span>
              <span className={`font-bold text-base ${resultado.lucroCorrida >= 0 ? 'text-indigo-700 dark:text-indigo-300' : 'text-red-600 dark:text-red-400'}`}>
                {fmt(resultado.lucroCorrida)}
              </span>
            </div>
          </div>

          {!resultado.lucrativo && (
            <div className="mt-4 p-3 bg-red-50 dark:bg-red-950 rounded-xl">
              <p className="text-xs text-red-700 dark:text-red-300">
                <strong>Prejuízo!</strong> Essa corrida custa mais do que paga. O app deveria pagar pelo menos{' '}
                <strong>{fmt(resultado.valorMinimo)}</strong> para valer a pena com sua meta de {fmt(metaHora)}/hora.
              </p>
            </div>
          )}
          {resultado.lucrativo && !resultado.valeAPena && (
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950 rounded-xl">
              <p className="text-xs text-amber-700 dark:text-amber-300">
                <strong>Abaixo da meta.</strong> Você ganha {fmt(resultado.ganhoPorHora)}/hora, mas sua meta é {fmt(metaHora)}/hora.
                Para atingir a meta, o app deveria pagar pelo menos <strong>{fmt(resultado.valorMinimo)}</strong>.
              </p>
            </div>
          )}
          {resultado.valeAPena && (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-950 rounded-xl">
              <p className="text-xs text-green-700 dark:text-green-300">
                <strong>Boa corrida!</strong> Você ganha {fmt(resultado.ganhoPorHora)}/hora, acima da sua meta de {fmt(metaHora)}/hora.
                Lucro de {fmt(resultado.lucroCorrida)} em {resultado.tempoTotal} minutos.
              </p>
            </div>
          )}
        </div>

        {/* Referência rápida */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Referência Rápida</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Seu custo por km</p>
              <p className="text-lg font-bold text-red-600 dark:text-red-400">{fmtKm(resultado.custoTotalKm)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">App paga por km</p>
              <p className={`text-lg font-bold ${resultado.valorPorKm > resultado.custoTotalKm ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {fmtKm(resultado.valorPorKm)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Valor mínimo da corrida</p>
              <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{fmt(resultado.valorMinimo)}</p>
            </div>
          </div>
        </div>

        {/* Configurações do veículo — colapsável */}
        <details className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 mb-6 group">
          <summary className="p-6 cursor-pointer list-none flex items-center justify-between">
            <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Configurar Veículo e Custos
            </h2>
            <svg className="w-5 h-5 text-gray-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>

          <div className="px-6 pb-6 space-y-6">
            {/* Combustível */}
            <div>
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Combustível</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tipo</label>
                  <div className="flex gap-2">
                    {(['gasolina', 'etanol', 'gnv'] as Combustivel[]).map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setCombustivel(c);
                          if (c === 'gasolina') { setPrecoCombustivel(FUEL_DEFAULTS.gasolina); setConsumoKm(12); }
                          if (c === 'etanol') { setPrecoCombustivel(FUEL_DEFAULTS.etanol); setConsumoKm(8); }
                          if (c === 'gnv') { setPrecoCombustivel(FUEL_DEFAULTS.gnv); setConsumoKm(14); }
                        }}
                        className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all capitalize ${
                          combustivel === c
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {c === 'gnv' ? 'GNV' : c.charAt(0).toUpperCase() + c.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Preço do {combustivel === 'gnv' ? 'm³' : 'litro'} (R$)
                  </label>
                  <input
                    type="number"
                    step={0.01}
                    min={0}
                    value={precoCombustivel}
                    onChange={(e) => setPrecoCombustivel(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Consumo (km/{combustivel === 'gnv' ? 'm³' : 'litro'})
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    min={1}
                    value={consumoKm}
                    onChange={(e) => setConsumoKm(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Custos fixos */}
            <div>
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Custos Fixos Mensais</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Seguro</label>
                  <MoneyInput value={seguro} onChange={setSeguro} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Manutenção</label>
                  <MoneyInput value={manutencao} onChange={setManutencao} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Parcela carro</label>
                  <MoneyInput value={parcela} onChange={setParcela} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">IPVA (mensal)</label>
                  <MoneyInput value={ipva} onChange={setIpva} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Depreciação</label>
                  <MoneyInput value={depreciacao} onChange={setDepreciacao} locale="pt-BR" className={inputClass} />
                </div>
              </div>
            </div>

            {/* Operação */}
            <div>
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Operação (para diluir custos fixos)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Km rodados por dia</label>
                  <input type="number" min={0} max={600} value={kmDia} onChange={(e) => setKmDia(Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Dias trabalhados no mês</label>
                  <input type="number" min={1} max={31} value={diasMes} onChange={(e) => setDiasMes(Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Meta de ganho por hora</label>
                  <MoneyInput value={metaHora} onChange={setMetaHora} locale="pt-BR" className={inputClass} />
                </div>
              </div>
            </div>
          </div>
        </details>

        {/* Link para calculadora completa */}
        <div className="text-center mb-10">
          <a
            href="/calculadoras/custo-km-motorista"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Quer uma análise completa? Use a Calculadora de Custo por Km
          </a>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como saber se uma corrida vale a pena?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Para saber se uma corrida compensa, você precisa comparar o valor que o aplicativo está pagando
            com o custo real de fazer aquela corrida. O custo não é só a gasolina — inclui desgaste do carro,
            manutenção, seguro, IPVA e depreciação.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">O que considerar antes de aceitar</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Distância até o passageiro:</strong> Km rodados sem ganhar nada. Quanto mais longe, pior a corrida</li>
            <li><strong>Custo por km:</strong> Inclui combustível + desgaste. Em média R$ 0,70 a R$ 1,20/km dependendo do carro</li>
            <li><strong>Tempo total:</strong> Não é só o tempo da corrida — conta o deslocamento até o passageiro</li>
            <li><strong>Ganho por hora:</strong> O indicador mais importante. Se está abaixo de R$ 20-25/hora, a corrida pode não compensar</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Quando recusar uma corrida</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Recuse corridas que pagam menos que seu custo total por km, que exigem grande deslocamento até o passageiro,
            ou que resultam em ganho por hora abaixo da sua meta. Corridas curtas com deslocamento longo quase nunca
            compensam. Foque em corridas próximas com boa relação valor/distância.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Exemplo: corrida de R$ 15 por 8 km</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Suponha uma corrida que paga R$ 15,00 por 8 km e 20 minutos, com o passageiro a 2 km de distância.
            Com gasolina a {fmt(FUEL_DEFAULTS.gasolina)} (média nacional da ANP em {FUEL_PERIOD_LABEL}) e um carro que
            faz 12 km/l, o combustível custa {fmt(FUEL_DEFAULTS.gasolina / 12)} por km. Somando cerca de R$ 0,23/km de
            custos fixos diluídos, o custo total é de aproximadamente {fmt(FUEL_DEFAULTS.gasolina / 12 + 0.23)} por km.
            Como você roda 10 km no total (8 da corrida + 2 até o embarque), o custo da corrida fica em torno de
            {' '}{fmt((FUEL_DEFAULTS.gasolina / 12 + 0.23) * 10)}, e o lucro em {fmt(15 - (FUEL_DEFAULTS.gasolina / 12 + 0.23) * 10)}.
            Considerando 24 minutos de trabalho (20 da corrida + 4 de deslocamento), isso equivale a cerca de
            {' '}{fmt(((15 - (FUEL_DEFAULTS.gasolina / 12 + 0.23) * 10) / 24) * 60)} por hora: é esse número que deve ser
            comparado com a sua meta.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Como usar a leitura de print (OCR)</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Em vez de digitar os dados, você pode enviar um print da tela da oferta de corrida. A calculadora lê o
            texto da imagem diretamente no seu navegador (nenhuma imagem é enviada para servidores), identifica o
            valor em reais, a distância e o tempo até o passageiro e da corrida, e preenche os campos
            automaticamente. Confira sempre os valores lidos antes de decidir, pois prints com baixa resolução ou
            layouts diferentes podem gerar leituras incorretas.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Ganho por hora x ganho por km</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Muitos motoristas olham só o valor por km, mas o indicador que realmente define a renda do mês é o
            ganho por hora. Uma corrida longa em rodovia pode pagar pouco por km e ainda assim render bem por hora,
            enquanto uma corrida curta no trânsito pesado pode pagar bem por km e render pouco por hora. O ideal é
            definir uma meta de ganho por hora (por exemplo, R$ 25 ou R$ 30 líquidos) e um custo por km realista
            para o seu carro, e aceitar apenas as corridas que atendem às duas condições.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Dicas para maximizar o lucro</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Configure suas regiões no app para ficar em áreas com alta demanda</li>
            <li>Trabalhe em horários de pico (manhã 7-9h, noite 17-20h, madrugada de sexta/sábado)</li>
            <li>Evite aceitar corridas com passageiro muito distante (mais de 5 km)</li>
            <li>Conheça seu custo por km — essa é a informação mais importante</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8">Perguntas Frequentes</h3>
          <div className="space-y-4 mt-4">
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">Como saber se uma corrida de Uber vale a pena?</summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Compare o valor oferecido pelo app com o custo real da corrida, que inclui combustível, desgaste do
                veículo e o tempo gasto (inclusive o deslocamento até o passageiro). Se o lucro por hora ficar abaixo
                de R$ 20-25, geralmente a corrida não compensa.
              </p>
            </details>
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">Devo considerar a distância até o passageiro no cálculo?</summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim, obrigatoriamente. Os quilômetros rodados até o passageiro têm custo de combustível e desgaste,
                mas você não recebe nada por eles. Quanto maior a distância até o passageiro, pior a corrida. Evite
                aceitar corridas com mais de 5 km de deslocamento até o embarque.
              </p>
            </details>
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">Qual o valor mínimo por km para aceitar uma corrida?</summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                O valor mínimo por km depende do seu custo total por km (combustível + custos fixos diluídos). Em
                média, o custo fica entre R$ 0,70 e R$ 1,20/km. Para ter lucro, o app precisa pagar acima desse
                valor, considerando também a distância até o passageiro.
              </p>
            </details>
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">Como aumentar o lucro como motorista de aplicativo?</summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Trabalhe em horários de pico (manhã, fim de tarde e madrugadas de fim de semana), fique em regiões
                com alta demanda, recuse corridas com grande deslocamento até o passageiro e conheça seu custo por km
                para tomar decisões rápidas.
              </p>
            </details>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Os valores são estimativas baseadas nos dados informados.
            Custos reais podem variar conforme o veículo, região, trânsito e condições de uso.
          </p>
        </div>
      </div>
    </>
  );
}
