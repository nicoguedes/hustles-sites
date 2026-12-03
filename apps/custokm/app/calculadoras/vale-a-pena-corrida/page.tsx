'use client';

import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { createWorker, type Worker } from 'tesseract.js';
import { MoneyInput } from '@hustles/ui';
import { vehicles, type Vehicle } from '../../data/vehicles';
import { VehicleSelector } from '../../components/VehicleSelector';
import { FaqSection } from '../../components/FaqSection';
import { FuelPriceFields } from '../../components/FuelPriceFields';
import { ConfigBar } from '../../components/ConfigBar';
import { DiarioCta } from '../../components/DiarioCta';
import { loadConfig, saveConfig } from '../../lib/motoristaConfig';
import { DEFAULTS, aluguelMensal, depreciacaoMensal, isEletrico, manutencaoMensal } from '../../data/vehicleCosts';
import { getFuelPrice, UF_OPTIONS, type Combustivel } from '../../data/fuel';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const fmtKm = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 3 }).format(v);

interface OcrResult {
  valor: number | null;
  distancia: number | null;
  tempo: number | null;
  distanciaAtePassageiro: number | null;
}

function parseScreenshot(text: string): OcrResult {
  const result: OcrResult = { valor: null, distancia: null, tempo: null, distanciaAtePassageiro: null };

  const valorMatches = text.match(/R\$\s*([\d]+[.,][\d]{2})/g);
  if (valorMatches) {
    const valores = valorMatches.map(m => {
      const num = m.replace(/R\$\s*/, '').replace(',', '.');
      return parseFloat(num);
    });
    result.valor = Math.max(...valores);
  }

  const blocoRegex = /[Aa]\s*(\d+)\s*min(?:utos?)?\s*\((\d+[.,]?\d*)\s*(km|m)\)/g;
  const blocos: { tempo: number; distancia: number }[] = [];
  let match;
  while ((match = blocoRegex.exec(text)) !== null) {
    const tempo = parseInt(match[1]);
    let dist = parseFloat(match[2].replace(',', '.'));
    if (match[3] === 'm') dist = dist / 1000;
    blocos.push({ tempo, distancia: dist });
  }

  if (blocos.length >= 2) {
    result.distanciaAtePassageiro = blocos[0].distancia;
    result.distancia = blocos[1].distancia;
    result.tempo = blocos[1].tempo;
  } else if (blocos.length === 1) {
    result.distancia = blocos[0].distancia;
    result.tempo = blocos[0].tempo;
  }

  if (result.distancia === null) {
    const distMatch = text.match(/(\d+[.,]?\d*)\s*km/i);
    if (distMatch) result.distancia = parseFloat(distMatch[1].replace(',', '.'));
  }

  if (result.tempo === null) {
    const tempoMatch = text.match(/(\d+)\s*min(?:utos?)?/i);
    if (tempoMatch) result.tempo = parseInt(tempoMatch[1]);
  }

  return result;
}

