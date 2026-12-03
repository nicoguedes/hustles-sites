#!/usr/bin/env python3
"""
Atualiza as tarifas ESTIMADAS de corridas Uber/99 do simulador do CustoKm
(apps/custokm/app/data/tarifas.json) a partir de recibos reais publicados nos
dados abertos da Câmara dos Deputados (Cota para Exercício da Atividade
Parlamentar — CEAP).

Pipeline
  1. Baixa https://www.camara.leg.br/cotas/Ano-AAAA.csv.zip do ano corrente (e do
     anterior, se a janela de 6 meses atravessar o ano).
  2. Seleciona despesas de táxi/app com fornecedor Uber ou 99 e recibo em PDF,
     emitidas na janela (padrão: últimos 6 meses).
  3. Sorteia uma amostra limitada (padrão: 800 PDFs; recibos da 99 têm prioridade
     porque são raros) e baixa com educação: poucas conexões, timeout, retentativas,
     User-Agent "custokm-tarifas".
  4. Extrai o texto com `pdftotext -layout` (poppler-utils) e lê km, minutos,
     valor, categoria, data e cidade de cada recibo.
  5. Ajusta, por categoria, valor ≈ base + R$/km × km + R$/min × min com regressão
     de mediana (IRLS / L1, coeficientes não negativos). Faixa baixo/alto = p20/p80
     da razão real ÷ previsto. Fator por cidade = mediana da razão nos recibos Uber
     da cidade, encolhida em direção a 1 quando a amostra é pequena.
  6. Aplica travas de segurança (ver GUARDRAILS abaixo). Se alguma falhar, sai com
     código 1 e NÃO sobrescreve o tarifas.json.

Só números agregados vão para o repositório: nenhum PDF, texto de recibo ou nome
de pessoa é gravado no JSON.

Uso
  python3 apps/custokm/scripts/tarifas/atualizar.py [--max-pdfs 800] [--meses 6]
      [--workdir DIR] [--saida CAMINHO] [--resumo resumo.md] [--dry-run]
      [--sem-comparacao]

Requisitos: Python 3.9+ (só biblioteca padrão) e o binário `pdftotext`.
"""

from __future__ import annotations

import argparse
import concurrent.futures as cf
import csv
import datetime as dt
import io
import json
import math
import os
import random
import re
import shutil
import statistics
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import http.client
import urllib.request
import zipfile
from pathlib import Path

# ---------------------------------------------------------------------------
# Configuração
# ---------------------------------------------------------------------------

AQUI = Path(__file__).resolve().parent
SAIDA_PADRAO = AQUI.parent.parent / 'app' / 'data' / 'tarifas.json'

URL_CSV = 'https://www.camara.leg.br/cotas/Ano-{ano}.csv.zip'
USER_AGENT = 'custokm-tarifas/1.0 (+https://custokm.com.br; atualização mensal de estimativas)'

CONCORRENCIA = 3          # downloads simultâneos de PDF
PAUSA_ENTRE_REQ = 0.3     # segundos de pausa de cada worker entre requisições
TIMEOUT = 30              # segundos por requisição
RETENTATIVAS = 3

# Travas de segurança (GUARDRAILS)
MIN_RECIBOS_CORE = 40           # mínimo de recibos usados no ajuste de UberX e 99Pop
MIN_TAXA_LEITURA = 0.60         # recibos lidos ÷ PDFs baixados (histórico: ~0,90)
MIN_TAXA_DOWNLOAD = 0.70        # PDFs baixados ÷ PDFs tentados
MAX_VARIACAO_CORE = 0.25        # variação máx. do preço de 10 km / 20 min (UberX, 99Pop)
MIN_RECIBOS_CATEGORIA = 6       # abaixo disso, categoria não-core herda o valor anterior
MIN_RECIBOS_REGRESSAO = 16      # não-core com menos que isso: escala da categoria econômica
LIMITES = {                     # faixas plausíveis por coeficiente (R$)
    'base': (0.0, 20.0),
    'porKm': (0.3, 8.0),
    'porMin': (0.0, 3.0),
    'minima': (3.0, 40.0),
    'preco10km20min': (8.0, 200.0),
}
LIMITES_FAIXA = {'baixo': (0.5, 0.99), 'alto': (1.01, 2.0)}

# Encolhimento do fator de cidade: f = 1 + (mediana − 1) × n / (n + K)
K_ENCOLHIMENTO = 10

