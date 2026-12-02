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
  formatBRL,
  reportPdfError,
} from '../components/pdfUtils';
import { formatDateLong, isoToBR, trimEndPunct, useTodayLong, valorPorExtenso } from '../components/docUtils';
import { DocInput, Field, inputClass } from '../components/FormFields';
import { webAppJsonLd } from '../components/seo';

const ORDINAIS = [
  'PRIMEIRA', 'SEGUNDA', 'TERCEIRA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÉTIMA', 'OITAVA', 'NONA', 'DÉCIMA',
  'DÉCIMA PRIMEIRA', 'DÉCIMA SEGUNDA', 'DÉCIMA TERCEIRA', 'DÉCIMA QUARTA', 'DÉCIMA QUINTA',
];

const STORAGE_KEY = 'docsmei:contrato-servicos';

type FormState = {
  contrNome: string;
  contrDoc: string;
  contrEndereco: string;
  contrRepresentante: string;
  contrdaNome: string;
  contrdaDoc: string;
  contrdaEndereco: string;
  contrdaRepresentante: string;
  objeto: string;
  valor: number;
  formaPagamento: string;
  dataInicio: string;
  dataFim: string;
  prazoIndeterminado: boolean;
  obrigacoesExtras: string;
  cidadeForo: string;
  ufForo: string;
  cidadeAssinatura: string;
};

const initial: FormState = {
  contrNome: '',
  contrDoc: '',
  contrEndereco: '',
  contrRepresentante: '',
  contrdaNome: '',
  contrdaDoc: '',
  contrdaEndereco: '',
  contrdaRepresentante: '',
  objeto: '',
  valor: 0,
  formaPagamento: 'pagamento à vista via Pix em até 5 dias após a entrega',
  dataInicio: '',
  dataFim: '',
  prazoIndeterminado: false,
  obrigacoesExtras: '',
  cidadeForo: '',
  ufForo: '',
  cidadeAssinatura: '',
};

