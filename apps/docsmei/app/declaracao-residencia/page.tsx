'use client';

import { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LegalDisclaimer } from '../components/LegalDisclaimer';
import {
  createPdf,
  drawCenteredText,
  drawParagraph,
  drawSignatureLine,
  drawSpacer,
  downloadPdf,
  formatDateBR,
} from '../components/pdfUtils';

const STORAGE_KEY = 'docsmei:declaracao-residencia';

type FormState = {
  declarante: string;
  declaranteCpf: string;
  declaradoMesmo: boolean;
  declarado: string;
  declaradoCpf: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  cidadeAssinatura: string;
};

const initial: FormState = {
  declarante: '',
  declaranteCpf: '',
  declaradoMesmo: true,
  declarado: '',
  declaradoCpf: '',
  rua: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  uf: '',
  cep: '',
  cidadeAssinatura: '',
};

export default function DeclaracaoResidenciaPage() {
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

  const enderecoCompleto = `${form.rua || '[rua]'}, ${form.numero || '[nº]'}${form.complemento ? `, ${form.complemento}` : ''} - ${form.bairro || '[bairro]'}, ${form.cidade || '[cidade]'}/${form.uf || 'UF'} - CEP ${form.cep || '[cep]'}`;

  const declaradoNome = form.declaradoMesmo ? form.declarante : form.declarado;
  const declaradoCpfFinal = form.declaradoMesmo ? form.declaranteCpf : form.declaradoCpf;

  const corpoTexto = form.declaradoMesmo
    ? `Eu, ${form.declarante || '[nome do declarante]'}, portador(a) do CPF nº ${form.declaranteCpf || '[CPF]'}, declaro, sob as penas da lei, para os devidos fins, que sou residente e domiciliado(a) no endereço ${enderecoCompleto}.`
    : `Eu, ${form.declarante || '[nome do declarante]'}, portador(a) do CPF nº ${form.declaranteCpf || '[CPF]'}, declaro, sob as penas da lei, para os devidos fins, que ${declaradoNome || '[nome do declarado]'}, portador(a) do CPF nº ${declaradoCpfFinal || '[CPF]'}, é residente e domiciliado(a) no endereço ${enderecoCompleto}.`;

  const fechamento = `Por ser expressão da verdade, firmo a presente declaração, ciente de que a falsidade do seu conteúdo pode implicar na sanção penal prevista no art. 299 do Código Penal Brasileiro, conforme transcrito abaixo:

"Art. 299 - Omitir, em documento público ou particular, declaração que dele devia constar, ou nele inserir ou fazer inserir declaração falsa ou diversa da que devia ser escrita, com o fim de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante. Pena - reclusão, de um a cinco anos, e multa."`;

  const dataHoje = formatDateBR(new Date());

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const ctx = await createPdf();
      drawCenteredText(ctx, 'DECLARACAO DE RESIDENCIA', 16);
      drawSpacer(ctx, 20);
      drawParagraph(ctx, corpoTexto, { size: 12, lineHeight: 18 });
      drawSpacer(ctx, 14);
      drawParagraph(ctx, fechamento, { size: 11, lineHeight: 16 });
      drawSpacer(ctx, 24);
      drawParagraph(ctx, `${form.cidadeAssinatura || form.cidade || '[cidade]'}, ${dataHoje}.`, { size: 11 });
      drawSpacer(ctx, 30);
      drawSignatureLine(ctx, `${form.declarante || '[Nome do declarante]'}`);
      drawParagraph(ctx, `CPF: ${form.declaranteCpf || '[CPF]'}`, { size: 10 });
      await downloadPdf(ctx.doc, 'declaracao-residencia.pdf');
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
            name: 'Gerador de Declaração de Residência',
            url: 'https://docsmei.com/declaracao-residencia',
            description: 'Gere uma declaração de residência grátis em PDF.',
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
            name: 'Como gerar uma declaração de residência online',
            step: [
              { '@type': 'HowToStep', name: 'Preencher dados do declarante', text: 'Informe seu nome completo e CPF.' },
              { '@type': 'HowToStep', name: 'Preencher endereço', text: 'Digite o endereço completo que será declarado.' },
              { '@type': 'HowToStep', name: 'Baixar e imprimir', text: 'Clique em Baixar PDF, imprima e assine no espaço indicado.' },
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
                name: 'A declaração de residência é aceita pelo INSS?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim. O INSS aceita declaração de residência assinada de próprio punho como comprovante quando o segurado não possui contas em seu nome no endereço.' },
              },
              {
                '@type': 'Question',
                name: 'Posso declarar residência para outra pessoa?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim. Qualquer pessoa pode declarar que outra reside no mesmo endereço, desde que assine a declaração assumindo a responsabilidade pelo conteúdo.' },
              },
              {
                '@type': 'Question',
                name: 'Precisa de reconhecimento de firma em cartório?',
                acceptedAnswer: { '@type': 'Answer', text: 'Geralmente não. A maioria dos órgãos públicos aceita a declaração apenas com assinatura do próprio punho. Em algumas situações específicas, pode ser pedido reconhecimento.' },
              },
            ],
          }),
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Declaração de Residência', href: '/declaracao-residencia' }]} />

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white">
            Gerador de Declaração de Residência
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Crie em segundos uma declaração de residência em PDF para apresentar ao INSS, SUS, escola ou qualquer órgão que aceite esse documento.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Dados</h2>

            <Field label="Nome completo do declarante">
              <input
                type="text"
                value={form.declarante}
                onChange={(e) => update('declarante', e.target.value)}
                className={inputClass}
                placeholder="Maria da Silva"
              />
            </Field>
            <Field label="CPF do declarante">
              <input
                type="text"
                value={form.declaranteCpf}
                onChange={(e) => update('declaranteCpf', e.target.value)}
                className={inputClass}
                placeholder="000.000.000-00"
              />
            </Field>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.declaradoMesmo}
                onChange={(e) => update('declaradoMesmo', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">A declaração é para mim mesmo</span>
            </label>

            {!form.declaradoMesmo && (
              <>
                <Field label="Nome completo do declarado">
                  <input
                    type="text"
                    value={form.declarado}
                    onChange={(e) => update('declarado', e.target.value)}
                    className={inputClass}
                    placeholder="João Pereira"
                  />
                </Field>
                <Field label="CPF do declarado">
                  <input
                    type="text"
                    value={form.declaradoCpf}
                    onChange={(e) => update('declaradoCpf', e.target.value)}
                    className={inputClass}
                    placeholder="000.000.000-00"
                  />
                </Field>
              </>
            )}

            <h3 className="text-sm font-bold text-gray-900 dark:text-white pt-2">Endereço completo</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <Field label="Rua">
                  <input type="text" value={form.rua} onChange={(e) => update('rua', e.target.value)} className={inputClass} placeholder="Av. Paulista" />
                </Field>
              </div>
              <Field label="Número">
                <input type="text" value={form.numero} onChange={(e) => update('numero', e.target.value)} className={inputClass} placeholder="1000" />
              </Field>
            </div>
            <Field label="Complemento (opcional)">
              <input type="text" value={form.complemento} onChange={(e) => update('complemento', e.target.value)} className={inputClass} placeholder="Apto 42" />
            </Field>
            <Field label="Bairro">
              <input type="text" value={form.bairro} onChange={(e) => update('bairro', e.target.value)} className={inputClass} placeholder="Bela Vista" />
            </Field>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <Field label="Cidade">
                  <input type="text" value={form.cidade} onChange={(e) => update('cidade', e.target.value)} className={inputClass} placeholder="São Paulo" />
                </Field>
              </div>
              <Field label="UF">
                <input type="text" value={form.uf} onChange={(e) => update('uf', e.target.value.toUpperCase())} maxLength={2} className={inputClass} placeholder="SP" />
              </Field>
            </div>
            <Field label="CEP">
              <input type="text" value={form.cep} onChange={(e) => update('cep', e.target.value)} className={inputClass} placeholder="01310-100" />
            </Field>
            <Field label="Cidade da assinatura (opcional)">
              <input type="text" value={form.cidadeAssinatura} onChange={(e) => update('cidadeAssinatura', e.target.value)} className={inputClass} placeholder="Mesma cidade do endereço" />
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
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-6 text-sm text-gray-800 dark:text-gray-200 leading-relaxed shadow-inner">
              <p className="text-center font-bold text-base mb-6 uppercase">Declaração de Residência</p>
              <p className="mb-4 whitespace-pre-line">{corpoTexto}</p>
              <p className="mb-4 whitespace-pre-line text-xs text-gray-600 dark:text-gray-400">{fechamento}</p>
              <p className="mt-8">{form.cidadeAssinatura || form.cidade || '[cidade]'}, {dataHoje}.</p>
              <div className="mt-12 text-center">
                <p className="border-t border-gray-400 dark:border-gray-600 pt-2 inline-block min-w-[260px]">
                  {form.declarante || '[Nome do declarante]'}
                </p>
                <p className="text-xs mt-1">CPF: {form.declaranteCpf || '[CPF]'}</p>
              </div>
            </div>
          </div>
        </div>

        <LegalDisclaimer />

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Quando uma declaração de residência é aceita</h2>
          <p className="text-gray-600 dark:text-gray-400">
            A declaração de residência é um documento simples que serve para comprovar onde você
            mora quando você não tem contas no seu próprio nome (água, luz, telefone, internet) ou
            quando todas as contas estão no nome de outra pessoa da casa. Apesar de ser um documento
            informal, ela tem amparo na Lei nº 7.115/1983, que dispõe sobre a prova documental nos
            casos que indica.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Os principais órgãos e situações em que a declaração de residência costuma ser aceita são:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>INSS:</strong> para abertura de benefícios e atualização cadastral, especialmente quando o segurado mora com parentes.</li>
            <li><strong>SUS e postos de saúde:</strong> para vinculação a unidades básicas e cadastro no Cartão Nacional de Saúde.</li>
            <li><strong>Matrículas escolares:</strong> a maioria das escolas públicas aceita declaração para matricular filhos quando os responsáveis não têm contas em seu nome.</li>
            <li><strong>CRAS, Bolsa Família e CadÚnico:</strong> aceitos no cadastramento de programas sociais.</li>
            <li><strong>Inscrição em concursos públicos:</strong> alguns editais aceitam quando há justificativa.</li>
            <li><strong>Documentos do Detran e CNH:</strong> em estados que admitem essa modalidade de comprovação.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Quando NÃO é aceita</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Por outro lado, a declaração de residência geralmente não é suficiente para situações
            que exigem comprovação mais rigorosa, como:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Abertura de conta corrente em bancos (a maioria exige conta de consumo no seu nome)</li>
            <li>Financiamentos e empréstimos imobiliários</li>
            <li>Cadastro em operadoras de cartão de crédito</li>
            <li>Locação de imóveis comerciais ou residenciais (o locador geralmente exige comprovante oficial)</li>
            <li>Operações que envolvem transações imobiliárias</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Validade jurídica e responsabilidade</h2>
          <p className="text-gray-600 dark:text-gray-400">
            A Lei nº 7.115/1983 dá presunção de veracidade à declaração feita pelo próprio interessado
            ou por procurador bastante. Isso significa que a declaração tem valor jurídico e pode
            substituir documentos oficiais em muitos casos. Em contrapartida, o declarante assume
            responsabilidade civil e criminal pelo conteúdo: declarar informação falsa configura crime
            de falsidade ideológica, previsto no art. 299 do Código Penal, com pena de reclusão de
            um a cinco anos e multa.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Por isso o nosso modelo já inclui a citação do art. 299 logo após a declaração, deixando
            claro o caráter de responsabilidade assumido. Esse formato é o mais aceito pelos órgãos
            públicos brasileiros.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como usar a ferramenta</h2>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li>Preencha o nome completo e o CPF da pessoa que vai assinar (declarante).</li>
            <li>Se a declaração for sobre outra pessoa, desmarque a opção &quot;A declaração é para mim mesmo&quot; e preencha os dados do declarado.</li>
            <li>Informe o endereço completo: rua, número, complemento, bairro, cidade, UF e CEP.</li>
            <li>Confira a pré-visualização à direita.</li>
            <li>Clique em &quot;Baixar PDF&quot;, imprima e assine no espaço indicado. Pronto.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Perguntas frequentes</h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Preciso reconhecer firma em cartório?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Na maioria dos órgãos públicos, não. A assinatura do próprio punho é suficiente. Algumas
            instituições privadas ou processos específicos podem exigir reconhecimento de firma em
            cartório — verifique antes para não ter retrabalho.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Quanto tempo a declaração tem validade?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não existe prazo legal de validade. Na prática, a maioria dos órgãos considera a
            declaração válida por até 90 dias após a data de emissão. Se for usar para algo
            importante, gere uma nova com data recente.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso preencher à mão depois de imprimir?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim, mas o ideal é gerar com todos os dados pelo formulário e só assinar à mão. Isso
            evita erros, garante uniformidade do texto e dá uma aparência mais profissional ao
            documento.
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