# Categorias do simulador → (app, nomes da categoria no recibo, core?)
CATEGORIAS = [
    # chave, grupo, campo, app, nome exibido, nomes no recibo (minúsculos), core
    ('uberx', 'economica', 'uber', 'uber', 'UberX', {'uberx', 'uber x'}, True),
    ('pop', 'economica', 'noventaENove', '99', '99Pop', {'pop'}, True),
    ('comfort', 'conforto', 'uber', 'uber', 'Uber Comfort', {'comfort', 'uber comfort'}, False),
    ('plus', 'conforto', 'noventaENove', '99', '99Plus', {'plus'}, False),
    ('black', 'premium', 'uber', 'uber', 'Uber Black', {'black', 'uber black'}, False),
    ('premier', 'premium', 'noventaENove', '99', '99Premier', {'premier', 'top'}, False),
]

# Cidades do simulador: padrões "Cidade - UF" encontrados nos endereços do recibo Uber
CIDADES = [
    ('sao-paulo', 'São Paulo', r'(São Paulo|Osasco|Guarulhos|Santo André|São Bernardo do Campo|'
                               r'São Caetano do Sul|Barueri|Diadema|Taboão da Serra)\s*-\s*SP\b'),
    ('rio-de-janeiro', 'Rio de Janeiro', r'(Rio de Janeiro|Niterói|São Gonçalo|Duque de Caxias)\s*-\s*RJ\b'),
    ('belo-horizonte', 'Belo Horizonte', r'(Belo Horizonte|Confins|Contagem|Nova Lima|Lagoa Santa)\s*-\s*MG\b'),
    ('brasilia', 'Brasília', r'-\s*DF\b'),
    ('porto-alegre', 'Porto Alegre', r'(Porto Alegre|Canoas)\s*-\s*RS\b'),
    ('salvador', 'Salvador', r'(Salvador|Lauro de Freitas)\s*-\s*BA\b'),
    ('curitiba', 'Curitiba', r'(Curitiba|São José dos Pinhais|Pinhais)\s*-\s*PR\b'),
]

MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto',
         'setembro', 'outubro', 'novembro', 'dezembro']
MESES_ABREV = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']


class Falha(Exception):
    """Erro operacional (rede, ferramenta ausente...)."""


def log(*a):
    print(*a, file=sys.stderr, flush=True)


# ---------------------------------------------------------------------------
# Download
# ---------------------------------------------------------------------------

def baixar(url: str, destino: Path, *, valida=None) -> bool:
    """Baixa `url` para `destino` com retentativas e backoff. Retorna True se ok."""
    for tentativa in range(1, RETENTATIVAS + 1):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                dados = r.read()
            if valida and not valida(dados):
                return False  # conteúdo inesperado: não adianta tentar de novo
            tmp = destino.with_suffix(destino.suffix + '.part')
            tmp.write_bytes(dados)
            tmp.replace(destino)
            return True
        except urllib.error.HTTPError as e:
            if e.code in (403, 404, 410):
                return False
            espera = 2 ** tentativa
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError, http.client.HTTPException):
            # inclui IncompleteRead (download cortado no meio): tenta de novo
            espera = 2 ** tentativa
        if tentativa < RETENTATIVAS:
            time.sleep(espera)
    return False


def baixar_csv(ano: int, workdir: Path) -> Path:
    destino = workdir / f'Ano-{ano}.csv.zip'
    if destino.exists() and time.time() - destino.stat().st_mtime < 12 * 3600:
        log(f'  CSV {ano}: usando cache {destino}')
        return destino
    url = URL_CSV.format(ano=ano)
    log(f'  CSV {ano}: baixando {url}')
    ok = baixar(url, destino, valida=lambda d: d[:2] == b'PK')
    if not ok:
        raise Falha(f'não foi possível baixar {url}')
    return destino


# ---------------------------------------------------------------------------
# Seleção de recibos no CSV da CEAP
# ---------------------------------------------------------------------------

RE_UBER = re.compile(r'\bUBER\b|UBER DO BRASIL')
RE_99 = re.compile(r'^\s*99\b|\b99\s*(POP|TECNOLOGIA|TAXIS?|APP)\b')


def app_do_fornecedor(fornecedor: str) -> str | None:
    f = fornecedor.upper()
    if 'POSTO' in f or 'COMB' in f:
        return None
    if RE_UBER.search(f):
        return 'uber'
    if RE_99.search(f):
        return '99'
    return None


