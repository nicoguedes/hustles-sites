'use client';

import { useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LegalDisclaimer } from '../components/LegalDisclaimer';
import {
  createPdf,
  drawCenteredText,
  drawHeading,
  drawParagraph,
  drawSignatureLine,
  drawSpacer,
  downloadPdf,
  formatDateBR,
} from '../components/pdfUtils';

const STORAGE_KEY = 'docsmei:procuracao-simples';

type FormState = {
  outNome: string;
  outCpf: string;
  outRg: string;
  outEstadoCivil: string;
  outProfissao: string;
  outEndereco: string;
  recNome: string;
  recCpf: string;
  recRg: string;
  recProfissao: string;
  recEndereco: string;
  finalidade: string;
  poderes: string;
  prazo: string;
  cidade: string;
};

const initial: FormState = {
  outNome: '',
  outCpf: '',
  outRg: '',
  outEstadoCivil: 'solteiro(a)',
  outProfissao: '',
  outEndereco: '',
  recNome: '',
  recCpf: '',
  recRg: '',
  recProfissao: '',
  recEndereco: '',
  finalidade: '',
  poderes: '',
  prazo: '',
  cidade: '',
};

const sugestoesFinalidade = [
  'Retirar documentos pessoais (RG, CPF, CNH, certidões) em órgãos públicos',
  'Receber valores em meu nome perante instituições financeiras',
  'Representar-me em processos administrativos perante órgãos públicos',
  'Realizar matrícula escolar ou universitária em meu nome',
  'Acompanhar e dar entrada em pedidos de benefícios junto ao INSS',
];