export default function ValeAPenaCorridaPage() {
  const [combustivel, setCombustivel] = useState<Combustivel>('gasolina');
  const [uf, setUf] = useState('BR');
  const [precoCombustivel, setPrecoCombustivel] = useState(() => getFuelPrice('BR', 'gasolina'));
  const [precoManual, setPrecoManual] = useState(false);
  const [consumoKm, setConsumoKm] = useState(12);

  const [seguro, setSeguro] = useState(DEFAULTS.seguro);
  const [manutencao, setManutencao] = useState(DEFAULTS.manutencao);
  const [parcela, setParcela] = useState(0);
  const [ipva, setIpva] = useState(DEFAULTS.ipva);
  const [depreciacao, setDepreciacao] = useState(DEFAULTS.depreciacao);
  // Carro alugado: o aluguel semanal substitui seguro, manutenção, IPVA, depreciação e parcela
  const [carroAlugado, setCarroAlugado] = useState(false);
  const [aluguelSemanal, setAluguelSemanal] = useState(DEFAULTS.aluguelSemanal);
  const [vehicleName, setVehicleName] = useState<string | null>(null);

  const [kmDia, setKmDia] = useState(200);
  const [diasMes, setDiasMes] = useState(25);
  const [metaHora, setMetaHora] = useState(25);
  // Tempo para chegar ao passageiro: ~2 min/km equivale a ~30 km/h no trânsito urbano
  const [minutosPorKm, setMinutosPorKm] = useState(2);
  // Critérios de aceite (padrões vindos de entrevistas com motoristas, 2025–2026) — todos editáveis
  const [minPorKm, setMinPorKm] = useState(1.8);
  const [minCorrida, setMinCorrida] = useState(10);
  const [maxBuscaKm, setMaxBuscaKm] = useState(2);
  // Detalhes opcionais da corrida (viagem longa / aeroporto)
  const [kmVoltaStr, setKmVoltaStr] = useState('');
  const [pedagioStr, setPedagioStr] = useState('');
  const kmVolta = parseFloat(kmVoltaStr.replace(',', '.')) || 0;
  const pedagio = parseFloat(pedagioStr.replace(',', '.')) || 0;

  const [valorCorridaStr, setValorCorridaStr] = useState('15,00');
  const [distanciaCorridaStr, setDistanciaCorridaStr] = useState('8');
  const [tempoCorridaStr, setTempoCorridaStr] = useState('20');
  const [distanciaAtePassageiroStr, setDistanciaAtePassageiroStr] = useState('2');

  const valorCorrida = parseFloat(valorCorridaStr.replace(',', '.')) || 0;
  const distanciaCorrida = parseFloat(distanciaCorridaStr.replace(',', '.')) || 0;
  const tempoCorrida = parseFloat(tempoCorridaStr.replace(',', '.')) || 0;
  const distanciaAtePassageiro = parseFloat(distanciaAtePassageiroStr.replace(',', '.')) || 0;

  const setValorCorrida = (v: number) => setValorCorridaStr(v.toFixed(2).replace('.', ','));
  const setDistanciaCorrida = (v: number) => setDistanciaCorridaStr(String(v).replace('.', ','));
  const setTempoCorrida = (v: number) => setTempoCorridaStr(String(v));
  const setDistanciaAtePassageiro = (v: number) => setDistanciaAtePassageiroStr(String(v).replace('.', ','));

  const [loaded, setLoaded] = useState(false);
  const [avisos, setAvisos] = useState<string[]>([]);
  useEffect(() => {
    const { config: saved, avisos: av } = loadConfig();
    setAvisos(av);
    const comb = saved.combustivel ?? 'gasolina';
    // ?uf=SP (links das páginas de preço por estado) tem prioridade sobre o estado salvo
    const qUf = new URLSearchParams(window.location.search).get('uf')?.toUpperCase();
    const fromQuery = !!qUf && UF_OPTIONS.includes(qUf);
    const savedUf = fromQuery ? qUf! : saved.uf ?? 'BR';
    setCombustivel(comb);
    setUf(savedUf);
    // Só mantém o preço salvo se o usuário editou manualmente; senão usa a média ANP atual
    if (!fromQuery && saved.precoManual && saved.precoCombustivel != null) {
      setPrecoCombustivel(saved.precoCombustivel);
      setPrecoManual(true);
    } else {
      setPrecoCombustivel(getFuelPrice(savedUf, comb));
    }
    if (saved.consumoKm != null) setConsumoKm(saved.consumoKm);
    if (saved.seguro != null) setSeguro(saved.seguro);
    if (saved.manutencao != null) setManutencao(saved.manutencao);
    if (saved.parcela != null) setParcela(saved.parcela);
    if (saved.ipva != null) setIpva(saved.ipva);
    if (saved.depreciacao != null) setDepreciacao(saved.depreciacao);
    if (saved.carroAlugado != null) setCarroAlugado(saved.carroAlugado);
    if (saved.aluguelSemanal != null) setAluguelSemanal(saved.aluguelSemanal);
    if (saved.kmDia != null) setKmDia(saved.kmDia);
    if (saved.diasMes != null) setDiasMes(saved.diasMes);
    if (saved.metaHora != null) setMetaHora(saved.metaHora);
    if (saved.minutosPorKm != null) setMinutosPorKm(saved.minutosPorKm);
    if (saved.minPorKm != null) setMinPorKm(saved.minPorKm);
    if (saved.minCorrida != null) setMinCorrida(saved.minCorrida);
    if (saved.maxBuscaKm != null) setMaxBuscaKm(saved.maxBuscaKm);
    if (saved.vehicleName) setVehicleName(saved.vehicleName);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveConfig({ combustivel, precoCombustivel, uf, precoManual, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, carroAlugado, aluguelSemanal, kmDia, diasMes, metaHora, minutosPorKm, minPorKm, minCorrida, maxBuscaKm, vehicleName: vehicleName ?? undefined });
  }, [loaded, combustivel, precoCombustivel, uf, precoManual, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, carroAlugado, aluguelSemanal, kmDia, diasMes, metaHora, minutosPorKm, minPorKm, minCorrida, maxBuscaKm, vehicleName]);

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
            if (m.status === 'recognizing text') setOcrProgress(Math.round(m.progress * 100));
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
    const custoCombustivelKm = consumoKm > 0 ? precoCombustivel / consumoKm : 0;
    const ipvaMensal = ipva / 12;
    const custosFixosMes = carroAlugado
      ? aluguelMensal(aluguelSemanal)
      : seguro + manutencao + parcela + ipvaMensal + depreciacao;
    const custoFixoKm = kmMes > 0 ? custosFixosMes / kmMes : 0;
    const custoTotalKm = custoCombustivelKm + custoFixoKm;
    const distanciaTotal = distanciaCorrida + distanciaAtePassageiro;
    const kmRodados = distanciaTotal + kmVolta;
    const custoCorrida = custoTotalKm * kmRodados + pedagio;
    const lucroCorrida = valorCorrida - custoCorrida;
    const tempoDeslocamento = (distanciaAtePassageiro + kmVolta) * minutosPorKm;
    const tempoTotal = tempoCorrida + tempoDeslocamento;
    const ganhoPorHora = tempoTotal > 0 ? (lucroCorrida / tempoTotal) * 60 : 0;
    // R$/km como no selo da Uber: valor ÷ (km até o passageiro + km da corrida)
    const valorPorKm = distanciaTotal > 0 ? valorCorrida / distanciaTotal : 0;
    const valorPorKmTrajeto = distanciaCorrida > 0 ? valorCorrida / distanciaCorrida : 0;
    const pctCusto = valorCorrida > 0 ? (custoCorrida / valorCorrida) * 100 : 0;
    const lucrativo = lucroCorrida > 0;
    // Critérios que não foram atendidos (viram o motivo do sinal amarelo)
    const falhas: string[] = [];
    if (ganhoPorHora < metaHora) falhas.push(`ganho de ${fmt(ganhoPorHora)}/hora, abaixo da sua meta de ${fmt(metaHora)}/hora`);
    if (valorPorKm < minPorKm) falhas.push(`paga ${fmtKm(valorPorKm)}/km, abaixo do seu mínimo de ${fmtKm(minPorKm)}/km`);
    if (valorCorrida < minCorrida) falhas.push(`valor abaixo da corrida mínima de ${fmt(minCorrida)}`);
    if (distanciaAtePassageiro > maxBuscaKm) falhas.push(`busca de ${distanciaAtePassageiro} km, acima do máximo de ${maxBuscaKm} km`);
    const valeAPena = lucrativo && falhas.length === 0;
    // Mínimo para aceitar / pedir na contraproposta: cobre custos + meta por hora + seus pisos
    const valorMinimo = Math.max(custoCorrida + (metaHora * tempoTotal) / 60, minPorKm * distanciaTotal, minCorrida);

    return { custoTotalKm, custoCombustivelKm, custoFixoKm, distanciaTotal, kmRodados, custoCorrida, lucroCorrida, tempoTotal, ganhoPorHora, valorPorKm, valorPorKmTrajeto, pctCusto, valeAPena, lucrativo, valorMinimo, falhas };
  }, [combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, carroAlugado, aluguelSemanal, kmDia, diasMes, metaHora, minutosPorKm, minPorKm, minCorrida, maxBuscaKm, kmVolta, pedagio, valorCorrida, distanciaCorrida, tempoCorrida, distanciaAtePassageiro]);

  const handleVehicleSelect = useCallback((vehicle: Vehicle) => {
    setVehicleName(vehicle.name);
    const kmMes = kmDia * diasMes;
    if (isEletrico(vehicle)) {
      // Elétrico: consumo em km/kWh e preço da energia (recarga em casa)
      setCombustivel('eletrico');
      setPrecoCombustivel(getFuelPrice(uf, 'eletrico'));
      setPrecoManual(false);
      setConsumoKm(vehicle.consumoGasolina);
    } else {
      const comb = combustivel === 'eletrico' ? 'gasolina' : combustivel;
      if (comb !== combustivel) {
        setCombustivel(comb);
        setPrecoCombustivel(getFuelPrice(uf, comb));
        setPrecoManual(false);
      }
      const consumo = comb === 'etanol' ? vehicle.consumoEtanol
        : comb === 'gnv' && vehicle.consumoGnv ? vehicle.consumoGnv
        : vehicle.consumoGasolina;
      setConsumoKm(consumo);
    }
    setManutencao(manutencaoMensal(vehicle, kmMes));
    setIpva(vehicle.ipvaAnual);
    setDepreciacao(depreciacaoMensal(vehicle, kmMes));
  }, [combustivel, kmDia, diasMes, uf]);

  const handleVehicleClear = useCallback(() => {
    setVehicleName(null);
  }, []);

  const inputClass =
    'w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 placeholder-gray-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calcular Corrida Uber e 99 — Simulador de Lucro Real',
            url: 'https://custokm.com.br/calculadoras/vale-a-pena-corrida',
            description: 'Simulador gratuito para calcular corrida Uber e 99. Tire um print da tela do app e descubra o lucro real da corrida em segundos.',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <p className="mb-2 inline-block rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
            Para motoristas de Uber, 99 e apps de corrida
          </p>
          <a href="/simulador-preco-corrida-uber-99" className="ml-2 text-xs text-gray-500 hover:text-green-400">É passageiro? Veja quanto custa a corrida →</a>
          <h1 className="text-3xl font-bold text-white">
            Vale a Pena essa Corrida?
          </h1>
          <p className="mt-2 text-gray-400">
            Coloque os dados da corrida ou envie um print da tela do app.
            Considera combustível, desgaste do carro e seu tempo.
          </p>
        </div>

        <ConfigBar avisos={avisos} />

        {/* Upload de Print */}
        <div
          className={`rounded-2xl border-2 border-dashed p-6 mb-6 text-center transition-colors cursor-pointer ${
            ocrStatus === 'loading'
              ? 'border-green-500 bg-green-500/5'
              : ocrStatus === 'done'
                ? 'border-green-500 bg-green-500/10'
                : ocrStatus === 'error'
                  ? 'border-red-500 bg-red-500/5'
                  : 'border-gray-700 bg-gray-900 hover:border-green-500/50 hover:bg-green-500/5'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
        >
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />

          {ocrStatus === 'idle' && (
            <>
              <svg className="w-10 h-10 mx-auto text-gray-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
              </svg>
              <p className="text-sm font-medium text-gray-300">
                Tire um print da corrida ou arraste aqui
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Funciona com Uber, 99 e outros apps. Tudo processado no seu celular.
              </p>
            </>
          )}

          {ocrStatus === 'loading' && (
            <div>
              <div className="w-12 h-12 mx-auto mb-3 rounded-full border-4 border-gray-700 border-t-green-500 animate-spin" />
              <p className="text-sm font-medium text-green-400">Lendo imagem... {ocrProgress}%</p>
              <div className="w-48 mx-auto mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full transition-all duration-300" style={{ width: `${ocrProgress}%` }} />
              </div>
            </div>
          )}

          {ocrStatus === 'done' && (
            <div className="flex items-center justify-center gap-3">
              {ocrPreview && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ocrPreview} alt="Print da corrida" className="w-16 h-28 object-cover rounded-lg border border-green-700" />
              )}
              <div className="text-left">
                <p className="text-sm font-medium text-green-400">Dados preenchidos!</p>
                <p className="text-xs text-green-500/70 mt-1">Confira abaixo e ajuste se necessário. Toque para enviar outro.</p>
              </div>
            </div>
          )}

          {ocrStatus === 'error' && (
            <>
              <p className="text-sm font-medium text-red-400">Não consegui ler a imagem. Tente outro print.</p>
              <p className="text-xs text-red-500/70 mt-1">Dica: use um print com boa resolução e texto legível.</p>
            </>
          )}
        </div>

        {/* Dados da Corrida */}
        <div className="bg-gray-900 rounded-2xl border-2 border-green-500/30 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Dados da Corrida
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Valor (R$)</label>
              <input type="text" inputMode="decimal" value={valorCorridaStr} onChange={(e) => setValorCorridaStr(e.target.value.replace(/[^0-9.,]/g, ''))} placeholder="0,00" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Distância (km)</label>
              <input type="text" inputMode="decimal" value={distanciaCorridaStr} onChange={(e) => setDistanciaCorridaStr(e.target.value.replace(/[^0-9.,]/g, ''))} placeholder="0" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tempo (min)</label>
              <input type="text" inputMode="numeric" value={tempoCorridaStr} onChange={(e) => setTempoCorridaStr(e.target.value.replace(/[^0-9]/g, ''))} placeholder="0" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Km até passageiro</label>
              <input type="text" inputMode="decimal" value={distanciaAtePassageiroStr} onChange={(e) => setDistanciaAtePassageiroStr(e.target.value.replace(/[^0-9.,]/g, ''))} placeholder="0" className={inputClass} />
            </div>
          </div>
          <details className="group mt-4">
            <summary className="cursor-pointer list-none text-sm text-gray-400 hover:text-green-400 select-none">
              <span className="group-open:hidden">+ Viagem longa? Volta vazia e pedágio</span>
              <span className="hidden group-open:inline">− Viagem longa? Volta vazia e pedágio</span>
            </summary>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Km de volta sem passageiro</label>
                <input type="text" inputMode="decimal" value={kmVoltaStr} onChange={(e) => setKmVoltaStr(e.target.value.replace(/[^0-9.,]/g, ''))} placeholder="0" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Pedágio / balsa (R$)</label>
                <input type="text" inputMode="decimal" value={pedagioStr} onChange={(e) => setPedagioStr(e.target.value.replace(/[^0-9.,]/g, ''))} placeholder="0,00" className={inputClass} />
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-500">Útil para aeroporto, outra cidade ou bairro sem corridas: a volta vazia entra no custo e no tempo.</p>
          </details>
        </div>

        {/* Veredicto */}
        <div className={`rounded-2xl p-6 mb-6 border-2 ${
          resultado.valeAPena
            ? 'bg-green-500/10 border-green-500/40'
            : resultado.lucrativo
              ? 'bg-amber-500/10 border-amber-500/40'
              : 'bg-red-500/10 border-red-500/40'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shrink-0 ${
              resultado.valeAPena ? 'bg-green-500/20' : resultado.lucrativo ? 'bg-amber-500/20' : 'bg-red-500/20'
            }`}>
              {resultado.valeAPena ? '✅' : resultado.lucrativo ? '⚠️' : '❌'}
            </div>
            <div>
              <h3 className={`text-xl font-bold ${
                resultado.valeAPena ? 'text-green-400' : resultado.lucrativo ? 'text-amber-400' : 'text-red-400'
              }`}>
                {resultado.valeAPena
                  ? 'Vale a pena! Aceite essa corrida.'
                  : resultado.lucrativo
                    ? 'Dá lucro, mas não bate seus critérios.'
                    : 'Não vale a pena. Recuse essa corrida.'}
              </h3>
              <p className={`text-sm mt-1 ${
                resultado.valeAPena ? 'text-green-500/70' : resultado.lucrativo ? 'text-amber-500/70' : 'text-red-500/70'
              }`}>
                {resultado.lucrativo
                  ? `Lucro de ${fmt(resultado.lucroCorrida)} · ${fmtKm(resultado.valorPorKm)}/km · ${fmt(resultado.ganhoPorHora)}/hora`
                  : `Prejuízo de ${fmt(Math.abs(resultado.lucroCorrida))} · Mínimo para aceitar: ${fmt(resultado.valorMinimo)}`}
              </p>
              {resultado.lucrativo && resultado.falhas.length > 0 && (
                <ul className="mt-2 space-y-0.5 text-xs text-amber-400/90">
                  {resultado.falhas.map((m) => (
                    <li key={m}>• {m.charAt(0).toUpperCase() + m.slice(1)}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Métricas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Lucro</p>
            <p className={`text-xl font-bold ${resultado.lucroCorrida >= 0 ? 'text-green-400' : 'text-red-400'}`}>{fmt(resultado.lucroCorrida)}</p>
          </div>
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1" title="Valor ÷ (km até o passageiro + km da corrida), igual ao selo da Uber">R$ por km (com busca)</p>
            <p className={`text-xl font-bold ${resultado.valorPorKm >= minPorKm ? 'text-green-400' : 'text-amber-400'}`}>{fmtKm(resultado.valorPorKm)}</p>
            <p className="text-[11px] text-gray-600">só trajeto: {fmtKm(resultado.valorPorKmTrajeto)}</p>
          </div>
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1" title="Lucro desta corrida ÷ tempo da busca + corrida. Não inclui o tempo parado esperando corrida.">Ganho/hora desta corrida</p>
            <p className={`text-xl font-bold ${resultado.ganhoPorHora >= metaHora ? 'text-green-400' : 'text-amber-400'}`}>{fmt(resultado.ganhoPorHora)}</p>
          </div>
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1" title="Cobre seus custos, sua meta por hora e seus pisos de R$/km e corrida mínima">Mínimo para aceitar</p>
            <p className="text-xl font-bold text-white">{fmt(resultado.valorMinimo)}</p>
            <p className="text-[11px] text-gray-600">ou pedir na contraproposta</p>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4">Detalhamento</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400">Distância da corrida</span>
              <span className="font-medium text-white">{distanciaCorrida} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400">Distância até o passageiro</span>
              <span className="font-medium text-white">{distanciaAtePassageiro} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-700 font-medium">
              <span className="text-white">Distância total</span>
              <span className="text-white">{resultado.distanciaTotal} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400">Tempo da corrida</span>
              <span className="font-medium text-white">{tempoCorrida} min</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-700 font-medium">
              <span className="text-white">Tempo total estimado</span>
              <span className="text-white">{resultado.tempoTotal} min</span>
            </div>

            <div className="h-2" />

            <div className="flex justify-between py-2 border-b border-gray-700 font-medium">
              <span className="text-green-400">Valor pago pelo app</span>
              <span className="text-green-400">{fmt(valorCorrida)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-red-400">(-) Combustível ({fmtKm(resultado.custoCombustivelKm)}/km)</span>
              <span className="text-red-400">{fmt(resultado.custoCombustivelKm * resultado.kmRodados)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-red-400">(-) Desgaste ({fmtKm(resultado.custoFixoKm)}/km)</span>
              <span className="text-red-400">{fmt(resultado.custoFixoKm * resultado.kmRodados)}</span>
            </div>
            {kmVolta > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-gray-400">Inclui {kmVolta} km de volta sem passageiro</span>
                <span className="text-gray-500">—</span>
              </div>
            )}
            {pedagio > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-red-400">(-) Pedágio / balsa</span>
                <span className="text-red-400">{fmt(pedagio)}</span>
              </div>
            )}
            <div className="flex justify-between py-3 bg-green-500/10 rounded-xl px-4 mt-2">
              <span className="font-bold text-green-400 text-base">Lucro da corrida</span>
              <span className={`font-bold text-base ${resultado.lucroCorrida >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {fmt(resultado.lucroCorrida)}
              </span>
            </div>
          </div>

          {!resultado.lucrativo && (
            <div className="mt-4 p-3 bg-red-500/10 rounded-xl border border-red-500/20">
              <p className="text-xs text-red-400">
                <strong>Prejuízo!</strong> O app deveria pagar pelo menos <strong>{fmt(resultado.valorMinimo)}</strong> para valer a pena.
              </p>
            </div>
          )}
          {resultado.lucrativo && !resultado.valeAPena && (
            <div className="mt-4 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <p className="text-xs text-amber-400">
                <strong>Fora dos seus critérios.</strong> Para bater todos, a corrida deveria pagar pelo menos <strong>{fmt(resultado.valorMinimo)}</strong>.
              </p>
            </div>
          )}
          {resultado.valeAPena && (
            <div className="mt-4 p-3 bg-green-500/10 rounded-xl border border-green-500/20">
              <p className="text-xs text-green-400">
                <strong>Boa corrida!</strong> {fmt(resultado.ganhoPorHora)}/hora, acima da meta. Lucro de {fmt(resultado.lucroCorrida)} em {resultado.tempoTotal} min.
              </p>
            </div>
          )}
        </div>

        {/* Referência rápida */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4">Referência Rápida</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-gray-500 mb-1">Seu custo/km</p>
              <p className="text-lg font-bold text-red-400">{fmtKm(resultado.custoTotalKm)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">App paga/km (com busca)</p>
              <p className={`text-lg font-bold ${resultado.valorPorKm > resultado.custoTotalKm ? 'text-green-400' : 'text-red-400'}`}>
                {fmtKm(resultado.valorPorKm)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Valor mínimo</p>
              <p className="text-lg font-bold text-green-400">{fmt(resultado.valorMinimo)}</p>
            </div>
          </div>
        </div>

        {/* Config do veículo */}
        <details open className="bg-gray-900 rounded-2xl border border-gray-800 mb-6 group">
          <summary className="p-6 cursor-pointer list-none flex items-center justify-between">
            <h2 className="text-sm font-bold text-gray-300 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Configurar Veículo e Custos
            </h2>
            <svg className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>

          <div className="px-6 pb-6 space-y-6">
            <VehicleSelector
              vehicles={vehicles}
              selectedVehicleName={vehicleName}
              onSelect={handleVehicleSelect}
              onClear={handleVehicleClear}
            />
            <div>
              <h3 className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Combustível</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Tipo</label>
                  <div className="flex gap-2">
                    {(['gasolina', 'etanol', 'gnv', 'eletrico'] as Combustivel[]).map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setCombustivel(c);
                          setPrecoCombustivel(getFuelPrice(uf, c));
                          setPrecoManual(false);
                          if (c === 'gasolina') setConsumoKm(12);
                          if (c === 'etanol') setConsumoKm(8);
                          if (c === 'gnv') setConsumoKm(14);
                          if (c === 'eletrico') setConsumoKm(7);
                        }}
                        className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all ${
                          combustivel === c ? 'bg-green-500 text-gray-950' : 'bg-gray-800 text-gray-400'
                        }`}
                      >
                        {c === 'gnv' ? 'GNV' : c === 'eletrico' ? 'Elétrico' : c.charAt(0).toUpperCase() + c.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <FuelPriceFields
                  uf={uf}
                  combustivel={combustivel}
                  preco={precoCombustivel}
                  precoManual={precoManual}
                  onUfChange={(u) => { setUf(u); setPrecoCombustivel(getFuelPrice(u, combustivel)); setPrecoManual(false); }}
                  onPrecoChange={(p) => { setPrecoCombustivel(p); setPrecoManual(true); }}
                  onRestore={() => { setPrecoCombustivel(getFuelPrice(uf, combustivel)); setPrecoManual(false); }}
                  inputClass={inputClass}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Consumo (km/{combustivel === 'gnv' ? 'm³' : combustivel === 'eletrico' ? 'kWh' : 'litro'})</label>
                  <input type="number" step={0.1} min={1} value={consumoKm} onChange={(e) => setConsumoKm(Number(e.target.value))} className={inputClass} />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Custos Fixos Mensais</h3>
              <div className="mb-4 inline-flex rounded-xl bg-gray-800 p-1 text-xs font-medium">
                <button type="button" onClick={() => setCarroAlugado(false)} className={`rounded-lg px-3 py-1.5 transition-all ${!carroAlugado ? 'bg-green-500 text-gray-950' : 'text-gray-400'}`}>Carro próprio</button>
                <button type="button" onClick={() => setCarroAlugado(true)} className={`rounded-lg px-3 py-1.5 transition-all ${carroAlugado ? 'bg-green-500 text-gray-950' : 'text-gray-400'}`}>Carro alugado</button>
              </div>
              {carroAlugado ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Aluguel por semana</label>
                    <MoneyInput value={aluguelSemanal} onChange={setAluguelSemanal} locale="pt-BR" className={inputClass} />
                    <p className="text-xs text-gray-500 mt-1">({fmt(aluguelMensal(aluguelSemanal))}/mês)</p>
                  </div>
                  <p className="sm:col-span-2 self-center text-xs text-gray-500">O aluguel de carro para app costuma incluir seguro, manutenção e IPVA, então esses custos não entram na conta. Se o seu plano cobra km extra ou não inclui algo, ajuste o valor semanal.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Seguro</label>
                  <MoneyInput value={seguro} onChange={setSeguro} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Manutenção</label>
                  <MoneyInput value={manutencao} onChange={setManutencao} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Parcela carro</label>
                  <MoneyInput value={parcela} onChange={setParcela} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">IPVA anual</label>
                  <MoneyInput value={ipva} onChange={setIpva} locale="pt-BR" className={inputClass} />
                  <p className="text-xs text-gray-500 mt-1">({fmt(ipva / 12)}/mês)</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Depreciação</label>
                  <MoneyInput value={depreciacao} onChange={setDepreciacao} locale="pt-BR" className={inputClass} />
                </div>
              </div>
              )}
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Operação</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Km rodados/dia</label>
                  <input type="number" min={0} max={600} value={kmDia} onChange={(e) => setKmDia(Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Dias/mês</label>
                  <input type="number" min={1} max={31} value={diasMes} onChange={(e) => setDiasMes(Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1" title="Usado para estimar o tempo até o passageiro">Minutos por km até o passageiro</label>
                  <input type="number" min={0.5} max={10} step={0.1} value={minutosPorKm} onChange={(e) => setMinutosPorKm(Number(e.target.value))} className={inputClass} />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Seus critérios para aceitar</h3>
              <p className="mb-3 text-xs text-gray-600">Padrões usados por muitos motoristas. Ajuste para a sua cidade.</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Meta ganho/hora</label>
                  <MoneyInput value={metaHora} onChange={setMetaHora} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Mínimo R$/km</label>
                  <input type="number" inputMode="decimal" min={0} max={20} step={0.05} value={minPorKm} onChange={(e) => setMinPorKm(Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Corrida mínima</label>
                  <MoneyInput value={minCorrida} onChange={setMinCorrida} locale="pt-BR" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Busca máxima (km)</label>
                  <input type="number" min={0} max={30} step={0.5} value={maxBuscaKm} onChange={(e) => setMaxBuscaKm(Number(e.target.value))} className={inputClass} />
                </div>
              </div>
            </div>
          </div>
        </details>

        <DiarioCta
          titulo="Fechou o dia? Anote no seu diário"
          texto="Veja o faturamento ou o lucro do dia e quanto falta para a meta da semana. Funciona como app no celular. Grátis."
        />

        {/* Link para custo km */}
        <div className="text-center mb-10">
          <a href="/calculadoras/custo-km" className="inline-flex items-center gap-2 text-sm font-medium text-green-400 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Análise mensal completa? Use a Calculadora de Custo por Km
          </a>
        </div>

        <FaqSection
          items={[
            { q: 'Como calcular corrida Uber antes de aceitar?', a: 'Para calcular corrida Uber antes de aceitar, tire um print da tela do app e envie no CustoKm. O simulador lê automaticamente o valor, distância e tempo, e mostra o lucro real da corrida considerando combustível, desgaste do carro e seu tempo. Em segundos você sabe se vale a pena.' },
            { q: 'Existe aplicativo para calcular corrida Uber grátis?', a: 'Sim, o CustoKm é um aplicativo gratuito para calcular corrida Uber e 99 direto no navegador. Funciona como simulador de corrida com análise de lucro real, custo por km e ganho por hora. Não precisa instalar nada e funciona em qualquer celular.' },
            { q: 'Qual o valor mínimo para aceitar corrida no Uber e 99?', a: 'O valor mínimo depende do seu custo por km e da sua meta de ganho por hora. Em geral, corridas que pagam menos de R$ 1,00/km tendem a dar prejuízo. Use a calculadora Uber do CustoKm para descobrir o valor mínimo personalizado do seu veículo.' },
            { q: 'O simulador funciona com print da 99 e do Uber?', a: 'Sim! O simulador de corrida do CustoKm lê automaticamente o valor, distância e tempo a partir de um print (screenshot) da tela do Uber, 99 ou qualquer outro app de corrida. Basta enviar a imagem e os campos são preenchidos sozinhos. Tudo processado no seu celular, sem enviar dados para servidores.' },
          ]}
        />

        {/* SEO Content */}
        <div className="prose prose-invert prose-sm max-w-none mt-10 prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
          <h2>Como calcular corrida Uber e 99 antes de aceitar?</h2>
          <p>
            Para calcular corrida Uber ou 99, você precisa comparar o valor oferecido com o custo
            real de rodar aquela distância. O custo não é só gasolina — inclui desgaste, manutenção,
            seguro, IPVA e depreciação. O simulador de corrida do CustoKm faz essa conta
            automaticamente a partir de um print da tela do app.
          </p>

          <h3>O que a calculadora Uber e 99 considera</h3>
          <ul>
            <li><strong>Distância até o passageiro:</strong> Km rodados sem ganhar nada. Quanto mais longe, pior</li>
            <li><strong>Custo por km:</strong> Combustível + desgaste. Em média R$ 0,70 a R$ 1,20/km</li>
            <li><strong>Tempo total:</strong> Não é só o tempo da corrida — conta o deslocamento</li>
            <li><strong>Ganho por hora:</strong> Se está abaixo de R$ 20-25/hora, pode não compensar</li>
          </ul>

          <h3>Simulador de corrida: quando recusar</h3>
          <p>
            Use o simulador para identificar corridas que não compensam. Recuse quando o app paga
            menos que seu custo/km, quando exige grande deslocamento até o passageiro, ou quando
            o ganho/hora fica abaixo da sua meta. Corridas curtas com deslocamento longo quase
            nunca valem a pena — e só uma calculadora completa mostra isso.
          </p>

          <h3>Dicas para motoristas de aplicativo</h3>
          <ul>
            <li>Use o simulador para calcular cada corrida antes de aceitar</li>
            <li>Trabalhe em horários de pico (7-9h, 17-20h, madrugada de sexta/sábado)</li>
            <li>Evite passageiro a mais de 5 km de distância</li>
            <li>Conheça seu custo por km — é a métrica mais importante do motorista de app</li>
          </ul>

          <p className="text-xs text-gray-600 mt-8">
            <strong>Aviso:</strong> Valores são estimativas. Custos reais variam conforme veículo, região e condições de uso.
          </p>
        </div>
      </div>
    </>
  );
}