def selecionar(zips: list[Path], inicio: dt.date, fim: dt.date) -> list[dict]:
    vistos = set()
    out = []
    for z in zips:
        with zipfile.ZipFile(z) as zf:
            nome = next(n for n in zf.namelist() if n.lower().endswith('.csv'))
            with zf.open(nome) as fh:
                leitor = csv.DictReader(io.TextIOWrapper(fh, encoding='utf-8-sig', newline=''), delimiter=';')
                for row in leitor:
                    desc = (row.get('txtDescricao') or '').upper()
                    if 'TÁXI' not in desc and 'TAXI' not in desc:
                        continue
                    app = app_do_fornecedor(row.get('txtFornecedor') or '')
                    if not app:
                        continue
                    url = (row.get('urlDocumento') or '').strip()
                    if not url.lower().endswith('.pdf'):
                        continue
                    try:
                        emissao = dt.date.fromisoformat((row.get('datEmissao') or '')[:10])
                    except ValueError:
                        continue
                    if not (inicio <= emissao <= fim) or url in vistos:
                        continue
                    vistos.add(url)
                    out.append({'url': url, 'app': app, 'emissao': emissao.isoformat()})
    return out


def amostrar(sel: list[dict], maximo: int, semente: int) -> list[dict]:
    """Prioriza a 99 (rara na base): até 45% da cota; o resto é Uber."""
    rnd = random.Random(semente)
    noventa = [s for s in sel if s['app'] == '99']
    uber = [s for s in sel if s['app'] == 'uber']
    rnd.shuffle(noventa)
    rnd.shuffle(uber)
    n99 = min(len(noventa), int(maximo * 0.45))
    nuber = min(len(uber), maximo - n99)
    n99 = min(len(noventa), maximo - nuber)  # sobra de Uber volta para a 99
    return noventa[:n99] + uber[:nuber]


def id_doc(url: str) -> str:
    return re.sub(r'[^\w.-]', '_', url.rstrip('/').split('/')[-1])


def baixar_pdfs(amostra: list[dict], pasta: Path) -> list[dict]:
    pasta.mkdir(parents=True, exist_ok=True)
    trava = threading.Lock()
    feitos = [0]

    def um(item):
        destino = pasta / id_doc(item['url'])
        ok = destino.exists() and destino.stat().st_size > 0
        if not ok:
            try:
                ok = baixar(item['url'], destino, valida=lambda d: d[:5] == b'%PDF-')
            except Exception as e:  # um recibo com problema nunca derruba a execução
                log(f'  aviso: falha ao baixar {item["url"]}: {e}')
                ok = False
            time.sleep(PAUSA_ENTRE_REQ)
        with trava:
            feitos[0] += 1
            if feitos[0] % 50 == 0:
                log(f'  PDFs: {feitos[0]}/{len(amostra)}')
        return dict(item, pdf=str(destino) if ok else None)

    with cf.ThreadPoolExecutor(max_workers=CONCORRENCIA) as ex:
        return list(ex.map(um, amostra))


def pdf_para_texto(pdf: str) -> str | None:
    try:
        r = subprocess.run(['pdftotext', '-layout', '-q', pdf, '-'], capture_output=True, timeout=60)
    except (subprocess.TimeoutExpired, OSError):
        return None
    if r.returncode != 0:
        return None
    return r.stdout.decode('utf-8', errors='ignore')


# ---------------------------------------------------------------------------
# Leitura dos recibos (formatos de 2026)
#   Uber: "UberX 24.58 Quilômetros, 38 minutes" (ou "| 38") + "Preço da viagem",
#         "Taxa de intermediação", "Custo fixo".
#   99:   "Detalhes 17,7 km | 22 min" + "Valor da corrida" + "escolher o Pop".
# ---------------------------------------------------------------------------

def num(s: str) -> float:
    return float(s.replace('.', '').replace(',', '.'))


def data_recibo(texto: str) -> dt.date | None:
    m = re.search(r'(\d{1,2}) de ([a-zç]{3})[a-zç]*\.? de (20\d\d)', texto, re.I)
    if not m:
        m = re.search(r'\b(\d{1,2}) ([a-zç]{3})[a-zç]*\.?,? (20\d\d)', texto, re.I)
    if m:
        mes = m.group(2).lower()
        if mes in MESES_ABREV:
            try:
                return dt.date(int(m.group(3)), MESES_ABREV.index(mes) + 1, int(m.group(1)))
            except ValueError:
                return None
    m = re.search(r'\b(\d{1,2})/(\d{1,2})/(20\d\d)\b', texto)
    if m:
        try:
            return dt.date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
        except ValueError:
            return None
    return None


def cidade_recibo(trecho: str) -> str:
    """Cidade do simulador onde a corrida aconteceu; 'outra' ou '?' se não der."""
    plano = re.sub(r'\s+', ' ', trecho)
    achadas = {cid for cid, _, pad in CIDADES if re.search(pad, plano)}
    if len(achadas) == 1:
        return achadas.pop()
    if achadas:
        return 'outra'  # corrida intermunicipal entre regiões diferentes
    return 'outra' if re.search(r' - [A-Z]{2}\b', plano) else '?'