export default function ProcuracaoSimplesPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setForm({ ...initial, ...JSON.parse(stored) });
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {}
  }, [form]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const dataHoje = formatDateBR(new Date());

  const textoOutorgante = useMemo(
    () =>
      `OUTORGANTE: ${form.outNome || '[nome do outorgante]'}, ${form.outEstadoCivil}, ${form.outProfissao || '[profissão]'}, portador(a) do RG nº ${form.outRg || '[RG]'} e inscrito(a) no CPF sob o nº ${form.outCpf || '[CPF]'}, residente e domiciliado(a) em ${form.outEndereco || '[endereço completo]'}.`,
    [form.outNome, form.outEstadoCivil, form.outProfissao, form.outRg, form.outCpf, form.outEndereco],
  );

  const textoOutorgado = useMemo(
    () =>
      `OUTORGADO(A): ${form.recNome || '[nome do procurador]'}, ${form.recProfissao || '[profissão]'}, portador(a) do RG nº ${form.recRg || '[RG]'} e inscrito(a) no CPF sob o nº ${form.recCpf || '[CPF]'}, residente e domiciliado(a) em ${form.recEndereco || '[endereço completo]'}.`,
    [form.recNome, form.recProfissao, form.recRg, form.recCpf, form.recEndereco],
  );

  const textoPoderes = useMemo(() => {
    const finalidade = form.finalidade.trim() || '[descreva a finalidade]';
    const poderes = form.poderes.trim();
    let texto = `Pelo presente instrumento particular de procuração, o OUTORGANTE nomeia e constitui o(a) OUTORGADO(A) acima qualificado(a) seu bastante procurador(a), conferindo-lhe poderes especiais para ${finalidade}.`;
    if (poderes) {
      texto += `\n\nPara o cumprimento da presente procuração, ficam concedidos os seguintes poderes específicos: ${poderes}.`;
    }
    texto += `\n\nO(A) OUTORGADO(A) poderá praticar todos os atos necessários ao fiel cumprimento do presente mandato, podendo assinar requerimentos, declarações, recibos e demais documentos necessários, sendo vedada a substabelecimento sem autorização expressa do OUTORGANTE.`;
    if (form.prazo.trim()) {
      texto += `\n\nA presente procuração tem validade até ${form.prazo}.`;
    } else {
      texto += `\n\nA presente procuração é concedida por prazo indeterminado, podendo ser revogada a qualquer momento pelo OUTORGANTE mediante notificação por escrito.`;
    }
    return texto;
  }, [form.finalidade, form.poderes, form.prazo]);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const ctx = await createPdf();
      drawCenteredText(ctx, 'PROCURACAO PARTICULAR', 16);
      drawSpacer(ctx, 20);
      drawHeading(ctx, 'Outorgante', 12);
      drawParagraph(ctx, textoOutorgante, { size: 11, lineHeight: 16 });
      drawSpacer(ctx, 8);
      drawHeading(ctx, 'Outorgado(a)', 12);
      drawParagraph(ctx, textoOutorgado, { size: 11, lineHeight: 16 });
      drawSpacer(ctx, 8);
      drawHeading(ctx, 'Dos poderes outorgados', 12);
      drawParagraph(ctx, textoPoderes, { size: 11, lineHeight: 16 });
      drawSpacer(ctx, 24);
      drawParagraph(ctx, `${form.cidade || '[cidade]'}, ${dataHoje}.`, { size: 11 });
      drawSpacer(ctx, 30);
      drawSignatureLine(ctx, `${form.outNome || '[Nome do outorgante]'} (Outorgante)`);
      drawSpacer(ctx, 8);
      drawParagraph(ctx, '(Reconhecer firma em cartorio quando exigido)', { size: 9, lineHeight: 12 });
      await downloadPdf(ctx.doc, 'procuracao-simples.pdf');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Procuração Simples',
            url: 'https://docsmei.com/procuracao-simples',
            description: 'Crie uma procuração particular grátis em PDF.',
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
            name: 'Como criar uma procuração simples',
            step: [
              { '@type': 'HowToStep', name: 'Identificar as partes', text: 'Preencha os dados do outorgante (quem dá os poderes) e do outorgado (quem recebe).' },
              { '@type': 'HowToStep', name: 'Definir a finalidade', text: 'Descreva claramente o que o procurador pode fazer em seu nome.' },
              { '@type': 'HowToStep', name: 'Imprimir e reconhecer firma', text: 'Imprima, assine e leve ao cartório se a finalidade exigir reconhecimento de firma.' },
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
                name: 'Procuração particular precisa de cartório?',
                acceptedAnswer: { '@type': 'Answer', text: 'A procuração particular não precisa ser feita em cartório, mas o reconhecimento de firma da assinatura do outorgante é frequentemente exigido por bancos, órgãos públicos e empresas. Para atos relacionados a imóveis e veículos de alto valor, é obrigatório procuração pública.' },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre procuração particular e pública?',
                acceptedAnswer: { '@type': 'Answer', text: 'A procuração particular é redigida pelo próprio outorgante e tem validade para a maioria dos atos administrativos. A procuração pública é lavrada por tabelião em cartório de notas e é obrigatória para alguns atos como compra e venda de imóveis e algumas operações com veículos.' },
              },
              {
                '@type': 'Question',
                name: 'Como revogar uma procuração?',
                acceptedAnswer: { '@type': 'Answer', text: 'A revogação pode ser feita por simples notificação por escrito ao outorgado e às instituições onde a procuração foi apresentada. Se a procuração foi registrada em cartório, a revogação também deve ser averbada.' },
              },
            ],
          }),
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Procuração Simples', href: '/procuracao-simples' }]} />

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white">
            Gerador de Procuração Simples
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Crie em minutos uma procuração particular para representação em atos cotidianos, retirada de documentos, recebimento de valores e outras finalidades.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Outorgante (quem dá os poderes)</h2>
            <Field label="Nome completo">
              <input type="text" value={form.outNome} onChange={(e) => update('outNome', e.target.value)} className={inputClass} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="CPF">
                <input type="text" value={form.outCpf} onChange={(e) => update('outCpf', e.target.value)} className={inputClass} placeholder="000.000.000-00" />
              </Field>
              <Field label="RG">
                <input type="text" value={form.outRg} onChange={(e) => update('outRg', e.target.value)} className={inputClass} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Estado civil">
                <select value={form.outEstadoCivil} onChange={(e) => update('outEstadoCivil', e.target.value)} className={inputClass}>
                  <option>solteiro(a)</option>
                  <option>casado(a)</option>
                  <option>divorciado(a)</option>
                  <option>viúvo(a)</option>
                  <option>união estável</option>
                </select>
              </Field>
              <Field label="Profissão">
                <input type="text" value={form.outProfissao} onChange={(e) => update('outProfissao', e.target.value)} className={inputClass} />
              </Field>
            </div>
            <Field label="Endereço completo">
              <input type="text" value={form.outEndereco} onChange={(e) => update('outEndereco', e.target.value)} className={inputClass} placeholder="Rua, número, bairro, cidade/UF, CEP" />
            </Field>

            <h2 className="text-lg font-bold text-gray-900 dark:text-white pt-3">Outorgado (procurador)</h2>
            <Field label="Nome completo">
              <input type="text" value={form.recNome} onChange={(e) => update('recNome', e.target.value)} className={inputClass} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="CPF">
                <input type="text" value={form.recCpf} onChange={(e) => update('recCpf', e.target.value)} className={inputClass} placeholder="000.000.000-00" />
              </Field>
              <Field label="RG">
                <input type="text" value={form.recRg} onChange={(e) => update('recRg', e.target.value)} className={inputClass} />
              </Field>
            </div>
            <Field label="Profissão">
              <input type="text" value={form.recProfissao} onChange={(e) => update('recProfissao', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Endereço completo">
              <input type="text" value={form.recEndereco} onChange={(e) => update('recEndereco', e.target.value)} className={inputClass} />
            </Field>

            <h2 className="text-lg font-bold text-gray-900 dark:text-white pt-3">Poderes outorgados</h2>
            <Field label="Finalidade">
              <textarea value={form.finalidade} onChange={(e) => update('finalidade', e.target.value)} rows={3} className={inputClass} placeholder="Descreva o que o procurador deve fazer" />
            </Field>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Sugestões rápidas:</p>
              <div className="flex flex-wrap gap-2">
                {sugestoesFinalidade.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update('finalidade', s)}
                    className="text-xs px-2.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                  >
                    {s.length > 50 ? s.slice(0, 50) + '...' : s}
                  </button>
                ))}
              </div>
            </div>
            <Field label="Poderes específicos (opcional)">
              <textarea value={form.poderes} onChange={(e) => update('poderes', e.target.value)} rows={3} className={inputClass} placeholder="Liste poderes adicionais, se houver" />
            </Field>
            <Field label="Prazo de validade (opcional)">
              <input type="text" value={form.prazo} onChange={(e) => update('prazo', e.target.value)} className={inputClass} placeholder="Ex: 31/12/2026 (deixe em branco para prazo indeterminado)" />
            </Field>
            <Field label="Cidade da assinatura">
              <input type="text" value={form.cidade} onChange={(e) => update('cidade', e.target.value)} className={inputClass} />
            </Field>

            <button
              onClick={handleDownload}
              disabled={generating}
              className="w-full px-6 py-3 mt-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all disabled:opacity-60"
            >
              {generating ? 'Gerando PDF...' : 'Baixar PDF'}
            </button>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 lg:sticky lg:top-20 self-start">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Pré-visualização</h2>
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-6 text-sm text-gray-800 dark:text-gray-200 leading-relaxed shadow-inner max-h-[700px] overflow-y-auto">
              <p className="text-center font-bold text-base mb-6 uppercase">Procuração Particular</p>
              <p className="font-semibold mb-1">Outorgante:</p>
              <p className="mb-4">{textoOutorgante.replace('OUTORGANTE: ', '')}</p>
              <p className="font-semibold mb-1">Outorgado(a):</p>
              <p className="mb-4">{textoOutorgado.replace('OUTORGADO(A): ', '')}</p>
              <p className="font-semibold mb-1">Dos poderes outorgados:</p>
              <p className="mb-4 whitespace-pre-line">{textoPoderes}</p>
              <p className="mt-6">{form.cidade || '[cidade]'}, {dataHoje}.</p>
              <div className="mt-12 text-center">
                <p className="border-t border-gray-400 dark:border-gray-600 pt-2 inline-block min-w-[260px]">
                  {form.outNome || '[Nome do outorgante]'} (Outorgante)
                </p>
                <p className="text-xs mt-2 text-gray-500">(Reconhecer firma em cartório quando exigido)</p>
              </div>
            </div>
          </div>
        </div>

        <LegalDisclaimer />

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">O que é uma procuração particular</h2>
          <p className="text-gray-600 dark:text-gray-400">
            A procuração particular é o documento pelo qual uma pessoa (chamada outorgante) concede
            poderes a outra (o outorgado, ou procurador) para representá-la na prática de
            determinados atos. Está prevista nos artigos 653 e seguintes do Código Civil Brasileiro
            e é uma das ferramentas mais utilizadas para resolver pendências quando o titular não
            pode estar presente — seja por viagem, doença, distância ou simplesmente falta de tempo.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A diferença para a procuração pública é que a particular é redigida e assinada pelo
            próprio interessado (ou por advogado), sem necessidade de comparecimento ao cartório
            de notas. Já a procuração pública é lavrada pelo tabelião em livro próprio, com fé
            pública. Para a maioria das situações cotidianas, a procuração particular com firma
            reconhecida é suficiente.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Quando precisa de procuração pública (cartório)</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Em algumas situações específicas, a lei exige procuração pública (lavrada em cartório)
            e a particular não é aceita. As principais são:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Compra, venda, doação ou hipoteca de imóveis:</strong> sempre exige procuração pública.</li>
            <li><strong>Constituição de garantias reais:</strong> hipoteca, alienação fiduciária, etc.</li>
            <li><strong>Casamento por procuração:</strong> exige escritura pública.</li>
            <li><strong>Atos perante alguns órgãos específicos:</strong> conforme regulamentação interna.</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Para tudo o mais — retirada de documentos, recebimento de valores em bancos, matrícula
            escolar, processos administrativos no INSS, atendimento em órgãos públicos — a
            procuração particular é suficiente, geralmente com reconhecimento de firma.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Reconhecimento de firma</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O reconhecimento de firma é o ato pelo qual o cartório de notas atesta que a assinatura
            constante no documento pertence à pessoa indicada. Embora a Lei da Desburocratização
            (Lei 13.726/2018) tenha dispensado o reconhecimento de firma em diversas situações,
            muitos órgãos e empresas ainda exigem essa formalidade na hora de aceitar uma procuração.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Existem dois tipos: por <strong>autenticidade</strong> (quando o outorgante assina na
            frente do tabelião) e por <strong>semelhança</strong> (quando o cartório compara com a
            firma já cadastrada). O reconhecimento por autenticidade é o mais seguro e o mais
            recomendado para atos de relevância.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Validade e revogação</h2>
          <p className="text-gray-600 dark:text-gray-400">
            A procuração pode ter prazo determinado (você define uma data de validade) ou prazo
            indeterminado (vale até ser revogada). O outorgante pode revogar a procuração a qualquer
            tempo, bastando comunicar formalmente o procurador e as instituições onde a procuração
            foi apresentada. A morte do outorgante também extingue automaticamente a procuração.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            É boa prática limitar a validade da procuração ao tempo estritamente necessário para a
            finalidade. Procurações &quot;genéricas e por prazo indeterminado&quot; oferecem riscos
            desnecessários se cair em mãos erradas.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como usar a ferramenta</h2>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li>Preencha os dados completos do outorgante (quem está concedendo os poderes).</li>
            <li>Preencha os dados completos do outorgado (quem vai receber e exercer os poderes).</li>
            <li>Descreva claramente a finalidade da procuração. Use as sugestões prontas como ponto de partida.</li>
            <li>Defina o prazo de validade ou deixe em branco para prazo indeterminado.</li>
            <li>Baixe o PDF, imprima e assine. Se necessário, leve ao cartório para reconhecimento de firma.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Perguntas frequentes</h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">A procuração particular tem validade jurídica?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. A procuração particular é prevista no Código Civil e tem plena validade jurídica
            para a maioria dos atos. O que pode ser exigido é o reconhecimento de firma da
            assinatura, dependendo do órgão ou da operação.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso colocar mais de um procurador?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. É possível nomear mais de um procurador, e a procuração pode estabelecer se eles
            atuam em conjunto, separadamente ou de forma sucessiva. Para casos com múltiplos
            procuradores, recomendamos consultar um advogado para redigir a cláusula adequada.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">A procuração pode ser usada após a morte do outorgante?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. A morte do outorgante extingue automaticamente a procuração, mesmo que a data de
            validade ainda esteja em curso. Para atos pós-óbito, é necessário inventário e nomeação
            de inventariante.
          </p>
        </div>
      </div>
    </>
  );
}

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
