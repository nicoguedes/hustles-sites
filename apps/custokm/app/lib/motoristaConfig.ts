import { FUEL_PERIOD, FUEL_PERIOD_LABEL, type Combustivel } from '../data/fuel';

/**
 * Preferências do motorista salvas no navegador, compartilhadas pelas duas calculadoras.
 *
 * Regras de validade (o que o motorista digitou não pode vencer um dado mais novo):
 * - Preço do combustível digitado: vale por até 7 dias e só enquanto a média ANP for a
 *   mesma de quando foi digitado. Depois volta para a média ANP atual.
 * - Imposto digitado: vale só no ano em que foi digitado (o DAS muda todo ano).
 * - Dados do carro e da rotina (consumo, seguro, km/dia, metas…) não expiram.
 */

const STORAGE_KEY = 'custokm-motorista-config';
export const PRECO_TTL_DIAS = 7;

export interface MotoristaConfig {
  combustivel?: Combustivel;
  uf?: string;
  precoCombustivel?: number;
  precoManual?: boolean;
  /** Quando o preço foi digitado (ms) e qual período ANP estava vigente. */
  precoManualEm?: number;
  precoPeriodo?: string;
  consumoKm?: number;
  seguro?: number;
  manutencao?: number;
  parcela?: number;
  ipva?: number;
  depreciacao?: number;
  carroAlugado?: boolean;
  aluguelSemanal?: number;
  kmDia?: number;
  diasMes?: number;
  horasDia?: number;
  metaHora?: number;
  minutosPorKm?: number;
  minPorKm?: number;
  minCorrida?: number;
  maxBuscaKm?: number;
  impostoManual?: number | null;
  impostoAno?: number;
  vehicleName?: string;
}

function read(): MotoristaConfig {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

/** Lê as preferências já descartando o que venceu. `avisos` explica ao usuário o que mudou. */
export function loadConfig(): { config: MotoristaConfig; avisos: string[] } {
  const config = read();
  const avisos: string[] = [];

  if (config.precoManual) {
    const idadeDias = config.precoManualEm ? (Date.now() - config.precoManualEm) / 864e5 : Infinity;
    const anpMudou = config.precoPeriodo !== FUEL_PERIOD;
    if (idadeDias > PRECO_TTL_DIAS || anpMudou) {
      delete config.precoCombustivel;
      delete config.precoManual;
      delete config.precoManualEm;
      delete config.precoPeriodo;
      avisos.push(
        anpMudou
          ? `Saiu um preço médio mais novo da ANP (${FUEL_PERIOD_LABEL}), então trocamos o preço do combustível que você tinha digitado.`
          : `O preço do combustível que você digitou tinha mais de ${PRECO_TTL_DIAS} dias, então voltamos para a média ANP (${FUEL_PERIOD_LABEL}).`,
      );
    }
  }

  if (config.impostoManual != null && config.impostoAno !== new Date().getFullYear()) {
    delete config.impostoManual;
    delete config.impostoAno;
    avisos.push('O imposto que você digitou era de outro ano, então voltamos para o valor automático deste ano.');
  }

  return { config, avisos };
}

/** Mescla com o que está salvo (as duas calculadoras usam a mesma chave) e carimba datas. */
export function saveConfig(partial: MotoristaConfig) {
  try {
    const prev = read();
    const next: MotoristaConfig = { ...prev, ...partial };

    if (next.precoManual) {
      const mudou = !prev.precoManual || prev.precoCombustivel !== next.precoCombustivel;
      if (mudou || !next.precoManualEm) {
        next.precoManualEm = Date.now();
        next.precoPeriodo = FUEL_PERIOD;
      }
    } else {
      delete next.precoManualEm;
      delete next.precoPeriodo;
    }

    if (next.impostoManual != null) {
      if (prev.impostoManual !== next.impostoManual || !next.impostoAno) next.impostoAno = new Date().getFullYear();
    } else {
      delete next.impostoAno;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
}

/** Apaga tudo o que foi salvo — volta aos valores padrão atualizados. */
export function resetConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}