RE_AEROPORTO = re.compile(r'(sobretaxa|taxa|cobrança extra)[^\n]{0,40}aeroporto', re.I)


def ler_recibo(texto: str) -> dict | None:
    linhas = [re.sub(r'\s+', ' ', l).strip() for l in texto.split('\n')]
    linhas = [l for l in linhas if l]
    t = '\n'.join(linhas)
    rec: dict = {}
    m = re.search(r'([\d.]+) Quilômetros\s*[,|]\s*(\d+)', t)
    if m and 'Uber' in t:
        rec['app'] = 'uber'
        rec['km'] = float(m.group(1))
        rec['min'] = int(m.group(2))
        idx = next(i for i, l in enumerate(linhas) if 'Quilômetros' in l)
        antes = linhas[idx].split(m.group(1))[0].strip()
        rec['prod'] = antes if antes else (linhas[idx - 1] if idx else '?')

        def g(rotulo):
            mm = re.search(rotulo + r' -?R\$ ?([\d.,]+)', t)
            return num(mm.group(1)) if mm else None

        preco = g('Preço da viagem')
        if preco is None:
            return None
        # O que o passageiro paga antes de cupons/créditos
        rec['valor'] = preco + (g('Taxa de intermediação') or 0) + (g('Custo fixo') or 0)
        rec['cidade'] = cidade_recibo(t.split('Quilômetros', 1)[1][:600])
    else:
        m = re.search(r'Detalhes ([\d.,]+) km \| (\d+) min', t)
        if not m:
            return None
        rec['app'] = '99'
        rec['km'] = num(m.group(1))
        rec['min'] = int(m.group(2))
        v = re.search(r'Valor da corrida R\$ ?([\d.,]+)', t)
        if not v:
            return None
        rec['valor'] = num(v.group(1))
        pr = (re.search(r'escolher o (\w[\w ]*)', t)
              or re.search(r'\n(?:o )?(Pop Expresso|Pop|Negocia|Plus|Moto|Comfort|Top|Premier|Taxi)\n', t))
        rec['prod'] = pr.group(1).strip() if pr else '?'
        rec['cidade'] = '?'  # recibos da 99 não trazem a cidade
    rec['aeroporto'] = bool(RE_AEROPORTO.search(t))
    d = data_recibo(t)
    rec['data'] = d.isoformat() if d else None
    return rec


# ---------------------------------------------------------------------------
# Ajuste estatístico
# ---------------------------------------------------------------------------

def resolver(A, y, w):
    """Mínimos quadrados ponderados (equações normais, eliminação com pivô)."""
    n = len(A[0])
    M = [[sum(r[i] * r[j] * wi for r, wi in zip(A, w)) for j in range(n)] for i in range(n)]
    v = [sum(r[i] * yi * wi for r, yi, wi in zip(A, y, w)) for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i]))
        M[i], M[p] = M[p], M[i]
        v[i], v[p] = v[p], v[i]
        if abs(M[i][i]) < 1e-12:
            raise ValueError('sistema singular')
        for j in range(i + 1, n):
            f = M[j][i] / M[i][i]
            for k in range(i, n):
                M[j][k] -= f * M[i][k]
            v[j] -= f * v[i]
    x = [0.0] * n
    for i in reversed(range(n)):
        x[i] = (v[i] - sum(M[i][k] * x[k] for k in range(i + 1, n))) / M[i][i]
    return x


def regressao_mediana(recs):
    """valor ≈ base + a·km + b·min por IRLS (L1). Coeficiente negativo → fixa em 0 e reajusta."""
    ativos = [0, 1, 2]
    while True:
        A = [[[1.0, r['km'], float(r['min'])][j] for j in ativos] for r in recs]
        y = [r['valor'] for r in recs]
        w = [1.0] * len(recs)
        for _ in range(40):
            x = resolver(A, y, w)
            w = [1 / max(0.5, abs(yi - sum(a * c for a, c in zip(ai, x)))) for ai, yi in zip(A, y)]
        coef = [0.0, 0.0, 0.0]
        for j, c in zip(ativos, x):
            coef[j] = c
        neg = [j for j in ativos if coef[j] < 0]
        if not neg or len(ativos) == 1:
            return coef
        ativos.remove(min(neg, key=lambda j: coef[j]))


def percentil(a, q):
    a = sorted(a)
    if not a:
        return float('nan')
    i = (len(a) - 1) * q
    lo = int(i)
    return a[lo] + (a[min(lo + 1, len(a) - 1)] - a[lo]) * (i - lo)


