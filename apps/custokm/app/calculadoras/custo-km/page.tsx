'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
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
import { DAS_MEI_MOTORISTA, MEI_LIMITE_ANUAL, MEI_LIMITE_ANUAL_2027, SIMPLES_ALIQUOTA_INICIAL } from '../../data/mei';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const fmtKm = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 3 }).format(v);

export default function CustoKmPage() {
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
  const [horasDia, setHorasDia] = useState(10);
  // null = automático (DAS do MEI ou Simples); número = valor digitado pelo motorista
  const [impostoManual, setImpostoManual] = useState<number | null>(null);
  const [faturamentoDia, setFaturamentoDia] = useState(300);

  const [metaLiquida, setMetaLiquida] = useState(5000);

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
    if (saved.horasDia != null) setHorasDia(saved.horasDia);
    if (saved.impostoManual != null) setImpostoManual(saved.impostoManual);
    if (saved.vehicleName) setVehicleName(saved.vehicleName);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveConfig({ combustivel, precoCombustivel, uf, precoManual, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, carroAlugado, aluguelSemanal, kmDia, diasMes, horasDia, impostoManual, vehicleName: vehicleName ?? undefined });
  }, [loaded, combustivel, precoCombustivel, uf, precoManual, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, carroAlugado, aluguelSemanal, kmDia, diasMes, horasDia, impostoManual, vehicleName]);

  const resultado = useMemo(() => {
    const kmMes = kmDia * diasMes;
    const faturamentoMes = faturamentoDia * diasMes;
    const custoCombustivelKm = consumoKm > 0 ? precoCombustivel / consumoKm : 0;
    const ipvaMensal = ipva / 12;
    const custosFixosMes = carroAlugado
      ? aluguelMensal(aluguelSemanal)
      : seguro + manutencao + parcela + ipvaMensal + depreciacao;
    const custoFixoKm = kmMes > 0 ? custosFixosMes / kmMes : 0;
    const custoTotalKm = custoCombustivelKm + custoFixoKm;
    const custoTotalMes = custoTotalKm * kmMes;
    const combustivelMes = custoCombustivelKm * kmMes;
    const lucroBrutoMes = faturamentoMes - custoTotalMes;
    const faturamentoAnual = faturamentoMes * 12;
    const isMEI = faturamentoAnual <= MEI_LIMITE_ANUAL;
    const impostoAuto = isMEI ? DAS_MEI_MOTORISTA : faturamentoMes * SIMPLES_ALIQUOTA_INICIAL;
    const impostoMes = impostoManual ?? impostoAuto;
    const lucroLiquidoMes = lucroBrutoMes - impostoMes;
    const ganhoKm = kmMes > 0 ? faturamentoMes / kmMes : 0;
    const lucroKm = kmMes > 0 ? lucroLiquidoMes / kmMes : 0;
    const horasMes = diasMes * horasDia;
    const ganhoPorHora = horasMes > 0 ? lucroLiquidoMes / horasMes : 0;
    const valorMinKm = custoTotalKm + (metaLiquida + impostoMes) / (kmMes || 1);
    const pctCusto = faturamentoMes > 0 ? (custoTotalMes / faturamentoMes) * 100 : 0;

    return {
      kmMes, faturamentoMes, faturamentoAnual, custoCombustivelKm, custoFixoKm, custoTotalKm,
      combustivelMes, custosFixosMes, custoTotalMes, lucroBrutoMes, isMEI, impostoMes, impostoAuto, horasMes,
      lucroLiquidoMes, ganhoKm, lucroKm, ganhoPorHora, valorMinKm, pctCusto,
    };
  }, [combustivel, precoCombustivel, consumoKm, seguro, manutencao, parcela, ipva, depreciacao, carroAlugado, aluguelSemanal, kmDia, diasMes, horasDia, impostoManual, faturamentoDia, metaLiquida]);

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
            name: 'Custo por Km Uber e 99 — Calculadora de Custo Real',
            url: 'https://custokm.com.br/calculadoras/custo-km',
            description: 'Calculadora de custo por km para motorista de Uber, 99 e iFood. Calcule o custo real por km rodado e descubra o lucro líquido mensal.',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Custo Real por Km</h1>
          <p className="mt-2 text-gray-400">
            Descubra seu custo real por km rodado, lucro líquido e ganho por hora.
            Para motoristas de Uber, 99, iFood e outros apps.
          </p>
        </div>

        <ConfigBar avisos={avisos} />

        {/* Veículo */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0H21M3.375 14.25h3.204c.578 0 1.066-.41 1.176-.977l.516-2.678c.11-.567.598-.977 1.176-.977h5.278c.578 0 1.066.41 1.176.977l.516 2.678c.11.567.598.977 1.176.977H21" />
            </svg>
            Veículo e Combustível
          </h2>
          <VehicleSelector
            vehicles={vehicles}
            selectedVehicleName={vehicleName}
            onSelect={handleVehicleSelect}
            onClear={handleVehicleClear}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Combustível</label>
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

        {/* Custos Fixos */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
            </svg>
            Custos Fixos Mensais
          </h2>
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

        {/* Operação */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <h2 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
            Sua Operação
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Km rodados por dia</label>
              <input type="number" min={0} max={600} value={kmDia} onChange={(e) => setKmDia(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Dias trabalhados/mês</label>
              <input type="number" min={1} max={31} value={diasMes} onChange={(e) => setDiasMes(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Faturamento bruto/dia</label>
              <MoneyInput value={faturamentoDia} onChange={setFaturamentoDia} locale="pt-BR" className={inputClass} />
            </div>
          </div>
          <details className="group mt-4">
            <summary className="cursor-pointer list-none text-sm text-gray-400 hover:text-green-400 select-none">
              <span className="group-open:hidden">+ Ajustes avançados</span>
              <span className="hidden group-open:inline">− Ajustes avançados</span>
              <span className="ml-2 text-xs text-gray-600">horas por dia, imposto</span>
            </summary>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Horas trabalhadas/dia</label>
              <input type="number" min={1} max={24} step={0.5} value={horasDia} onChange={(e) => setHorasDia(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Imposto/mês</label>
              <MoneyInput value={resultado.impostoMes} onChange={(v) => setImpostoManual(v)} locale="pt-BR" className={inputClass} />
              <p className="mt-1 text-[11px] leading-snug text-gray-500">
                {impostoManual == null ? (
                  resultado.isMEI ? 'DAS do MEI 2026 (INSS + ISS).' : 'Simples Nacional ~6% (acima do limite do MEI).'
                ) : (
                  <button type="button" onClick={() => setImpostoManual(null)} className="text-green-400 hover:underline">
                    usar valor automático ({fmt(resultado.impostoAuto)})
                  </button>
                )}
              </p>
            </div>
            </div>
          </details>
        </div>

        {/* Meta */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-1">Meta de lucro líquido mensal</label>
              <MoneyInput value={metaLiquida} onChange={setMetaLiquida} locale="pt-BR" className={inputClass} />
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1">Valor mínimo/km</p>
              <p className="text-lg font-bold text-green-400">{fmtKm(resultado.valorMinKm)}</p>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Custo/km</p>
            <p className="text-xl font-bold text-red-400">{fmtKm(resultado.custoTotalKm)}</p>
          </div>
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Ganho/km</p>
            <p className="text-xl font-bold text-green-400">{fmtKm(resultado.lucroKm)}</p>
          </div>
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Ganho/hora</p>
            <p className="text-xl font-bold text-green-400">{fmt(resultado.ganhoPorHora)}</p>
          </div>
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Custo/faturamento</p>
            <p className="text-xl font-bold text-amber-400">{resultado.pctCusto.toFixed(1)}%</p>
          </div>
        </div>

        {/* Resumo Mensal */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4">Resumo Mensal</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400">Km rodados ({kmDia} km/dia x {diasMes} dias)</span>
              <span className="font-medium text-white">{resultado.kmMes.toLocaleString('pt-BR')} km</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-700 font-medium">
              <span className="text-green-400">Faturamento bruto</span>
              <span className="text-green-400">{fmt(resultado.faturamentoMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-red-400">(-) Combustível ({fmtKm(resultado.custoCombustivelKm)}/km)</span>
              <span className="text-red-400">{fmt(resultado.combustivelMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-red-400">(-) Custos fixos</span>
              <span className="text-red-400">{fmt(resultado.custosFixosMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-700 font-medium">
              <span className="text-white">Custo total ({resultado.pctCusto.toFixed(0)}%)</span>
              <span className="text-red-400">{fmt(resultado.custoTotalMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400">Lucro bruto</span>
              <span className="font-medium text-white">{fmt(resultado.lucroBrutoMes)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-red-400">(-) Imposto ({impostoManual != null ? 'informado por você' : resultado.isMEI ? 'MEI — DAS fixo' : 'Simples ~6%'})</span>
              <span className="text-red-400">{fmt(resultado.impostoMes)}</span>
            </div>
            <div className="flex justify-between py-3 bg-green-500/10 rounded-xl px-4 mt-2">
              <span className="font-bold text-green-400 text-base">Lucro líquido mensal</span>
              <span className="font-bold text-green-400 text-base">{fmt(resultado.lucroLiquidoMes)}</span>
            </div>
          </div>

          {resultado.isMEI && (
            <div className="mt-4 p-3 bg-green-500/10 rounded-xl border border-green-500/20">
              <p className="text-xs text-green-400">
                <strong>MEI:</strong> Faturamento anual de {fmt(resultado.faturamentoAnual)} — dentro do limite de {fmt(MEI_LIMITE_ANUAL)}/ano (sobe para {fmt(MEI_LIMITE_ANUAL_2027)} em 2027). DAS fixo de {fmt(DAS_MEI_MOTORISTA)}/mês.
              </p>
            </div>
          )}
          {!resultado.isMEI && (
            <div className="mt-4 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <p className="text-xs text-amber-400">
                <strong>Atenção:</strong> Faturamento anual de {fmt(resultado.faturamentoAnual)} ultrapassa o limite do MEI ({fmt(MEI_LIMITE_ANUAL)}/ano em 2026; {fmt(MEI_LIMITE_ANUAL_2027)} em 2027). Acima disso, é preciso migrar para ME (Simples Nacional, a partir de ~6%).
              </p>
            </div>
          )}
        </div>

        <DiarioCta
          titulo="Acompanhe seu lucro real todo dia"
          texto="No Diário do Motorista você anota o faturamento do dia e vê quanto falta para a meta. Seu custo calculado aqui já vai junto. Grátis."
        />

        {/* Link para vale a pena */}
        <div className="text-center mb-10">
          <a href="/calculadoras/vale-a-pena-corrida" className="inline-flex items-center gap-2 text-sm font-medium text-green-400 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Quer avaliar corridas? Use o Vale a Pena essa Corrida?
          </a>
        </div>

        <FaqSection
          items={[
            { q: 'Qual o custo por km para motorista de Uber e 99?', a: 'O custo por km de um motorista de Uber ou 99 varia entre R$ 0,70 e R$ 1,20, dependendo do veículo, combustível e região. Esse valor inclui combustível (R$ 0,30 a R$ 0,60/km), manutenção (R$ 0,10 a R$ 0,20/km), depreciação (R$ 0,05 a R$ 0,15/km), além de seguro e IPVA. Use a calculadora do CustoKm para descobrir o custo exato do seu veículo.' },
            { q: 'Quais custos um motorista de aplicativo precisa considerar?', a: 'Além do combustível, o motorista de aplicativo precisa considerar: manutenção (óleo, pneus, freios, revisões), depreciação do veículo, seguro com cobertura para app, IPVA e licenciamento, parcela do carro (se financiado) e impostos (MEI ou Simples Nacional). Muitos motoristas ignoram esses custos e acham que têm lucro quando na verdade estão no prejuízo.' },
            { q: 'Motorista de Uber e 99 precisa pagar imposto?', a: 'Sim. Motoristas com faturamento até R$ 81.000/ano podem ser MEI e pagam o DAS fixo de R$ 82,05 a R$ 86,05 por mês em 2026 (R$ 81,05 de INSS, 5% do salário mínimo de R$ 1.621, mais ICMS ou ISS). A LC 238/2026 eleva o limite do MEI para R$ 110.000 em 2027. Acima do limite, é preciso migrar para ME no Simples Nacional, com alíquota a partir de 6% sobre o faturamento. A calculadora do CustoKm já inclui os impostos no cálculo do lucro líquido.' },
            { q: 'Como calcular o lucro líquido como motorista de aplicativo?', a: 'Para calcular o lucro líquido, subtraia do faturamento bruto todos os custos: combustível, manutenção, seguro, IPVA, depreciação, parcela do carro e impostos. A calculadora Uber e 99 do CustoKm faz esse cálculo automaticamente e mostra quanto você realmente ganha por km, por hora e por mês.' },
          ]}
        />

        {/* SEO Content */}
        <div className="prose prose-invert prose-sm max-w-none mt-10 prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
          <h2>Custo por Km Uber e 99: Como Calcular o Custo Real</h2>
          <p>
            Muitos motoristas de aplicativo não sabem o custo real por quilômetro rodado no Uber ou 99.
            Sem essa informação, é impossível saber se você está tendo lucro ou prejuízo. A calculadora
            de custo por km do CustoKm mostra todos os custos e o lucro líquido mensal.
          </p>

          <h3>O que compõe o custo por km do motorista de aplicativo</h3>
          <ul>
            <li><strong>Combustível:</strong> O maior custo variável. Depende do preço e consumo do veículo</li>
            <li><strong>Manutenção:</strong> Óleo, pneus, pastilhas, revisões. Em média R$ 0,10 a R$ 0,20/km</li>
            <li><strong>Depreciação:</strong> Seu carro perde valor com o tempo e quilometragem</li>
            <li><strong>Seguro:</strong> Seguro com cobertura para app. Divida o anual por 12</li>
            <li><strong>IPVA + licenciamento:</strong> Divida o valor anual por 12</li>
            <li><strong>Parcela:</strong> Se o carro não é quitado</li>
          </ul>

          <h3>Impostos para motorista de Uber e 99</h3>
          <p>
            Motoristas podem ser MEI se o faturamento anual não ultrapassar R$ 81.000. O MEI paga
            R$ 82,05 a R$ 86,05/mês de DAS em 2026 (limite sobe para R$ 110.000 em 2027). Acima disso, migre para ME com Simples Nacional (~6%). A calculadora
            do CustoKm já inclui os impostos automaticamente no cálculo do lucro líquido.
          </p>

          <h3>Calculadora Uber e 99: valor mínimo por corrida</h3>
          <p>
            Use a meta de lucro líquido para descobrir o valor mínimo por km que você precisa aceitar.
            Se o app paga menos que seu custo por km, você está tendo prejuízo. A calculadora mostra
            exatamente quanto você precisa faturar por km para atingir sua meta mensal.
          </p>

          <p className="text-xs text-gray-600 mt-8">
            <strong>Aviso:</strong> Valores são estimativas. Custos reais variam conforme veículo, região e condições de uso.
          </p>
        </div>
      </div>
    </>
  );
}
