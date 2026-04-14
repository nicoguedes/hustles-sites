'use client';

import { useState, useCallback } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

const UNIDADES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const DEZ_A_DEZENOVE = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CENTENAS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

function ate999(n: number): string {
  if (n === 0) return '';
  if (n === 100) return 'cem';
  const c = Math.floor(n / 100);
  const d = Math.floor((n % 100) / 10);
  const u = n % 10;
  const partes: string[] = [];
  if (c > 0) partes.push(CENTENAS[c]);
  if (d === 1) {
    partes.push(DEZ_A_DEZENOVE[u]);
  } else {
    if (d > 1) partes.push(DEZENAS[d]);
    if (u > 0) {
      if (d > 1) partes.push('e ' + UNIDADES[u]);
      else partes.push(UNIDADES[u]);
    }
  }
  return partes.join(' e ').replace(' e e ', ' e ');
}

function inteiroPorExtenso(n: number): string {
  if (n === 0) return 'zero';
  if (n < 0 || n > 999999999) return '';
  const milhoes = Math.floor(n / 1000000);
  const milhares = Math.floor((n % 1000000) / 1000);
  const resto = n % 1000;
  const partes: string[] = [];
  if (milhoes > 0) {
    if (milhoes === 1) partes.push('um milhão');
    else partes.push(ate999(milhoes) + ' milhões');
  }
  if (milhares > 0) {
    if (milhares === 1) partes.push('mil');
    else partes.push(ate999(milhares) + ' mil');
  }
  if (resto > 0) {
    partes.push(ate999(resto));
  }
  return partes.join(' e ');
}

function valorPorExtenso(valor: number): string {
  if (valor < 0 || valor > 999999999.99) return '';
  const inteiro = Math.floor(valor);
  const centavos = Math.round((valor - inteiro) * 100);

  let texto = '';
  if (inteiro > 0) {
    texto = inteiroPorExtenso(inteiro);
    texto += inteiro === 1 ? ' real' : ' reais';
  }
  if (centavos > 0) {
    if (texto) texto += ' e ';
    texto += inteiroPorExtenso(centavos);
    texto += centavos === 1 ? ' centavo' : ' centavos';
  }
  if (!texto) texto = 'zero real';
  return texto;
}

const fmtBRL = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