def confianca(n: int) -> str:
    return 'alta' if n >= 40 else 'média' if n >= 16 else 'baixa'


def utilizavel(r: dict) -> bool:
    return (r['valor'] and 0.5 < r['km'] < 60 and r['min'] >= 2 and not r['aeroporto']
            and 0.8 < r['valor'] / r['km'] < 12)


def preco_ref(t: dict) -> float:
    return t['base'] + 10 * t['porKm'] + 20 * t['porMin']


# ---------------------------------------------------------------------------
# Rótulos de período em PT-BR
# ---------------------------------------------------------------------------

def mes_ano_abrev(d: dt.date) -> str:
    return f'{MESES_ABREV[d.month - 1]}/{d.year}'


def periodo_extenso(a: dt.date, b: dt.date) -> str:
    if (a.year, a.month) == (b.year, b.month):
        return f'{MESES[a.month - 1]} de {a.year}'
    if a.year == b.year:
        return f'{MESES[a.month - 1]} a {MESES[b.month - 1]} de {b.year}'
    return f'{MESES[a.month - 1]} de {a.year} a {MESES[b.month - 1]} de {b.year}'


def brl(v: float) -> str:
    return f'R$ {v:,.2f}'.replace(',', 'X').replace('.', ',').replace('X', '.')


# ---------------------------------------------------------------------------
# Principal
# ---------------------------------------------------------------------------

