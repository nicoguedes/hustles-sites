'use client';

import { useEffect, useMemo, useState } from 'react';
import { rgb } from 'pdf-lib';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  A4_HEIGHT,
  A4_WIDTH,
  MARGIN,
  createPdf,
  downloadPdf,
  drawHeading,
  drawParagraph,
  drawSpacer,
  ensureSpace,
  formatBRL,
  reportPdfError,
  wrapText,
} from '../components/pdfUtils';
import { formatDateLong, maskPhone, safeFilename, useTodayLong } from '../components/docUtils';
import { DocInput, Field, inputClass } from '../components/FormFields';
import { webAppJsonLd } from '../components/seo';

const STORAGE_KEY = 'docsmei:orcamento';

type Item = { id: string; descricao: string; quantidade: number; valor: number };

type FormState = {
  numero: string;
  prestadorNome: string;
  prestadorDoc: string;
  prestadorRazao: string;
  prestadorEndereco: string;
  prestadorTelefone: string;
  prestadorEmail: string;
  clienteNome: string;
  clienteDoc: string;
  clienteEndereco: string;
  itens: Item[];
  formaPagamento: string;
  validadeDias: number;
  observacoes: string;
};

const initial: FormState = {
  numero: '001',
  prestadorNome: '',
  prestadorDoc: '',
  prestadorRazao: '',
  prestadorEndereco: '',
  prestadorTelefone: '',
  prestadorEmail: '',
  clienteNome: '',
  clienteDoc: '',
  clienteEndereco: '',
  itens: [{ id: '1', descricao: '', quantidade: 1, valor: 0 }],
  formaPagamento: 'Pix',
  validadeDias: 15,
  observacoes: '',
};