export default function ReciboPage() {
  const [pagador, setPagador] = useState('');
  const [cpfPagador, setCpfPagador] = useState('');
  const [recebedor, setRecebedor] = useState('');
  const [cpfRecebedor, setCpfRecebedor] = useState('');
  const [valor, setValor] = useState(0);
  const [motivo, setMotivo] = useState('');
  const [data, setData] = useState(() => new Date().toISOString().split('T')[0]);
  const [cidade, setCidade] = useState('');
  const [copiado, setCopiado] = useState(false);
  const [gerandoPdf, setGerandoPdf] = useState(false);

  const extenso = valorPorExtenso(valor);
  const dataFmt = data
    ? new Date(data + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
    : '';

  const textoCompleto = [
    'RECIBO',
    '',
    `Valor: ${fmtBRL(valor)}`,
    '',
    `Recebi de ${pagador || '___________'}${cpfPagador ? `, CPF ${cpfPagador}` : ''}, a importância de ${fmtBRL(valor)}${extenso ? ` (${extenso})` : ''}, referente a ${motivo || '___________'}.`,
    '',
    `Para clareza firmo o presente recibo.`,
    '',
    `${cidade || '___________'}, ${dataFmt || '___________'}.`,
    '',
    '_______________________________',
    `${recebedor || '___________'}${cpfRecebedor ? `\nCPF: ${cpfRecebedor}` : ''}`,
  ].join('\n');

  const copiarTexto = useCallback(async () => {
    await navigator.clipboard.writeText(textoCompleto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1500);
  }, [textoCompleto]);

  const baixarPdf = useCallback(async () => {
    setGerandoPdf(true);
    try {
      const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595, 842]);
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      let y = 780;
      page.drawText('RECIBO', {
        x: 250,
        y,
        size: 24,
        font: fontBold,
        color: rgb(0.04, 0.59, 0.41),
      });

      y -= 50;
      page.drawText(`Valor: ${fmtBRL(valor)}`, { x: 50, y, size: 16, font: fontBold });

      y -= 50;
      const wrapText = (text: string, maxChars = 80): string[] => {
        const words = text.split(' ');
        const lines: string[] = [];
        let current = '';
        for (const w of words) {
          if ((current + ' ' + w).trim().length > maxChars) {
            lines.push(current.trim());
            current = w;
          } else {
            current = (current + ' ' + w).trim();
          }
        }
        if (current) lines.push(current);
        return lines;
      };

      const corpo = `Recebi de ${pagador || '___________'}${cpfPagador ? `, CPF ${cpfPagador}` : ''}, a importância de ${fmtBRL(valor)}${extenso ? ` (${extenso})` : ''}, referente a ${motivo || '___________'}.`;

      const linhas = wrapText(corpo, 75);
      for (const linha of linhas) {
        page.drawText(linha, { x: 50, y, size: 11, font });
        y -= 18;
      }

      y -= 20;
      page.drawText('Para clareza firmo o presente recibo.', { x: 50, y, size: 11, font });

      y -= 40;
      page.drawText(`${cidade || '___________'}, ${dataFmt || '___________'}.`, { x: 50, y, size: 11, font });

      y -= 80;
      page.drawLine({ start: { x: 150, y }, end: { x: 445, y }, thickness: 1 });
      y -= 18;
      page.drawText(recebedor || '___________', { x: 200, y, size: 11, font });
      if (cpfRecebedor) {
        y -= 16;
        page.drawText(`CPF: ${cpfRecebedor}`, { x: 200, y, size: 10, font });
      }

      const bytes = await pdfDoc.save();
      const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `recibo-${data}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setGerandoPdf(false);
    }
  }, [pagador, cpfPagador, recebedor, cpfRecebedor, valor, motivo, dataFmt, cidade, extenso, data]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Recibo - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/recibo',
            description: 'Crie recibos com valor por extenso e baixe em PDF.',
            applicationCategory: 'BusinessApplication',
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
            '@type': 'HowTo',
            name: 'Como gerar um recibo',
            description: 'Passo a passo para criar um recibo de pagamento.',
            step: [
              { '@type': 'HowToStep', position: 1, name: 'Passo 1', text: 'Informe os dados do pagador (quem paga)' },
              { '@type': 'HowToStep', position: 2, name: 'Passo 2', text: 'Informe os dados do recebedor (quem recebe)' },
              { '@type': 'HowToStep', position: 3, name: 'Passo 3', text: 'Preencha o valor, motivo, data e cidade' },
              { '@type': 'HowToStep', position: 4, name: 'Passo 4', text: 'Clique em Baixar PDF ou Copiar como texto' },
            ],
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
                name: 'O recibo gerado tem validade legal?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim. Um recibo simples assinado tem validade jurídica como prova de quitação de uma obrigação, conforme o Código Civil. Para transações comerciais habituais, no entanto, é necessária a emissão de Nota Fiscal.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre recibo e nota fiscal?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O recibo prova o pagamento entre as partes; a nota fiscal documenta a operação tributária e gera obrigação fiscal. Empresas e profissionais autônomos devem emitir nota fiscal nas operações comerciais, usando o recibo apenas para situações específicas.',
                },
              },
              {
                '@type': 'Question',
                name: 'Preciso reconhecer firma do recibo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não é obrigatório, mas o reconhecimento de firma em cartório aumenta a validade probatória do documento. Em valores altos ou casos sensíveis, é uma boa prática.',
                },
              },
              {
                '@type': 'Question',
                name: 'O valor por extenso é obrigatório?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não é legalmente obrigatório, mas é tradição em recibos e cheques porque dificulta alterações fraudulentas no valor numérico. Nosso gerador inclui automaticamente quando o valor é informado.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: 'Gerador de Recibo', href: '/geradores/recibo' },
        ]} />

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Recibo
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Crie recibos profissionais com valor por extenso e baixe em PDF.
          </p>
        </header>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Dados do recibo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do pagador</label>
              <input value={pagador} onChange={(e) => setPagador(e.target.value)} className={inputClass} placeholder="Quem está pagando" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CPF do pagador (opcional)</label>
              <input value={cpfPagador} onChange={(e) => setCpfPagador(e.target.value)} className={inputClass} placeholder="000.000.000-00" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do recebedor</label>
              <input value={recebedor} onChange={(e) => setRecebedor(e.target.value)} className={inputClass} placeholder="Quem está recebendo" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CPF do recebedor (opcional)</label>
              <input value={cpfRecebedor} onChange={(e) => setCpfRecebedor(e.target.value)} className={inputClass} placeholder="000.000.000-00" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Valor (R$)</label>
              <input type="number" min={0} step={0.01} value={valor} onChange={(e) => setValor(Number(e.target.value))} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Data</label>
              <input type="date" value={data} onChange={(e) => setData(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Motivo / descrição</label>
              <input value={motivo} onChange={(e) => setMotivo(e.target.value)} className={inputClass} placeholder="Ex.: serviços de consultoria" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cidade</label>
              <input value={cidade} onChange={(e) => setCidade(e.target.value)} className={inputClass} placeholder="Ex.: São Paulo" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border-2 border-emerald-200 dark:border-emerald-800 p-8 mb-6">
          <h2 className="text-2xl font-extrabold text-center text-emerald-700 dark:text-emerald-400 mb-6">RECIBO</h2>
          <p className="text-base font-semibold text-gray-900 dark:text-white mb-4">Valor: {fmtBRL(valor)}</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Recebi de <strong>{pagador || '___________'}</strong>
            {cpfPagador ? `, CPF ${cpfPagador}` : ''}, a importância de{' '}
            <strong>{fmtBRL(valor)}</strong>
            {extenso ? ` (${extenso})` : ''}, referente a{' '}
            <strong>{motivo || '___________'}</strong>.
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-6">Para clareza firmo o presente recibo.</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-10">
            {cidade || '___________'}, {dataFmt || '___________'}.
          </p>
          <div className="border-t border-gray-300 dark:border-gray-700 pt-3 mx-12">
            <p className="text-center text-sm font-semibold text-gray-900 dark:text-white">{recebedor || '___________'}</p>
            {cpfRecebedor && (
              <p className="text-center text-xs text-gray-500 dark:text-gray-400">CPF: {cpfRecebedor}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={baixarPdf}
            disabled={gerandoPdf}
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            {gerandoPdf ? 'Gerando...' : 'Baixar PDF'}
          </button>
          <button
            onClick={copiarTexto}
            className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
          >
            {copiado ? 'Copiado!' : 'Copiar como texto'}
          </button>
        </div>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <h2>O que é um recibo</h2>
          <p>
            O recibo é um documento informal que prova o pagamento de uma quantia
            entre duas partes. Ele descreve quem pagou, quem recebeu, o valor, o
            motivo, a data e o local da transação. No Brasil, é amplamente usado
            em situações como pagamento de aluguel, prestação de serviços
            esporádicos, devolução de valores, mensalidades e qualquer
            transferência informal de dinheiro. Tem validade legal como prova de
            quitação, embora não substitua a nota fiscal em operações comerciais
            habituais.
          </p>

          <h2>Validade jurídica do recibo</h2>
          <p>
            O recibo simples, mesmo sem reconhecimento de firma, tem validade
            como prova documental segundo o <strong>Código Civil brasileiro</strong>.
            Após pago, o recibo serve como comprovante de quitação e impede que
            o credor cobre novamente o mesmo valor. Para reforçar a validade
            probatória, recomenda-se incluir CPF das duas partes, descrição
            clara do motivo, valor numérico e por extenso, data e local. Em
            valores altos ou em casos com risco de litígio, o reconhecimento de
            firma em cartório é uma camada extra de segurança.
          </p>

          <h2>Quando usar recibo e quando emitir nota fiscal</h2>
          <p>
            O recibo é apropriado para transações pontuais entre pessoas físicas
            ou para situações em que a emissão de nota fiscal não é exigida —
            por exemplo, devolução de valores, empréstimos pessoais, troca de
            objetos. Para profissionais autônomos e empresas que prestam
            serviços ou vendem produtos de forma habitual, a nota fiscal é
            obrigatória e gera obrigações tributárias (ISS, ICMS, IRPJ etc.). O
            recibo pode acompanhar a nota fiscal, mas não a substitui.
            Profissionais MEI, por exemplo, devem emitir nota fiscal eletrônica
            (NFS-e) na maioria dos casos.
          </p>

          <h2>Erros comuns ao preencher um recibo</h2>
          <p>
            Alguns erros podem comprometer a validade do recibo. Os mais
            frequentes são: omitir o CPF das partes, deixar o motivo vago
            ("serviços prestados" sem detalhes), esquecer o valor por extenso
            (o que abre brecha para alterações fraudulentas), datar errado e
            não assinar. Sempre revise o documento antes de imprimir e
            assinar. Se o recibo cobrir várias prestações ou parcelas, deixe
            claro qual período está sendo quitado.
          </p>

          <h2>Por que incluir o valor por extenso</h2>
          <p>
            O valor por extenso é uma tradição que vem dos cheques bancários e
            tem função prática: dificulta alterações fraudulentas no valor
            numérico. Se alguém tentar adulterar "R$ 1.000,00" para "R$
            10.000,00", o texto "mil reais" continua a desmentir a
            modificação. Nosso gerador inclui automaticamente o valor por
            extenso conforme você digita, escrevendo corretamente "real",
            "reais", "centavo" ou "centavos" e tratando casos especiais como
            "cem", "mil" e "milhão".
          </p>

          <h2>Dicas para um recibo profissional</h2>
          <p>
            Use sempre cidade e data completas, descreva o motivo com clareza
            ("aluguel referente a março de 2026" é melhor que "aluguel"),
            inclua CPF de ambas as partes, mantenha cópia para suas
            referências, evite rasuras na versão impressa, e prefira o
            recibo em PDF quando possível para evitar perdas. Nosso gerador
            cuida da formatação automaticamente — basta preencher os campos e
            baixar o PDF pronto para impressão e assinatura.
          </p>

          <h2>Perguntas frequentes</h2>
          <h3>Posso usar este recibo para imposto de renda?</h3>
          <p>
            Sim, recibos são aceitos pela Receita Federal como prova de
            despesas dedutíveis quando aplicáveis (aluguel, pensão, despesas
            médicas, etc.). Guarde-os por pelo menos 5 anos.
          </p>
          <h3>Como preencher quando há dois pagadores?</h3>
          <p>
            Liste os dois nomes no campo de pagador, separados por "e".
            Inclua os dois CPFs no campo correspondente. Para situações
            complexas, é aconselhável emitir dois recibos ou consultar um
            advogado.
          </p>
          <h3>O recibo serve para holerite ou pagamento de funcionário?</h3>
          <p>
            Não. Para vínculo empregatício é necessário usar contracheque
            (holerite) com cálculo de impostos (INSS, IRRF, FGTS) e
            assinatura em livro de ponto. O recibo simples não substitui essas
            obrigações trabalhistas.
          </p>
        </div>
      </div>
    </>
  );
}