def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--max-pdfs', type=int, default=800)
    ap.add_argument('--meses', type=int, default=6, help='janela móvel de emissão (meses)')
    ap.add_argument('--workdir', help='pasta de trabalho/cache (padrão: temporária, apagada ao fim)')
    ap.add_argument('--saida', default=str(SAIDA_PADRAO))
    ap.add_argument('--resumo', help='grava o resumo em Markdown neste arquivo (para issue/log)')
    ap.add_argument('--dry-run', action='store_true', help='não grava o JSON')
    ap.add_argument('--sem-comparacao', action='store_true',
                    help='ignora a trava de variação vs. JSON atual (uso manual, ex.: 1ª geração)')
    ap.add_argument('--hoje', help='data de referência AAAA-MM-DD (testes)')
    args = ap.parse_args()

    resumo: list[str] = []
    erros: list[str] = []
    avisos: list[str] = []

    def emitir_resumo(status: str):
        texto = '\n'.join([f'## Atualização de tarifas Uber/99 — {status}', ''] + resumo)
        print(texto)
        if args.resumo:
            Path(args.resumo).write_text(texto + '\n', encoding='utf-8')

    if not shutil.which('pdftotext'):
        resumo.append('- Erro: `pdftotext` (poppler-utils) não encontrado.')
        emitir_resumo('ERRO')
        return 2

    hoje = dt.date.fromisoformat(args.hoje) if args.hoje else dt.datetime.now(dt.timezone.utc).date()
    m0 = hoje.year * 12 + (hoje.month - 1) - args.meses
    inicio = dt.date(m0 // 12, m0 % 12 + 1, 1)
    fim = hoje

    temp = None
    if args.workdir:
        workdir = Path(args.workdir)
        workdir.mkdir(parents=True, exist_ok=True)
    else:
        temp = tempfile.mkdtemp(prefix='custokm-tarifas-')
        workdir = Path(temp)

    saida = Path(args.saida)
    atual = json.loads(saida.read_text(encoding='utf-8')) if saida.exists() else None

    try:
        log(f'Janela de emissão: {inicio} a {fim}')
        zips = [baixar_csv(ano, workdir) for ano in range(inicio.year, fim.year + 1)]
        sel = selecionar(zips, inicio, fim)
        n_sel = {'uber': sum(s['app'] == 'uber' for s in sel), '99': sum(s['app'] == '99' for s in sel)}
        log(f'Recibos com PDF na janela: {len(sel)} (Uber {n_sel["uber"]}, 99 {n_sel["99"]})')
        amostra = amostrar(sel, args.max_pdfs, semente=hoje.year * 100 + hoje.month)
        log(f'Amostra: {len(amostra)} PDFs — baixando (concorrência {CONCORRENCIA})...')
        baixados = baixar_pdfs(amostra, workdir / 'pdf')
        ok = [b for b in baixados if b['pdf']]

        recibos = []
        lidos_por_app = {'uber': 0, '99': 0}
        baixados_por_app = {'uber': 0, '99': 0}
        for b in ok:
            baixados_por_app[b['app']] += 1
            texto = pdf_para_texto(b['pdf'])
            rec = ler_recibo(texto) if texto else None
            if not rec:
                continue
            lidos_por_app[b['app']] += 1
            rec['emissao'] = b['emissao']
            recibos.append(rec)
    except Falha as e:
        resumo.append(f'- Erro operacional: {e}')
        emitir_resumo('ERRO')
        return 2
    finally:
        if temp:
            shutil.rmtree(temp, ignore_errors=True)

    taxa_dl = len(ok) / len(amostra) if amostra else 0
    taxa_leitura = len(recibos) / len(ok) if ok else 0
    resumo += [
        f'- Janela de emissão: {inicio.isoformat()} a {fim.isoformat()}',
        f'- Recibos Uber/99 com PDF na janela: {len(sel)} (Uber {n_sel["uber"]}, 99 {n_sel["99"]})',
        f'- PDFs sorteados: {len(amostra)} · baixados: {len(ok)} ({taxa_dl:.0%})',
        f'- Recibos lidos: {len(recibos)} ({taxa_leitura:.0%} dos PDFs) — '
        f'Uber {lidos_por_app["uber"]}/{baixados_por_app["uber"]}, 99 {lidos_por_app["99"]}/{baixados_por_app["99"]}',
        '',
    ]
    if not amostra:
        erros.append('nenhum recibo Uber/99 com PDF na janela')
    if taxa_dl < MIN_TAXA_DOWNLOAD:
        erros.append(f'só {taxa_dl:.0%} dos PDFs baixados (mín. {MIN_TAXA_DOWNLOAD:.0%})')
    if taxa_leitura < MIN_TAXA_LEITURA:
        erros.append(f'taxa de leitura dos recibos {taxa_leitura:.0%} < {MIN_TAXA_LEITURA:.0%} '
                     '(o formato do recibo pode ter mudado)')

    # ---- ajuste por categoria ----
    atuais = {}
    if atual:
        for chave, grupo, campo, *_ in CATEGORIAS:
            atuais[chave] = (atual.get('categorias', {}).get(grupo) or {}).get(campo)

    tarifas: dict[str, dict | None] = {}
    usados: dict[str, list] = {}
    razoes: dict[str, list] = {}
    for chave, grupo, campo, app, nome, nomes, core in CATEGORIAS:
        rs = [r for r in recibos if r['app'] == app and r['prod'].lower() in nomes and utilizavel(r)]
        anterior = atuais.get(chave)
        problema = None
        t = None
        metodo = None
        if len(rs) >= MIN_RECIBOS_CATEGORIA:
            curtas = [r['valor'] for r in rs if r['km'] < 2.5]
            if len(curtas) >= 5:
                minima = round(percentil(curtas, 0.25), 1)
            elif anterior:
                minima = anterior['minima']
            else:
                minima = None
            t = {'nome': nome, 'minima': minima, 'amostras': len(rs), 'confianca': confianca(len(rs))}
            econ = tarifas.get('uberx' if app == 'uber' else 'pop')
            if core or len(rs) >= MIN_RECIBOS_REGRESSAO:
                metodo = 'regressao'
                try:
                    coef = regressao_mediana(rs)
                except ValueError:
                    coef = [float('nan')] * 3
                problema = checar(dict(t, base=coef[0], porKm=coef[1], porMin=coef[2]))
            if (metodo is None or problema) and not core and econ:
                # Amostra pequena (ou regressão instável): mesma forma da categoria
                # econômica do app, multiplicada pela mediana da razão real ÷ econômica.
                metodo = 'escala'
                k = statistics.median(r['valor'] / preco_t(econ, r) for r in rs)
                coef = [econ['base'] * k, econ['porKm'] * k, econ['porMin'] * k]
                problema = checar(dict(t, base=coef[0], porKm=coef[1], porMin=coef[2]))
            t.update(base=round(coef[0], 2), porKm=round(coef[1], 2), porMin=round(coef[2], 2), metodo=metodo)
        else:
            problema = f'só {len(rs)} recibos (mín. {MIN_RECIBOS_CATEGORIA})'

        if core:
            if len(rs) < MIN_RECIBOS_CORE:
                erros.append(f'{nome}: só {len(rs)} recibos utilizáveis (mín. {MIN_RECIBOS_CORE})')
            elif problema:
                erros.append(f'{nome}: coeficiente absurdo — {problema}')
        elif problema:
            if anterior:
                avisos.append(f'{nome}: {problema} → mantido o valor anterior')
                t = dict(anterior, herdado=True)
            elif app == '99':
                avisos.append(f'{nome}: {problema} → sem estimativa')
                t = None
            else:
                erros.append(f'{nome}: {problema} e não há valor anterior')
        if t and t.get('minima') is None:
            # Sem corridas curtas nem valor anterior: premissa = mínima da econômica × 1,2
            econ = tarifas.get('uberx' if app == 'uber' else 'pop')
            t['minima'] = round(econ['minima'] * 1.2, 1) if econ else 8.0
            avisos.append(f'{nome}: mínima sem amostra → premissa econômica × 1,2')
        if t:
            t = {k: t[k] for k in ('nome', 'base', 'porKm', 'porMin', 'minima', 'amostras', 'confianca',
                                   'metodo', 'herdado') if k in t}
        tarifas[chave] = t
        if t and not t.get('herdado'):
            usados[chave] = rs
            razoes[chave] = [r['valor'] / preco_t(t, r) for r in rs]

    # ---- faixa por app (p20/p80 da razão real ÷ previsto, categorias com n ≥ 16) ----
    faixa = {}
    for app in ('uber', '99'):
        pool = [q for c in CATEGORIAS if c[3] == app and len(razoes.get(c[0], [])) >= 16
                for q in razoes[c[0]]]
        if len(pool) >= 30:
            faixa[app] = {'baixo': round(percentil(pool, 0.2), 2), 'alto': round(percentil(pool, 0.8), 2)}
        elif atual:
            faixa[app] = atual['faixa'][app]
            avisos.append(f'faixa {app}: amostra pequena → mantida a anterior')
        else:
            erros.append(f'faixa {app}: amostra pequena ({len(pool)})')
            continue
        for k, (lo, hi) in LIMITES_FAIXA.items():
            if not lo <= faixa[app][k] <= hi:
                erros.append(f'faixa {app}.{k} = {faixa[app][k]} fora de [{lo}, {hi}]')

    # ---- fatores por cidade (recibos Uber; razão vs. modelo nacional da categoria) ----
    por_cidade: dict[str, list] = {}
    for chave in ('uberx', 'comfort', 'black'):
        for r, q in zip(usados.get(chave, []), razoes.get(chave, [])):
            por_cidade.setdefault(r['cidade'], []).append(q)
    total_usados = sum(len(v) for v in usados.values())
    cidades = []
    for cid, nome, _ in CIDADES:
        qs = por_cidade.get(cid, [])
        n = len(qs)
        mediana = statistics.median(qs) if qs else 1.0
        fator = round(1 + (mediana - 1) * n / (n + K_ENCOLHIMENTO), 2)
        if not 0.7 <= fator <= 1.5:
            erros.append(f'fator de {nome} = {fator} fora de [0,7; 1,5]')
        cidades.append({'id': cid, 'nome': nome, 'fator': fator, 'amostras': n, 'confianca': confianca(n),
                        'medianaBruta': round(mediana, 3)})
    cidades.append({'id': 'outra', 'nome': 'Outra cidade (média)', 'fator': 1.0,
                    'amostras': total_usados, 'confianca': 'média'})

    # ---- trava de variação vs. JSON atual ----
    resumo.append('### 10 km / 20 min (centro da faixa, média nacional, sem dinâmica)')
    resumo.append('')
    resumo.append('| Categoria | n | Antes | Agora | Variação | base · R$/km · R$/min · mínima |')
    resumo.append('|---|---:|---:|---:|---:|---|')
    for chave, grupo, campo, app, nome, nomes, core in CATEGORIAS:
        t = tarifas.get(chave)
        ant = atuais.get(chave)
        p_ant = preco_ref(ant) if ant else None
        p_nov = preco_ref(t) if t else None
        var = (p_nov / p_ant - 1) if (p_ant and p_nov) else None
        if core and var is not None and abs(var) > MAX_VARIACAO_CORE and not args.sem_comparacao:
            erros.append(f'{nome}: 10 km/20 min variou {var:+.0%} (limite ±{MAX_VARIACAO_CORE:.0%})')
        elif not core and var is not None and abs(var) > MAX_VARIACAO_CORE and not (t or {}).get('herdado'):
            avisos.append(f'{nome}: 10 km/20 min variou {var:+.0%} (categoria não-core, só aviso)')
        comps = (f'{t["base"]:.2f} · {t["porKm"]:.2f} · {t["porMin"]:.2f} · {t["minima"]:.2f}'
                 + (' (herdado)' if t.get('herdado') else f' ({t.get("metodo")})')) if t else '—'
        resumo.append(f'| {nome}{" (core)" if core else ""} | {t["amostras"] if t else 0} | '
                      f'{brl(p_ant) if p_ant else "—"} | {brl(p_nov) if p_nov else "—"} | '
                      f'{f"{var:+.1%}" if var is not None else "—"} | {comps} |')
    resumo.append('')
    resumo.append('### Faixa (real ÷ previsto, p20–p80)')
    resumo.append('')
    for app, f in faixa.items():
        ant = (atual or {}).get('faixa', {}).get(app)
        resumo.append(f'- {app}: {f["baixo"]:.2f}–{f["alto"]:.2f}' + (f' (antes {ant["baixo"]:.2f}–{ant["alto"]:.2f})' if ant else ''))
    resumo.append('')
    resumo.append('### Fatores por cidade (recibos Uber)')
    resumo.append('')
    resumo.append('| Cidade | n | mediana bruta | fator | antes |')
    resumo.append('|---|---:|---:|---:|---:|')
    ant_cid = {c['id']: c for c in (atual or {}).get('cidades', [])}
    for c in cidades:
        a = ant_cid.get(c['id'])
        antes = f'{a["fator"]:.2f}' if a else '—'
        resumo.append(f'| {c["nome"]} | {c["amostras"]} | {c.get("medianaBruta", 1.0):.2f} | {c["fator"]:.2f} | {antes} |')
    resumo.append('')

    # ---- período coberto (datas das corridas, presas à janela) ----
    datas = sorted(dt.date.fromisoformat(r['data'] or r['emissao'])
                   for chave in usados for r in usados[chave])
    datas = [d for d in datas if inicio <= d <= fim] or [inicio, fim]
    p_ini, p_fim = datas[0], datas[-1]

    if avisos:
        resumo.append('### Avisos')
        resumo += [f'- {a}' for a in avisos] + ['']
    if erros:
        resumo.append('### Travas que falharam (tarifas.json NÃO foi alterado)')
        resumo += [f'- {e}' for e in erros] + ['']
        emitir_resumo('BLOQUEADA')
        return 1

    agora = dt.datetime.now(dt.timezone.utc)
    for c in cidades:
        c.pop('medianaBruta', None)
    saida_json = {
        'versao': 1,
        'generatedAt': agora.replace(microsecond=0).isoformat().replace('+00:00', 'Z'),
        'atualizadoEm': mes_ano_abrev(hoje),
        'periodoAmostra': periodo_extenso(p_ini, p_fim),
        'periodo': {'inicio': p_ini.isoformat(), 'fim': p_fim.isoformat()},
        'janelaEmissao': {'inicio': inicio.isoformat(), 'fim': fim.isoformat()},
        'fonte': {
            'descricao': 'CEAP — Câmara dos Deputados, dados abertos (recibos Uber/99 em PDF)',
            'arquivos': [URL_CSV.format(ano=a) for a in range(inicio.year, fim.year + 1)],
        },
        'amostra': {
            'selecionados': len(sel),
            'pdfsSorteados': len(amostra),
            'pdfsBaixados': len(ok),
            'recibosLidos': len(recibos),
            'taxaLeitura': round(taxa_leitura, 3),
            'recibosUsados': total_usados,
        },
        'categorias': {
            'economica': {'uber': tarifas['uberx'], 'noventaENove': tarifas['pop']},
            'conforto': {'uber': tarifas['comfort'], 'noventaENove': tarifas['plus']},
            'premium': {'uber': tarifas['black'], 'noventaENove': tarifas['premier']},
        },
        'faixa': faixa,
        'cidades': cidades,
    }
    resumo.append(f'- Período das corridas: {saida_json["periodoAmostra"]} · atualizado em {saida_json["atualizadoEm"]}')
    if args.dry_run:
        resumo.append('- --dry-run: tarifas.json não foi gravado')
        emitir_resumo('OK (dry-run)')
        return 0
    tmp = saida.with_suffix('.json.tmp')
    tmp.write_text(json.dumps(saida_json, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    tmp.replace(saida)
    resumo.append(f'- Gravado: {saida}')
    emitir_resumo('OK')
    return 0


def checar(t: dict) -> str | None:
    """Devolve a descrição do primeiro coeficiente fora da faixa plausível (ou None)."""
    for campo, (lo, hi) in LIMITES.items():
        v = preco_ref(t) if campo == 'preco10km20min' else t[campo]
        if v is None and campo == 'minima':
            continue  # mínima ausente é tratada à parte (premissa)
        if v is None or not math.isfinite(v) or not (lo <= v <= hi):
            return f'{campo} = {v if v is None else round(v, 3)} fora de [{lo}, {hi}]'
    return None


def preco_t(t: dict, r: dict) -> float:
    return t['base'] + t['porKm'] * r['km'] + t['porMin'] * r['min']


if __name__ == '__main__':
    sys.exit(main())