export default function OrcamentoPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [generating, setGenerating] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setForm({ ...initial, ...parsed, itens: parsed.itens?.length ? parsed.itens : initial.itens });
      }
    } catch {}
  }, []);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const updateItem = (id: string, patch: Partial<Item>) => {
    setForm((f) => ({ ...f, itens: f.itens.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));
  };

  const addItem = () => {
    setForm((f) => ({
      ...f,
      itens: [...f.itens, { id: String(Date.now()), descricao: '', quantidade: 1, valor: 0 }],
    }));
  };

  const removeItem = (id: string) => {
    setForm((f) => ({ ...f, itens: f.itens.filter((i) => i.id !== id) }));
  };

  const total = useMemo(
    () => form.itens.reduce((sum, item) => sum + (item.quantidade || 0) * (item.valor || 0), 0),
    [form.itens],
  );

  const dataHoje = useTodayLong();

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
      setSavedAt(new Date().toLocaleTimeString('pt-BR'));
    } catch {}
  };

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const ctx = await createPdf();
      const dataEmissao = formatDateLong(new Date());

      ctx.page.drawRectangle({
        x: 0,
        y: A4_HEIGHT - 72,
        width: A4_WIDTH,
        height: 72,
        color: rgb(0.31, 0.275, 0.898),
      });
      ctx.page.drawText('ORÇAMENTO', {
        x: MARGIN,
        y: A4_HEIGHT - 48,
        size: 24,
        font: ctx.bold,
        color: rgb(1, 1, 1),
      });
      const numeroLabel = `Nº ${form.numero || ''}`;
      ctx.page.drawText(numeroLabel, {
        x: A4_WIDTH - MARGIN - ctx.font.widthOfTextAtSize(numeroLabel, 12),
        y: A4_HEIGHT - 42,
        size: 12,
        font: ctx.font,
        color: rgb(1, 1, 1),
      });
      const dataLabel = `Data: ${dataEmissao}`;
      ctx.page.drawText(dataLabel, {
        x: A4_WIDTH - MARGIN - ctx.font.widthOfTextAtSize(dataLabel, 9),
        y: A4_HEIGHT - 60,
        size: 9,
        font: ctx.font,
        color: rgb(1, 1, 1),
      });

      ctx.y = A4_HEIGHT - 96;

      drawHeading(ctx, 'Prestador', 12);
      drawParagraph(ctx, form.prestadorNome || '-', { size: 11, lineHeight: 14, font: ctx.bold });
      if (form.prestadorRazao) drawParagraph(ctx, form.prestadorRazao, { size: 10, lineHeight: 13 });
      if (form.prestadorDoc) drawParagraph(ctx, `CPF/CNPJ: ${form.prestadorDoc}`, { size: 10, lineHeight: 13 });
      if (form.prestadorEndereco) drawParagraph(ctx, form.prestadorEndereco, { size: 10, lineHeight: 13 });
      const contato = [form.prestadorTelefone, form.prestadorEmail].filter(Boolean).join(' - ');
      if (contato) drawParagraph(ctx, contato, { size: 10, lineHeight: 13 });

      drawSpacer(ctx, 8);
      drawHeading(ctx, 'Cliente', 12);
      drawParagraph(ctx, form.clienteNome || '-', { size: 11, lineHeight: 14, font: ctx.bold });
      if (form.clienteDoc) drawParagraph(ctx, `CPF/CNPJ: ${form.clienteDoc}`, { size: 10, lineHeight: 13 });
      if (form.clienteEndereco) drawParagraph(ctx, form.clienteEndereco, { size: 10, lineHeight: 13 });

      drawSpacer(ctx, 12);
      drawHeading(ctx, 'Itens', 12);

      const tableX = MARGIN;
      const tableW = A4_WIDTH - MARGIN * 2;
      const colDesc = tableW * 0.5;
      const colQtd = tableW * 0.12;
      const colUnit = tableW * 0.19;
      const colTotal = tableW * 0.19;

      const drawTableHeader = () => {
        ctx.page.drawRectangle({
          x: tableX,
          y: ctx.y - 18,
          width: tableW,
          height: 18,
          color: rgb(0.93, 0.94, 0.98),
        });
        const headerY = ctx.y - 13;
        ctx.page.drawText('Descrição', { x: tableX + 6, y: headerY, size: 9, font: ctx.bold });
        ctx.page.drawText('Qtd', { x: tableX + colDesc + 6, y: headerY, size: 9, font: ctx.bold });
        ctx.page.drawText('Valor unit.', { x: tableX + colDesc + colQtd + 6, y: headerY, size: 9, font: ctx.bold });
        ctx.page.drawText('Total', { x: tableX + colDesc + colQtd + colUnit + 6, y: headerY, size: 9, font: ctx.bold });
        ctx.y -= 22;
      };
      ensureSpace(ctx, 40);
      drawTableHeader();

      for (const item of form.itens) {
        const qtd = item.quantidade || 0;
        const unit = item.valor || 0;
        const lineSubtotal = qtd * unit;
        const descLines = wrapText(item.descricao || '-', ctx.font, 9, colDesc - 12);
        const rowHeight = Math.max(descLines.length * 12 + 4, 16);
        // Quebra de página: itens que não cabem continuam na próxima página com novo cabeçalho
        if (ctx.y - rowHeight < MARGIN) {
          ensureSpace(ctx, A4_HEIGHT);
          drawTableHeader();
        }
        descLines.forEach((line, i) => {
          ctx.page.drawText(line, {
            x: tableX + 6,
            y: ctx.y - 9 - i * 12,
            size: 9,
            font: ctx.font,
            color: rgb(0.1, 0.1, 0.1),
          });
        });
        ctx.page.drawText(String(qtd).replace('.', ','), {
          x: tableX + colDesc + 6,
          y: ctx.y - 9,
          size: 9,
          font: ctx.font,
        });
        ctx.page.drawText(formatBRL(unit), {
          x: tableX + colDesc + colQtd + 6,
          y: ctx.y - 9,
          size: 9,
          font: ctx.font,
        });
        ctx.page.drawText(formatBRL(lineSubtotal), {
          x: tableX + colDesc + colQtd + colUnit + 6,
          y: ctx.y - 9,
          size: 9,
          font: ctx.bold,
        });
        ctx.page.drawLine({
          start: { x: tableX, y: ctx.y - rowHeight },
          end: { x: tableX + tableW, y: ctx.y - rowHeight },
          thickness: 0.5,
          color: rgb(0.85, 0.85, 0.9),
        });
        ctx.y -= rowHeight;
      }

      drawSpacer(ctx, 6);
      ensureSpace(ctx, 30);
      const totalLabel = `TOTAL: ${formatBRL(total)}`;
      const totalWidth = ctx.bold.widthOfTextAtSize(totalLabel, 14);
      ctx.page.drawText(totalLabel, {
        x: A4_WIDTH - MARGIN - totalWidth,
        y: ctx.y - 14,
        size: 14,
        font: ctx.bold,
        color: rgb(0.31, 0.275, 0.898),
      });
      ctx.y -= 26;

      drawSpacer(ctx, 8);
      drawHeading(ctx, 'Condições', 12);
      drawParagraph(ctx, `Forma de pagamento: ${form.formaPagamento}`, { size: 10, lineHeight: 14 });
      drawParagraph(ctx, `Validade da proposta: ${form.validadeDias} dias`, { size: 10, lineHeight: 14 });
      if (form.observacoes) {
        drawSpacer(ctx, 6);
        drawHeading(ctx, 'Observações', 12);
        drawParagraph(ctx, form.observacoes, { size: 10, lineHeight: 14 });
      }

      await downloadPdf(ctx.doc, `orcamento-${safeFilename(form.numero)}.pdf`);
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
              name: 'Gerador de Orçamento',
              path: '/orcamento',
              description: 'Crie orçamentos e propostas comerciais profissionais em PDF.',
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
            name: 'Como criar um orçamento profissional',
            step: [
              { '@type': 'HowToStep', name: 'Identificação', text: 'Preencha seus dados como prestador e os dados do cliente.' },
              { '@type': 'HowToStep', name: 'Itens e valores', text: 'Liste cada item ou serviço com quantidade e valor unitário.' },
              { '@type': 'HowToStep', name: 'Condições', text: 'Defina forma de pagamento, validade e observações.' },
              { '@type': 'HowToStep', name: 'Baixar PDF', text: 'Clique em Baixar PDF e envie ao cliente por e-mail ou WhatsApp.' },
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
                name: 'Qual a diferença entre orçamento, proposta comercial e nota fiscal?',
                acceptedAnswer: { '@type': 'Answer', text: 'Orçamento é uma estimativa de valores apresentada antes da contratação. Proposta comercial é semelhante, geralmente mais detalhada com escopo e prazos. Nota fiscal é o documento fiscal emitido após a venda ou prestação do serviço, exigido pela Receita Federal.' },
              },
              {
                '@type': 'Question',
                name: 'Um orçamento tem valor jurídico?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim. O orçamento aceito (assinado ou aprovado por escrito) gera obrigação contratual entre as partes. Por isso é importante incluir prazo de validade, condições e tudo o que for relevante para evitar disputas.' },
              },
              {
                '@type': 'Question',
                name: 'Preciso emitir nota fiscal além do orçamento?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim. Se você é MEI, microempresa ou empresa de qualquer porte, deve emitir nota fiscal eletrônica (NFS-e ou NF-e) após o serviço prestado ou produto vendido. O orçamento é apenas a fase pré-contratual.' },
              },
            ],
          }),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Gerador de Orçamento', href: '/orcamento' }]} />

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white">
            Gerador de Orçamento
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Monte uma proposta comercial profissional em PDF para enviar ao seu cliente. Adicione itens, defina valores e baixe pronto.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          <div className="xl:col-span-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Número do orçamento">
                <input type="text" value={form.numero} onChange={(e) => update('numero', e.target.value)} className={inputClass} />
              </Field>
              <Field label="Validade (dias)">
                <input type="number" min={1} value={form.validadeDias} onChange={(e) => update('validadeDias', Math.max(0, Number(e.target.value) || 0))} className={inputClass} />
              </Field>
            </div>

            <section>
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Seus dados (prestador)</h2>
              <div className="space-y-3">
                <Field label="Nome ou nome fantasia">
                  <input type="text" value={form.prestadorNome} onChange={(e) => update('prestadorNome', e.target.value)} className={inputClass} />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <DocInput
                    label="CPF/CNPJ"
                    value={form.prestadorDoc}
                    onChange={(v) => update('prestadorDoc', v)}
                    onCnpjFound={(info) =>
                      setForm((f) => ({
                        ...f,
                        prestadorNome: f.prestadorNome || info.nomeFantasia || info.razaoSocial,
                        prestadorRazao: info.razaoSocial,
                        prestadorEndereco: info.endereco || f.prestadorEndereco,
                      }))
                    }
                  />
                  <Field label="Razão social (opcional)">
                    <input type="text" value={form.prestadorRazao} onChange={(e) => update('prestadorRazao', e.target.value)} className={inputClass} />
                  </Field>
                </div>
                <Field label="Endereço">
                  <input type="text" value={form.prestadorEndereco} onChange={(e) => update('prestadorEndereco', e.target.value)} className={inputClass} />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Telefone">
                    <input type="tel" value={form.prestadorTelefone} onChange={(e) => update('prestadorTelefone', maskPhone(e.target.value))} className={inputClass} placeholder="(11) 99999-9999" />
                  </Field>
                  <Field label="E-mail">
                    <input type="email" value={form.prestadorEmail} onChange={(e) => update('prestadorEmail', e.target.value)} className={inputClass} />
                  </Field>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Cliente</h2>
              <div className="space-y-3">
                <Field label="Nome ou razão social">
                  <input type="text" value={form.clienteNome} onChange={(e) => update('clienteNome', e.target.value)} className={inputClass} />
                </Field>
                <DocInput
                  label="CPF/CNPJ"
                  value={form.clienteDoc}
                  onChange={(v) => update('clienteDoc', v)}
                  onCnpjFound={(info) =>
                    setForm((f) => ({
                      ...f,
                      clienteNome: f.clienteNome || info.razaoSocial,
                      clienteEndereco: info.endereco || f.clienteEndereco,
                    }))
                  }
                />
                <Field label="Endereço">
                  <input type="text" value={form.clienteEndereco} onChange={(e) => update('clienteEndereco', e.target.value)} className={inputClass} />
                </Field>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white">Itens do orçamento</h2>
                <button onClick={addItem} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                  + Adicionar item
                </button>
              </div>
              <div className="space-y-3">
                {form.itens.map((item, idx) => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-start p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <div className="col-span-12 sm:col-span-6">
                      <input
                        type="text"
                        value={item.descricao}
                        onChange={(e) => updateItem(item.id, { descricao: e.target.value })}
                        className={inputClass}
                        placeholder={`Descrição do item ${idx + 1}`}
                        aria-label={`Descrição do item ${idx + 1}`}
                      />
                    </div>
                    <div className="col-span-3 sm:col-span-2">
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.quantidade}
                        onChange={(e) => updateItem(item.id, { quantidade: Math.max(0, Number(e.target.value) || 0) })}
                        className={inputClass}
                        placeholder="Qtd"
                        aria-label="Quantidade"
                      />
                    </div>
                    <div className="col-span-6 sm:col-span-3">
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        value={item.valor}
                        onChange={(e) => updateItem(item.id, { valor: Math.max(0, Number(e.target.value) || 0) })}
                        className={inputClass}
                        placeholder="Valor unit."
                        aria-label="Valor unitário (R$)"
                      />
                    </div>
                    <div className="col-span-3 sm:col-span-1 flex justify-end">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        aria-label="Remover item"
                        disabled={form.itens.length === 1}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-4 text-lg font-bold text-gray-900 dark:text-white">
                Total: <span className="text-indigo-600 dark:text-indigo-400 ml-2">{formatBRL(total)}</span>
              </div>
            </section>

            <section>
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Condições</h2>
              <div className="space-y-3">
                <Field label="Forma de pagamento">
                  <select value={form.formaPagamento} onChange={(e) => update('formaPagamento', e.target.value)} className={inputClass}>
                    <option>Pix</option>
                    <option>Boleto</option>
                    <option>Transferência bancária</option>
                    <option>Cartão de crédito</option>
                    <option>Cartão de débito</option>
                    <option>Dinheiro</option>
                  </select>
                </Field>
                <Field label="Observações (opcional)">
                  <textarea value={form.observacoes} onChange={(e) => update('observacoes', e.target.value)} rows={3} className={inputClass} placeholder="Inclua condições especiais, prazo de entrega, garantia, etc." />
                </Field>
              </div>
            </section>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleDownload}
                disabled={generating}
                className="flex-1 sm:flex-none px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all disabled:opacity-60"
              >
                {generating ? 'Gerando PDF...' : 'Baixar PDF'}
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                Salvar rascunho
              </button>
              {savedAt && (
                <span className="self-center text-xs text-gray-500 dark:text-gray-400">Salvo às {savedAt}</span>
              )}
            </div>
          </div>

          <div className="xl:col-span-2">
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 lg:sticky lg:top-20">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Pré-visualização</h2>
              <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-xs text-gray-800 dark:text-gray-200 shadow-inner overflow-hidden">
                <div className="bg-indigo-600 text-white p-4 flex items-start justify-between">
                  <div>
                    <p className="text-lg font-bold tracking-wide">ORÇAMENTO</p>
                    <p className="text-[10px] opacity-90">{dataHoje}</p>
                  </div>
                  <p className="text-sm font-semibold">Nº {form.numero}</p>
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500">Prestador</p>
                    <p className="font-semibold">{form.prestadorNome || '-'}</p>
                    {form.prestadorDoc && <p>{form.prestadorDoc}</p>}
                    {form.prestadorEndereco && <p className="text-[11px]">{form.prestadorEndereco}</p>}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500">Cliente</p>
                    <p className="font-semibold">{form.clienteNome || '-'}</p>
                    {form.clienteDoc && <p>{form.clienteDoc}</p>}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Itens</p>
                    <table className="w-full">
                      <tbody>
                        {form.itens.map((item) => (
                          <tr key={item.id} className="border-b border-gray-100 dark:border-gray-800">
                            <td className="py-1 pr-2">{item.descricao || '-'}</td>
                            <td className="py-1 text-right whitespace-nowrap">{item.quantidade} x {formatBRL(item.valor)}</td>
                            <td className="py-1 pl-2 text-right font-semibold whitespace-nowrap">{formatBRL(item.quantidade * item.valor)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex justify-between text-base font-bold text-indigo-600 dark:text-indigo-400 pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span>Total</span>
                    <span>{formatBRL(total)}</span>
                  </div>
                  <div className="text-[11px] pt-2 border-t border-gray-200 dark:border-gray-700 space-y-1">
                    <p><strong>Pagamento:</strong> {form.formaPagamento}</p>
                    <p><strong>Validade:</strong> {form.validadeDias} dias</p>
                    {form.observacoes && <p className="mt-2"><strong>Observações:</strong> {form.observacoes}</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">O que é um orçamento profissional</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O orçamento é o documento que apresenta ao cliente os valores e condições para a
            execução de um serviço ou venda de um produto. Para o MEI e o autônomo, é a peça
            mais importante da fase pré-contratual: é a partir dele que o cliente decide se vai
            fechar negócio ou não. Um orçamento bem feito não só comunica preço — comunica
            organização, profissionalismo e segurança.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            No Brasil, o orçamento aceito por escrito (e-mail, WhatsApp ou documento assinado)
            tem valor contratual: ele cria obrigações para ambas as partes. O Código Civil e o
            Código de Defesa do Consumidor (no caso de cliente pessoa física) estabelecem que o
            prestador é obrigado a respeitar o orçamento por 10 dias, salvo se houver prazo de
            validade diferente expresso no documento. Por isso, sempre coloque o prazo de
            validade.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Diferença entre orçamento, proposta comercial e nota fiscal</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Esses três documentos costumam confundir quem está começando, mas cumprem papéis bem
            diferentes:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Orçamento:</strong> apresenta valores e condições de forma objetiva. É um documento curto e direto, focado em preço e itens.</li>
            <li><strong>Proposta comercial:</strong> mais detalhada, geralmente inclui escopo de trabalho, metodologia, cronograma, equipe, diferenciais. É mais usada para serviços de maior valor ou complexidade.</li>
            <li><strong>Nota fiscal:</strong> documento fiscal obrigatório, emitido depois que o serviço foi prestado ou o produto entregue. Tem fins tributários e é exigida pela Receita Federal e pelas prefeituras (no caso de NFS-e).</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Elementos obrigatórios em um orçamento</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Não existe lei específica determinando o conteúdo mínimo de um orçamento, mas, na
            prática, os elementos que não podem faltar são:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Identificação do prestador:</strong> nome, CPF ou CNPJ, endereço e formas de contato</li>
            <li><strong>Identificação do cliente:</strong> nome ou razão social e documento</li>
            <li><strong>Data de emissão e número sequencial:</strong> ajudam a organizar a sua agenda comercial</li>
            <li><strong>Descrição clara dos itens ou serviços:</strong> evite genéricos como &quot;serviços de marketing&quot;</li>
            <li><strong>Quantidade, valor unitário e total por item</strong></li>
            <li><strong>Total geral em destaque</strong></li>
            <li><strong>Forma e prazo de pagamento</strong></li>
            <li><strong>Prazo de validade da proposta</strong></li>
            <li><strong>Observações:</strong> condições especiais, garantia, prazo de entrega, etc.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Dicas para fechar mais negócios</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Algumas práticas simples aumentam significativamente a taxa de aceitação do seu
            orçamento:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Responda rápido:</strong> boa parte dos clientes fecha com quem responde primeiro. Tente enviar o orçamento no mesmo dia da solicitação.</li>
            <li><strong>Personalize:</strong> chame o cliente pelo nome, mencione o que ele pediu, mostre que você entendeu a demanda.</li>
            <li><strong>Detalhe os itens:</strong> evite o &quot;preço fechado&quot; sem explicar o que está incluso. Quanto mais transparente, mais confiança.</li>
            <li><strong>Ofereça opções:</strong> apresentar 2 ou 3 níveis de pacote (básico, intermediário, premium) ajuda o cliente a escolher e raramente a opção mais barata vence.</li>
            <li><strong>Inclua condições de pagamento variadas:</strong> Pix à vista costuma ser a preferida, mas oferecer parcelamento aumenta a taxa de fechamento.</li>
            <li><strong>Tenha um prazo de validade:</strong> 7 a 15 dias é o padrão. Cria senso de urgência e te protege de variações de custos.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Cuidados jurídicos e fiscais</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Lembre-se: orçamento aceito = contrato. Se o cliente aprovar formalmente (por
            qualquer meio), você fica obrigado a executar nas condições combinadas. Por isso,
            só envie depois de ter certeza dos valores e prazos. Se algo mudar (escopo
            ampliado, atraso na entrega de materiais), refaça o orçamento e peça nova
            aprovação.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Do ponto de vista fiscal, o MEI é obrigado a emitir nota fiscal eletrônica de
            serviço (NFS-e) sempre que prestar serviço para pessoa jurídica. Para pessoa física,
            a emissão é facultativa, mas é boa prática. O orçamento não substitui a nota fiscal.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como usar o gerador</h2>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li>Comece preenchendo seus dados como prestador. Se você tem CNPJ, digite-o e clique em &quot;Buscar&quot;: razão social e endereço são preenchidos com os dados públicos da Receita Federal. Clique em &quot;Salvar rascunho&quot; para reaproveitar esses dados nos próximos orçamentos.</li>
            <li>Adicione os dados do cliente.</li>
            <li>Liste cada item ou serviço com descrição, quantidade e valor unitário. O total é calculado automaticamente.</li>
            <li>Defina forma de pagamento, validade e observações.</li>
            <li>Confira a pré-visualização ao lado e clique em &quot;Baixar PDF&quot;.</li>
            <li>Envie o PDF ao cliente por e-mail ou WhatsApp.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Perguntas frequentes</h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso cobrar pelo orçamento?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Em geral, não. O CDC determina que o orçamento prévio para serviços é gratuito. Há
            exceções para situações que envolvem deslocamento longo, análise técnica complexa ou
            laudos especializados, mas, nesses casos, o cliente deve ser avisado por escrito antes.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">E se o cliente aceitar e depois desistir?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Se o cliente aceitou formalmente (por escrito ou áudio gravado) e depois desiste,
            você pode cobrar pelos custos já incorridos e por uma multa rescisória, desde que
            isso esteja previsto no orçamento. Inclua uma cláusula nas observações: &quot;Em caso
            de cancelamento após aprovação, será cobrada multa de X% sobre o valor total&quot;.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O orçamento gerado serve como recibo?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. O orçamento é a fase pré-contratual. O recibo é emitido após o pagamento, e a
            nota fiscal é o documento fiscal exigido pela Receita Federal.
          </p>
        </div>
      </div>
    </>
  );
}