export default function ContratoPrestacaoServicosPage() {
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

  const dataHoje = useTodayLong();

  const erroDatas =
    !form.prazoIndeterminado && form.dataInicio && form.dataFim && form.dataFim < form.dataInicio
      ? 'A data de término é anterior à data de início.'
      : null;

  const clausulas = useMemo(() => {
    const prazoTexto = form.prazoIndeterminado
      ? 'O presente contrato vigora por prazo indeterminado, a contar da data de sua assinatura.'
      : `O presente contrato tem início em ${isoToBR(form.dataInicio) || '[data de início]'} e término em ${isoToBR(form.dataFim) || '[data de término]'}.`;
    const objeto = trimEndPunct(form.objeto);
    const pagamento = trimEndPunct(form.formaPagamento) || '[condições de pagamento]';

    const lista = [
      {
        titulo: 'DAS PARTES',
        texto: `Pelo presente instrumento particular, de um lado ${form.contrNome || '[CONTRATANTE]'}, inscrito(a) no CPF/CNPJ sob o nº ${form.contrDoc || '[doc]'}, com sede/domicílio em ${form.contrEndereco || '[endereço]'}${form.contrRepresentante ? `, neste ato representado(a) por ${form.contrRepresentante}` : ''}, doravante denominado(a) CONTRATANTE; e, de outro lado, ${form.contrdaNome || '[CONTRATADA]'}, inscrito(a) no CPF/CNPJ sob o nº ${form.contrdaDoc || '[doc]'}, com sede/domicílio em ${form.contrdaEndereco || '[endereço]'}${form.contrdaRepresentante ? `, neste ato representado(a) por ${form.contrdaRepresentante}` : ''}, doravante denominado(a) CONTRATADA, têm entre si justo e contratado o seguinte:`,
      },
      {
        titulo: 'DO OBJETO',
        texto: `O presente contrato tem por objeto a prestação, pela CONTRATADA à CONTRATANTE, dos seguintes serviços: ${objeto || '[descrição detalhada do serviço a ser prestado]'}.`,
      },
      {
        titulo: 'DO PREÇO E DA FORMA DE PAGAMENTO',
        texto: `Pelo serviço prestado, a CONTRATANTE pagará à CONTRATADA o valor total de ${formatBRL(form.valor)} (${form.valor > 0 ? valorPorExtenso(form.valor) : '[valor por extenso]'}), nas seguintes condições: ${pagamento}. O atraso no pagamento ensejará a cobrança de multa de 2% (dois por cento) sobre o valor em atraso, acrescida de juros de mora de 1% (um por cento) ao mês.`,
      },
      {
        titulo: 'DO PRAZO',
        texto: prazoTexto,
      },
      {
        titulo: 'DAS OBRIGAÇÕES DA CONTRATADA',
        texto: 'A CONTRATADA se obriga a: (a) prestar os serviços com zelo, qualidade técnica e dentro dos prazos acordados; (b) cumprir todas as exigências legais e regulamentares aplicáveis à atividade exercida; (c) responsabilizar-se por todos os encargos trabalhistas, previdenciários, fiscais e comerciais decorrentes do presente contrato; (d) manter sigilo sobre informações confidenciais a que tiver acesso; (e) comunicar prontamente à CONTRATANTE qualquer fato relevante que possa afetar a execução dos serviços.',
      },
      {
        titulo: 'DAS OBRIGAÇÕES DA CONTRATANTE',
        texto: 'A CONTRATANTE se obriga a: (a) efetuar os pagamentos nas datas e condições estabelecidas; (b) fornecer à CONTRATADA todas as informações e materiais necessários à correta execução dos serviços; (c) comunicar prontamente qualquer divergência ou inconformidade percebida na prestação dos serviços; (d) respeitar a autonomia técnica da CONTRATADA na execução do trabalho.',
      },
      {
        titulo: 'DA INDEPENDÊNCIA E NÃO VÍNCULO EMPREGATÍCIO',
        texto: 'O presente contrato tem natureza estritamente civil, não gerando qualquer vínculo empregatício, de subordinação ou de exclusividade entre as partes. A CONTRATADA atua de forma autônoma, com seus próprios meios e a seu próprio risco, sendo responsável por todos os encargos sociais, trabalhistas, previdenciários e tributários decorrentes da sua atividade.',
      },
      {
        titulo: 'DA RESCISÃO',
        texto: 'O presente contrato poderá ser rescindido por qualquer das partes, a qualquer tempo, mediante notificação prévia de 30 (trinta) dias. O descumprimento de qualquer cláusula contratual ensejará a rescisão imediata, ficando a parte infratora sujeita ao pagamento de multa equivalente a 20% (vinte por cento) do valor total do contrato, sem prejuízo das perdas e danos apurados.',
      },
      {
        titulo: 'DA CONFIDENCIALIDADE',
        texto: 'As partes se comprometem a manter sigilo sobre todas as informações confidenciais a que tiverem acesso em razão do presente contrato, obrigando-se a não divulgá-las a terceiros, salvo por ordem judicial ou autorização expressa e por escrito da outra parte. A obrigação de sigilo permanece válida pelo prazo de 2 (dois) anos após o término do contrato.',
      },
      {
        titulo: 'DA PROTEÇÃO DE DADOS (LGPD)',
        texto: 'As partes se comprometem a tratar todos os dados pessoais a que tiverem acesso em decorrência deste contrato em estrita observância à Lei Geral de Proteção de Dados (Lei nº 13.709/2018), adotando as medidas técnicas e organizacionais necessárias para garantir a segurança das informações e respeitar os direitos dos titulares de dados.',
      },
      ...(form.obrigacoesExtras.trim()
        ? [{
            titulo: 'DAS OBRIGAÇÕES ADICIONAIS',
            texto: form.obrigacoesExtras.trim(),
          }]
        : []),
      {
        titulo: 'DAS DISPOSIÇÕES GERAIS',
        texto: 'Qualquer alteração ao presente contrato somente terá validade se feita por escrito, mediante termo aditivo assinado por ambas as partes. A tolerância de uma das partes quanto ao descumprimento de qualquer cláusula não constituirá novação ou renúncia ao direito de exigir o cumprimento integral do contrato. Se qualquer cláusula vier a ser declarada nula ou inexequível, as demais permanecerão em pleno vigor.',
      },
      {
        titulo: 'DO FORO',
        texto: `Fica eleito o foro da Comarca de ${form.cidadeForo || '[cidade]'}/${form.ufForo || 'UF'}, com renúncia expressa a qualquer outro, por mais privilegiado que seja, para dirimir quaisquer dúvidas ou controvérsias oriundas do presente contrato.`,
      },
    ];
    return lista.map((c, i) => ({ ...c, titulo: `CLÁUSULA ${ORDINAIS[i]} - ${c.titulo}` }));
  }, [form]);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const ctx = await createPdf();
      drawCenteredText(ctx, 'CONTRATO DE PRESTAÇÃO DE SERVIÇOS', 14);
      drawSpacer(ctx, 20);

      for (const c of clausulas) {
        drawHeading(ctx, c.titulo, 11);
        drawParagraph(ctx, c.texto, { size: 10, lineHeight: 14 });
        drawSpacer(ctx, 6);
      }

      drawSpacer(ctx, 12);
      drawParagraph(ctx, `E, por estarem assim justas e contratadas, as partes assinam o presente instrumento em duas vias de igual teor e forma, na presença de duas testemunhas.`, { size: 10, lineHeight: 14 });
      drawSpacer(ctx, 8);
      drawParagraph(ctx, `${form.cidadeAssinatura || form.cidadeForo || '[cidade]'}, ${formatDateLong(new Date())}.`, { size: 10 });
      drawSpacer(ctx, 30);

      drawSignatureLine(ctx, form.contrNome || '[CONTRATANTE]');
      drawSpacer(ctx, 16);
      drawSignatureLine(ctx, form.contrdaNome || '[CONTRATADA]');
      drawSpacer(ctx, 24);
      drawHeading(ctx, 'Testemunhas', 11);
      drawSignatureLine(ctx, 'Nome: ____________________  CPF: ____________________');
      drawSpacer(ctx, 8);
      drawSignatureLine(ctx, 'Nome: ____________________  CPF: ____________________');

      await downloadPdf(ctx.doc, 'contrato-prestacao-servicos.pdf');
    } catch (err) {
      reportPdfError(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webAppJsonLd({
              name: 'Gerador de Contrato de Prestação de Serviços',
              path: '/contrato-prestacao-servicos',
              description: 'Crie um contrato de prestação de serviços profissional em PDF.',
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'Como criar um contrato de prestação de serviços',
            step: [
              { '@type': 'HowToStep', name: 'Identificação das partes', text: 'Preencha os dados completos do contratante e da contratada.' },
              { '@type': 'HowToStep', name: 'Definição do objeto', text: 'Descreva detalhadamente o serviço a ser prestado.' },
              { '@type': 'HowToStep', name: 'Valor e prazo', text: 'Defina o valor, a forma de pagamento e o prazo de execução.' },
              { '@type': 'HowToStep', name: 'Foro e assinatura', text: 'Defina o foro de eleição, baixe o PDF e assine na presença de duas testemunhas.' },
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
                name: 'Contrato de prestação de serviços precisa ser registrado em cartório?',
                acceptedAnswer: { '@type': 'Answer', text: 'Não. O contrato de prestação de serviços tem validade entre as partes desde a assinatura, sem necessidade de registro em cartório. Esse registro pode ser feito para dar publicidade a terceiros, mas é opcional.' },
              },
              {
                '@type': 'Question',
                name: 'O contrato de prestação de serviços gera vínculo empregatício?',
                acceptedAnswer: { '@type': 'Answer', text: 'Não, desde que sejam observados os requisitos da relação civil: autonomia técnica, ausência de subordinação, ausência de habitualidade ou exclusividade. Caso essas características estejam presentes, há risco de descaracterização e reconhecimento de vínculo trabalhista.' },
              },
              {
                '@type': 'Question',
                name: 'Quantas vias devem ser assinadas?',
                acceptedAnswer: { '@type': 'Answer', text: 'O ideal é assinar duas vias de igual teor e forma, uma para cada parte. A presença de duas testemunhas é recomendada para reforçar a validade jurídica.' },
              },
            ],
          }),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Contrato de Prestação de Serviços', href: '/contrato-prestacao-servicos' }]} />

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white">
            Contrato de Prestação de Serviços
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Modelo profissional com 12 cláusulas (13 com obrigações adicionais) para formalizar a prestação de serviços entre pessoa física, MEI ou empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Contratante</h2>
            <Field label="Nome ou razão social"><input type="text" value={form.contrNome} onChange={(e) => update('contrNome', e.target.value)} className={inputClass} /></Field>
            <DocInput
              label="CPF ou CNPJ"
              value={form.contrDoc}
              onChange={(v) => update('contrDoc', v)}
              onCnpjFound={(info) => setForm((f) => ({ ...f, contrNome: info.razaoSocial || f.contrNome, contrEndereco: info.endereco || f.contrEndereco }))}
            />
            <Field label="Endereço completo"><input type="text" value={form.contrEndereco} onChange={(e) => update('contrEndereco', e.target.value)} className={inputClass} /></Field>
            <Field label="Representante legal (se PJ)"><input type="text" value={form.contrRepresentante} onChange={(e) => update('contrRepresentante', e.target.value)} className={inputClass} placeholder="Nome do sócio ou administrador" /></Field>

            <h2 className="text-base font-bold text-gray-900 dark:text-white pt-3">Contratada</h2>
            <Field label="Nome ou razão social"><input type="text" value={form.contrdaNome} onChange={(e) => update('contrdaNome', e.target.value)} className={inputClass} /></Field>
            <DocInput
              label="CPF ou CNPJ"
              value={form.contrdaDoc}
              onChange={(v) => update('contrdaDoc', v)}
              onCnpjFound={(info) => setForm((f) => ({ ...f, contrdaNome: info.razaoSocial || f.contrdaNome, contrdaEndereco: info.endereco || f.contrdaEndereco }))}
            />
            <Field label="Endereço completo"><input type="text" value={form.contrdaEndereco} onChange={(e) => update('contrdaEndereco', e.target.value)} className={inputClass} /></Field>
            <Field label="Representante legal (se PJ)"><input type="text" value={form.contrdaRepresentante} onChange={(e) => update('contrdaRepresentante', e.target.value)} className={inputClass} /></Field>

            <h2 className="text-base font-bold text-gray-900 dark:text-white pt-3">Objeto e valor</h2>
            <Field label="Objeto do contrato (descrição do serviço)">
              <textarea value={form.objeto} onChange={(e) => update('objeto', e.target.value)} rows={4} className={inputClass} placeholder="Descreva detalhadamente o serviço a ser prestado" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Valor total (R$)">
                <input type="number" min={0} step="0.01" value={form.valor} onChange={(e) => update('valor', Math.max(0, Number(e.target.value) || 0))} className={inputClass} />
              </Field>
              <Field label="Forma de pagamento">
                <input type="text" value={form.formaPagamento} onChange={(e) => update('formaPagamento', e.target.value)} className={inputClass} />
              </Field>
            </div>

            <h2 className="text-base font-bold text-gray-900 dark:text-white pt-3">Prazo</h2>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.prazoIndeterminado} onChange={(e) => update('prazoIndeterminado', e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">Prazo indeterminado</span>
            </label>
            {!form.prazoIndeterminado && (
              <div className="grid grid-cols-2 gap-3">
                <Field label="Data de início"><input type="date" value={form.dataInicio} onChange={(e) => update('dataInicio', e.target.value)} className={inputClass} /></Field>
                <Field label="Data de término" error={erroDatas}><input type="date" min={form.dataInicio || undefined} value={form.dataFim} onChange={(e) => update('dataFim', e.target.value)} className={inputClass} /></Field>
              </div>
            )}

            <Field label="Obrigações adicionais (opcional)">
              <textarea value={form.obrigacoesExtras} onChange={(e) => update('obrigacoesExtras', e.target.value)} rows={3} className={inputClass} placeholder="Cláusulas específicas, especificações técnicas, prazos parciais, etc." />
            </Field>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <Field label="Cidade do foro"><input type="text" value={form.cidadeForo} onChange={(e) => update('cidadeForo', e.target.value)} className={inputClass} /></Field>
              </div>
              <Field label="UF"><input type="text" maxLength={2} value={form.ufForo} onChange={(e) => update('ufForo', e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))} className={inputClass} /></Field>
            </div>
            <Field label="Cidade da assinatura (opcional)"><input type="text" value={form.cidadeAssinatura} onChange={(e) => update('cidadeAssinatura', e.target.value)} className={inputClass} /></Field>

            <button
              onClick={handleDownload}
              disabled={generating}
              className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all disabled:opacity-60"
            >
              {generating ? 'Gerando PDF...' : 'Baixar PDF'}
            </button>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 lg:sticky lg:top-20 self-start">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Pré-visualização</h2>
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-6 text-xs text-gray-800 dark:text-gray-200 leading-relaxed shadow-inner max-h-[700px] overflow-y-auto">
              <p className="text-center font-bold text-sm mb-5 uppercase">Contrato de Prestação de Serviços</p>
              {clausulas.map((c) => (
                <div key={c.titulo} className="mb-3">
                  <p className="font-bold text-[11px] mb-1">{c.titulo}</p>
                  <p className="whitespace-pre-line">{c.texto}</p>
                </div>
              ))}
              <p className="mt-4">{form.cidadeAssinatura || form.cidadeForo || '[cidade]'}, {dataHoje}.</p>
            </div>
          </div>
        </div>

        <LegalDisclaimer />

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Quando usar um contrato de prestação de serviços</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O contrato de prestação de serviços é o documento que formaliza a relação entre quem
            contrata um serviço e quem se compromete a prestá-lo, sem que se configure vínculo
            empregatício. Está previsto nos artigos 593 a 609 do Código Civil Brasileiro e é o
            instrumento jurídico padrão para qualquer trabalho autônomo, freelance, terceirizado
            ou prestado por MEI a outras empresas e pessoas.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Você deve usar um contrato de prestação de serviços sempre que: o trabalho envolver
            valor relevante; houver prazo definido; o cliente for uma empresa que precisa do
            documento para fins fiscais ou de auditoria; existir risco de divergências sobre
            escopo, prazo ou pagamento; ou simplesmente para se proteger de problemas futuros.
            Nem todo trabalho exige contrato — uma manutenção rápida de R$50 raramente justifica.
            Mas qualquer projeto que envolva mais de algumas horas e tenha valor a partir de
            algumas centenas de reais merece um contrato escrito.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Cláusulas essenciais que não podem faltar</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Um bom contrato de prestação de serviços deve conter, no mínimo:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Identificação completa das partes:</strong> nome, CPF/CNPJ, endereço, e (se for PJ) o nome do representante legal.</li>
            <li><strong>Objeto detalhado:</strong> descrição clara e específica do que será prestado. Evite termos vagos como &quot;serviços de marketing&quot; — descreva entregáveis concretos.</li>
            <li><strong>Preço e forma de pagamento:</strong> valor total, número de parcelas, datas, conta para depósito ou Pix.</li>
            <li><strong>Prazo:</strong> data de início e fim, ou cláusula de prazo indeterminado com aviso prévio.</li>
            <li><strong>Obrigações de cada parte:</strong> o que cada um precisa fazer para o contrato funcionar.</li>
            <li><strong>Cláusula de não vínculo empregatício:</strong> essencial para evitar que a Justiça do Trabalho reconheça relação de emprego.</li>
            <li><strong>Rescisão:</strong> condições e multas em caso de quebra do contrato.</li>
            <li><strong>Confidencialidade e LGPD:</strong> proteção das informações trocadas durante o projeto.</li>
            <li><strong>Foro de eleição:</strong> em qual comarca eventuais ações judiciais serão julgadas.</li>
            <li><strong>Assinatura das partes e de duas testemunhas.</strong></li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Registro em cartório: necessário ou não?</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O contrato de prestação de serviços <strong>não precisa</strong> ser registrado em
            cartório para ter validade entre as partes. A simples assinatura, na presença de duas
            testemunhas, já produz efeitos jurídicos. O registro em cartório de títulos e
            documentos serve apenas para dar publicidade do contrato a terceiros, e é opcional —
            geralmente recomendado em contratos de longa duração ou de valor muito alto.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O reconhecimento de firma das assinaturas também é opcional, mas pode ser exigido por
            algumas instituições quando o contrato for usado como prova em outras operações
            (financiamentos, processos administrativos, etc.).
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">PJ x PF: o que muda</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O modelo padrão de contrato funciona tanto para prestador pessoa física quanto pessoa
            jurídica (PJ, MEI, ME). As principais diferenças são:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Documento de identificação:</strong> CPF para PF, CNPJ para PJ.</li>
            <li><strong>Representante legal:</strong> só faz sentido para PJ (o sócio ou administrador que assina pela empresa).</li>
            <li><strong>Tributação:</strong> a PJ emite nota fiscal eletrônica (NFS-e) e recolhe os tributos pelo regime escolhido (Simples Nacional, Lucro Presumido, etc.). A PF pode emitir RPA (Recibo de Pagamento Autônomo) e recolher INSS e IR via carnê-leão.</li>
            <li><strong>Risco de vínculo empregatício:</strong> mais alto quando o prestador é PF e atua de forma habitual e exclusiva para o mesmo contratante.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Cuidado com a &quot;pejotização&quot;</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Pejotização é a prática de contratar um trabalhador como pessoa jurídica (PJ) para
            mascarar uma relação que, na prática, tem todos os elementos de emprego: subordinação,
            habitualidade, pessoalidade e onerosidade. Quando isso é detectado pela Justiça do
            Trabalho, o vínculo empregatício é reconhecido e o contratante fica obrigado a pagar
            todos os encargos trabalhistas (FGTS, 13º, férias, INSS, etc.) retroativamente, mesmo
            que exista contrato de prestação de serviços assinado.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Para reduzir esse risco, o contrato deve refletir uma relação de fato autônoma: o
            prestador deve ter liberdade para definir como, quando e onde executa o serviço, atender
            outros clientes, usar seus próprios meios e não estar inserido na rotina hierárquica
            do contratante. A cláusula de não vínculo no contrato é importante, mas só vale se a
            realidade do dia a dia corresponder a ela.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como usar a ferramenta</h2>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li>Preencha os dados completos do contratante (quem está pagando pelo serviço). Se for empresa, digite o CNPJ e clique em &quot;Buscar&quot; para preencher a razão social e o endereço automaticamente. O formulário valida os dígitos do CPF e do CNPJ, inclusive no novo formato alfanumérico.</li>
            <li>Preencha os dados completos da contratada (quem vai prestar o serviço).</li>
            <li>Descreva detalhadamente o objeto do contrato.</li>
            <li>Defina valor, forma de pagamento e prazo.</li>
            <li>Adicione cláusulas extras se houver alguma condição específica.</li>
            <li>Defina o foro e a cidade da assinatura.</li>
            <li>Confira a pré-visualização e baixe o PDF. Imprima duas vias e assine na presença de duas testemunhas.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Perguntas frequentes</h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso fazer alterações no contrato depois de assinado?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim, mas as alterações precisam ser formalizadas por meio de termo aditivo, assinado
            por ambas as partes. O ideal é manter o contrato original intacto e juntar o aditivo
            como complemento.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">A multa rescisória é obrigatória?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. A multa rescisória é negociada entre as partes. O modelo padrão sugere 20%, que é
            um valor comum no mercado, mas você pode ajustar conforme o caso. Multas excessivas
            podem ser revistas judicialmente.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso usar este modelo para serviços recorrentes?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim, basta marcar a opção &quot;Prazo indeterminado&quot; e descrever o escopo
            recorrente no objeto do contrato. Para relações muito frequentes e habituais,
            recomendamos consultar um advogado para evitar pejotização.
          </p>
        </div>
      </div>
    </>
  );
}
