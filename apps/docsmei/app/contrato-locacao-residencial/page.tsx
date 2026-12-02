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
import { formatDateLong, isoToBR, useTodayLong, valorPorExtenso } from '../components/docUtils';
import { DocInput, Field, inputClass } from '../components/FormFields';
import { webAppJsonLd } from '../components/seo';

const STORAGE_KEY = 'docsmei:contrato-locacao';

type FormState = {
  locNome: string;
  locCpf: string;
  locRg: string;
  locEstadoCivil: string;
  locEndereco: string;
  inqNome: string;
  inqCpf: string;
  inqRg: string;
  inqEstadoCivil: string;
  inqEndereco: string;
  imovelEndereco: string;
  imovelMetragem: string;
  imovelCaracteristicas: string;
  iptu: string;
  valorAluguel: number;
  prazoMeses: number;
  dataInicio: string;
  reajuste: string;
  garantia: string;
  iptuConta: string;
  condominioConta: string;
  cidadeForo: string;
  ufForo: string;
};

const initial: FormState = {
  locNome: '',
  locCpf: '',
  locRg: '',
  locEstadoCivil: 'solteiro(a)',
  locEndereco: '',
  inqNome: '',
  inqCpf: '',
  inqRg: '',
  inqEstadoCivil: 'solteiro(a)',
  inqEndereco: '',
  imovelEndereco: '',
  imovelMetragem: '',
  imovelCaracteristicas: '',
  iptu: '',
  valorAluguel: 0,
  prazoMeses: 30,
  dataInicio: '',
  reajuste: 'IPCA',
  garantia: 'sem garantia',
  iptuConta: 'locatário',
  condominioConta: 'locatário',
  cidadeForo: '',
  ufForo: '',
};

export default function ContratoLocacaoPage() {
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

  const clausulas = useMemo(() => {
    return [
      {
        titulo: 'CLÁUSULA PRIMEIRA - DAS PARTES',
        texto: `LOCADOR: ${form.locNome || '[nome do locador]'}, ${form.locEstadoCivil}, portador(a) do RG nº ${form.locRg || '[RG]'} e inscrito(a) no CPF sob o nº ${form.locCpf || '[CPF]'}, residente e domiciliado(a) em ${form.locEndereco || '[endereço]'}; LOCATÁRIO: ${form.inqNome || '[nome do locatário]'}, ${form.inqEstadoCivil}, portador(a) do RG nº ${form.inqRg || '[RG]'} e inscrito(a) no CPF sob o nº ${form.inqCpf || '[CPF]'}, residente e domiciliado(a) em ${form.inqEndereco || '[endereço]'}, têm entre si justo e contratado o presente Contrato de Locação Residencial, regido pela Lei nº 8.245/91 (Lei do Inquilinato), nas seguintes cláusulas e condições:`,
      },
      {
        titulo: 'CLÁUSULA SEGUNDA - DO OBJETO',
        texto: `O LOCADOR dá em locação ao LOCATÁRIO, exclusivamente para fins residenciais, o imóvel situado em ${form.imovelEndereco || '[endereço completo do imóvel]'}${form.imovelMetragem ? `, com área aproximada de ${form.imovelMetragem}` : ''}${form.imovelCaracteristicas ? `, contendo: ${form.imovelCaracteristicas}` : ''}${form.iptu ? `, inscrição municipal/IPTU nº ${form.iptu}` : ''}. O imóvel é entregue em perfeito estado de habitabilidade e conservação, conforme termo de vistoria em anexo, devendo ser devolvido nas mesmas condições.`,
      },
      {
        titulo: 'CLÁUSULA TERCEIRA - DO PRAZO',
        texto: `A presente locação tem prazo de ${form.prazoMeses} ${form.prazoMeses === 1 ? 'mês' : 'meses'}, com início em ${isoToBR(form.dataInicio) || '[data de início]'}, ${form.prazoMeses >= 30
          // Art. 46: contratos de 30 meses ou mais terminam no prazo, sem necessidade de aviso; se o
          // locatário continuar no imóvel por mais de 30 dias sem oposição, prorroga-se por prazo indeterminado
          ? 'findo o qual a locação se encerra independentemente de notificação ou aviso. Se o LOCATÁRIO permanecer no imóvel por mais de 30 (trinta) dias sem oposição do LOCADOR, a locação será prorrogada por prazo indeterminado, podendo então ser denunciada a qualquer tempo mediante aviso por escrito com antecedência de 30 (trinta) dias, nos termos do art. 46 da Lei 8.245/91.'
          // Art. 47: contratos com menos de 30 meses prorrogam-se automaticamente, e a retomada só ocorre nas hipóteses legais
          : 'findo o qual a locação será prorrogada automaticamente por prazo indeterminado, somente podendo o LOCADOR retomar o imóvel nas hipóteses previstas no art. 47 da Lei 8.245/91.'}`,
      },
      {
        titulo: 'CLÁUSULA QUARTA - DO ALUGUEL E DO REAJUSTE',
        texto: `O valor mensal do aluguel é de ${formatBRL(form.valorAluguel)} (${form.valorAluguel > 0 ? valorPorExtenso(form.valorAluguel) : '[valor por extenso]'}), a ser pago pelo LOCATÁRIO até o dia 10 (dez) de cada mês, mediante depósito ou transferência na conta indicada pelo LOCADOR. O valor do aluguel será reajustado anualmente, a cada doze meses, pelo índice ${form.reajuste}, ou pelo índice que vier a substituí-lo na forma da lei.`,
      },
      {
        titulo: 'CLÁUSULA QUINTA - DA MORA E DOS ENCARGOS',
        texto: 'O atraso no pagamento do aluguel ou de qualquer outro encargo previsto neste contrato sujeitará o LOCATÁRIO ao pagamento de multa de 10% (dez por cento) sobre o valor em atraso, juros de mora de 1% (um por cento) ao mês e correção monetária pelo mesmo índice de reajuste, sem prejuízo das medidas judiciais cabíveis, inclusive a ação de despejo por falta de pagamento.',
      },
      {
        titulo: 'CLÁUSULA SEXTA - DA GARANTIA',
        texto: form.garantia === 'sem garantia'
          ? 'A presente locação é celebrada sem nenhuma das modalidades de garantia previstas no art. 37 da Lei do Inquilinato, sob exclusiva confiança entre as partes.'
          : form.garantia === 'fiador'
          ? 'A presente locação é garantida por fiador idôneo, devidamente qualificado e identificado em termo aditivo a este contrato, que se torna solidariamente responsável pelo cumprimento de todas as obrigações assumidas pelo LOCATÁRIO até a efetiva entrega das chaves.'
          : form.garantia === 'caução'
          ? `A presente locação é garantida por caução em dinheiro, no valor de ${form.valorAluguel > 0 ? `${formatBRL(form.valorAluguel * 3)} (${valorPorExtenso(form.valorAluguel * 3)}), equivalente a ` : ''}3 (três) meses de aluguel, limite máximo permitido pelo art. 38, § 2º, da Lei 8.245/91, depositada pelo LOCATÁRIO em caderneta de poupança autorizada pelo Poder Público. O valor será restituído ao final do contrato, com os rendimentos da poupança, descontadas eventuais pendências.`
          : 'A presente locação é garantida por seguro fiança locatícia, contratado pelo LOCATÁRIO junto a seguradora idônea, conforme apólice apresentada ao LOCADOR e parte integrante deste contrato.',
      },
      {
        titulo: 'CLÁUSULA SÉTIMA - DOS ENCARGOS DO IMÓVEL',
        texto: `Caberá ao ${form.iptuConta} o pagamento do IPTU e taxas municipais incidentes sobre o imóvel. Caberá ao ${form.condominioConta} o pagamento das despesas ordinárias de condomínio. As despesas extraordinárias de condomínio (obras, benfeitorias, fundo de reserva, etc.) são de responsabilidade do LOCADOR, conforme art. 22 da Lei 8.245/91. As contas de consumo (água, luz, gás, internet, telefone) são de inteira responsabilidade do LOCATÁRIO.`,
      },
      {
        titulo: 'CLÁUSULA OITAVA - DO USO DO IMÓVEL',
        texto: 'O LOCATÁRIO obriga-se a usar o imóvel exclusivamente para fins residenciais, mantendo-o em perfeito estado de conservação, asseio e funcionamento, sendo expressamente vedada qualquer alteração estrutural sem prévia autorização por escrito do LOCADOR. Pequenas benfeitorias úteis, ainda que autorizadas, não geram direito de retenção ou indenização, salvo acordo em contrário. As benfeitorias necessárias serão indenizadas conforme art. 35 da Lei do Inquilinato.',
      },
      {
        titulo: 'CLÁUSULA NONA - DA DEVOLUÇÃO DO IMÓVEL',
        texto: 'Ao término da locação, o LOCATÁRIO deverá restituir o imóvel ao LOCADOR no estado em que o recebeu, ressalvado o desgaste natural decorrente do uso normal. Eventuais danos serão apurados em vistoria final e suportados pelo LOCATÁRIO. As chaves deverão ser entregues juntamente com os comprovantes de quitação de todas as contas de consumo, IPTU e condomínio até a data da devolução.',
      },
      {
        titulo: 'CLÁUSULA DÉCIMA - DA RESCISÃO',
        texto: 'A rescisão antecipada por iniciativa do LOCATÁRIO obriga ao pagamento da multa proporcional prevista no art. 4º da Lei 8.245/91, calculada sobre o saldo do prazo contratual ainda não cumprido. O LOCADOR poderá rescindir o contrato em caso de descumprimento de qualquer cláusula pelo LOCATÁRIO, especialmente em caso de inadimplência, mediante ação de despejo. Aplicam-se ainda as demais hipóteses de rescisão previstas nos arts. 9º a 12 da Lei do Inquilinato.',
      },
      {
        titulo: 'CLÁUSULA DÉCIMA PRIMEIRA - DA VISTORIA',
        texto: 'No ato da entrega das chaves ao LOCATÁRIO, será realizada vistoria minuciosa do imóvel, registrada em termo próprio, que passará a integrar este contrato como parte indissociável. Igual procedimento será adotado na devolução do imóvel ao final da locação, servindo como base para apuração de eventuais danos.',
      },
      {
        titulo: 'CLÁUSULA DÉCIMA SEGUNDA - DAS DISPOSIÇÕES GERAIS',
        texto: 'O LOCATÁRIO autoriza desde já o LOCADOR a vistoriar o imóvel, mediante prévio aviso, sempre que necessário para verificar o cumprimento das obrigações deste contrato. Aplicam-se subsidiariamente as disposições da Lei nº 8.245/91 (Lei do Inquilinato) e do Código Civil Brasileiro a tudo o que não estiver expressamente previsto neste contrato.',
      },
      {
        titulo: 'CLÁUSULA DÉCIMA TERCEIRA - DO FORO',
        texto: `Fica eleito o foro da Comarca de ${form.cidadeForo || '[cidade]'}/${form.ufForo || 'UF'}, com renúncia expressa a qualquer outro, por mais privilegiado que seja, para dirimir quaisquer dúvidas oriundas do presente contrato.`,
      },
    ];
  }, [form]);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const ctx = await createPdf();
      drawCenteredText(ctx, 'CONTRATO DE LOCAÇÃO RESIDENCIAL', 14);
      drawCenteredText(ctx, '(Lei nº 8.245/91 - Lei do Inquilinato)', 9, ctx.font);
      drawSpacer(ctx, 16);

      for (const c of clausulas) {
        drawHeading(ctx, c.titulo, 11);
        drawParagraph(ctx, c.texto, { size: 10, lineHeight: 14 });
        drawSpacer(ctx, 6);
      }

      drawSpacer(ctx, 12);
      drawParagraph(ctx, 'E, por estarem assim justos e contratados, as partes assinam o presente instrumento em duas vias de igual teor e forma, na presença de duas testemunhas.', { size: 10, lineHeight: 14 });
      drawSpacer(ctx, 8);
      drawParagraph(ctx, `${form.cidadeForo || '[cidade]'}, ${formatDateLong(new Date())}.`, { size: 10 });
      drawSpacer(ctx, 30);

      drawSignatureLine(ctx, form.locNome || '[LOCADOR]');
      drawSpacer(ctx, 16);
      drawSignatureLine(ctx, form.inqNome || '[LOCATÁRIO]');
      drawSpacer(ctx, 24);
      drawHeading(ctx, 'Testemunhas', 11);
      drawSignatureLine(ctx, 'Nome: ____________________  CPF: ____________________');
      drawSpacer(ctx, 8);
      drawSignatureLine(ctx, 'Nome: ____________________  CPF: ____________________');

      await downloadPdf(ctx.doc, 'contrato-locacao-residencial.pdf');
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
              name: 'Gerador de Contrato de Locação Residencial',
              path: '/contrato-locacao-residencial',
              description: 'Crie um contrato de locação residencial baseado na Lei do Inquilinato.',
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
            name: 'Como criar um contrato de locação residencial',
            step: [
              { '@type': 'HowToStep', name: 'Identificação das partes', text: 'Preencha os dados do locador e do locatário.' },
              { '@type': 'HowToStep', name: 'Dados do imóvel', text: 'Informe o endereço, metragem e características do imóvel.' },
              { '@type': 'HowToStep', name: 'Valor e prazo', text: 'Defina o valor do aluguel, prazo, índice de reajuste e tipo de garantia.' },
              { '@type': 'HowToStep', name: 'Encargos', text: 'Defina quem paga IPTU, condomínio e demais encargos.' },
              { '@type': 'HowToStep', name: 'Baixar e assinar', text: 'Baixe o PDF, imprima duas vias e assine na presença de duas testemunhas.' },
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
                name: 'Contrato de locação precisa ser registrado em cartório?',
                acceptedAnswer: { '@type': 'Answer', text: 'Não é obrigatório, mas o registro no Cartório de Registro de Imóveis garante a vigência do contrato em caso de venda do imóvel a terceiros (direito de preferência e cláusula de vigência).' },
              },
              {
                '@type': 'Question',
                name: 'Qual o prazo mínimo de um contrato de aluguel?',
                acceptedAnswer: { '@type': 'Answer', text: 'A Lei do Inquilinato não estabelece prazo mínimo, mas a maioria dos contratos é firmada por 30 meses (2 anos e meio), pois esse é o prazo a partir do qual o locador pode retomar o imóvel sem necessidade de justificativa após o término.' },
              },
              {
                '@type': 'Question',
                name: 'Posso rescindir o contrato antes do prazo?',
                acceptedAnswer: { '@type': 'Answer', text: 'Sim, mediante o pagamento de multa proporcional, calculada com base no tempo restante do contrato. A multa é reduzida proporcionalmente conforme o tempo já decorrido. Em caso de transferência de trabalho para outra cidade comprovada, o locatário fica isento da multa.' },
              },
              {
                '@type': 'Question',
                name: 'Qual a melhor garantia: fiador, caução ou seguro fiança?',
                acceptedAnswer: { '@type': 'Answer', text: 'Cada modalidade tem vantagens. O fiador é gratuito mas exige uma terceira pessoa idônea. A caução é simples mas trava 3 meses de aluguel. O seguro fiança é prático, mas costuma custar o equivalente a 1 a 2 aluguéis por ano, pagos pelo inquilino. Avalie qual se encaixa melhor no seu caso.' },
              },
            ],
          }),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Contrato de Locação Residencial', href: '/contrato-locacao-residencial' }]} />

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white">
            Contrato de Locação Residencial
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Modelo completo baseado na Lei do Inquilinato (Lei nº 8.245/91), com 13 cláusulas padrão.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Locador (proprietário)</h2>
            <Field label="Nome completo"><input type="text" value={form.locNome} onChange={(e) => update('locNome', e.target.value)} className={inputClass} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <DocInput label="CPF" accept="cpf" value={form.locCpf} onChange={(v) => update('locCpf', v)} />
              <Field label="RG"><input type="text" value={form.locRg} onChange={(e) => update('locRg', e.target.value)} className={inputClass} /></Field>
            </div>
            <Field label="Estado civil">
              <select value={form.locEstadoCivil} onChange={(e) => update('locEstadoCivil', e.target.value)} className={inputClass}>
                <option>solteiro(a)</option>
                <option>casado(a)</option>
                <option>divorciado(a)</option>
                <option>viúvo(a)</option>
                <option>união estável</option>
              </select>
            </Field>
            <Field label="Endereço"><input type="text" value={form.locEndereco} onChange={(e) => update('locEndereco', e.target.value)} className={inputClass} /></Field>

            <h2 className="text-base font-bold text-gray-900 dark:text-white pt-3">Locatário (inquilino)</h2>
            <Field label="Nome completo"><input type="text" value={form.inqNome} onChange={(e) => update('inqNome', e.target.value)} className={inputClass} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <DocInput label="CPF" accept="cpf" value={form.inqCpf} onChange={(v) => update('inqCpf', v)} />
              <Field label="RG"><input type="text" value={form.inqRg} onChange={(e) => update('inqRg', e.target.value)} className={inputClass} /></Field>
            </div>
            <Field label="Estado civil">
              <select value={form.inqEstadoCivil} onChange={(e) => update('inqEstadoCivil', e.target.value)} className={inputClass}>
                <option>solteiro(a)</option>
                <option>casado(a)</option>
                <option>divorciado(a)</option>
                <option>viúvo(a)</option>
                <option>união estável</option>
              </select>
            </Field>
            <Field label="Endereço atual"><input type="text" value={form.inqEndereco} onChange={(e) => update('inqEndereco', e.target.value)} className={inputClass} /></Field>

            <h2 className="text-base font-bold text-gray-900 dark:text-white pt-3">Imóvel</h2>
            <Field label="Endereço completo do imóvel"><input type="text" value={form.imovelEndereco} onChange={(e) => update('imovelEndereco', e.target.value)} className={inputClass} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Metragem"><input type="text" value={form.imovelMetragem} onChange={(e) => update('imovelMetragem', e.target.value)} className={inputClass} placeholder="60 m²" /></Field>
              <Field label="Inscrição IPTU"><input type="text" value={form.iptu} onChange={(e) => update('iptu', e.target.value)} className={inputClass} /></Field>
            </div>
            <Field label="Características (cômodos, vagas, etc.)">
              <textarea value={form.imovelCaracteristicas} onChange={(e) => update('imovelCaracteristicas', e.target.value)} rows={2} className={inputClass} placeholder="2 quartos, 1 banheiro, 1 vaga de garagem" />
            </Field>

            <h2 className="text-base font-bold text-gray-900 dark:text-white pt-3">Aluguel e prazo</h2>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Valor mensal (R$)">
                <input type="number" step="0.01" min={0} value={form.valorAluguel} onChange={(e) => update('valorAluguel', Math.max(0, Number(e.target.value) || 0))} className={inputClass} />
              </Field>
              <Field label="Prazo (meses)">
                <input type="number" min={1} value={form.prazoMeses} onChange={(e) => update('prazoMeses', Math.max(1, Math.round(Number(e.target.value)) || 1))} className={inputClass} />
              </Field>
            </div>
            <Field label="Data de início">
              <input type="date" value={form.dataInicio} onChange={(e) => update('dataInicio', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Índice de reajuste">
              <select value={form.reajuste} onChange={(e) => update('reajuste', e.target.value)} className={inputClass}>
                <option>IPCA</option>
                <option>IGP-M</option>
                <option>IGP-DI</option>
                <option>INPC</option>
              </select>
            </Field>
            <Field label="Garantia">
              <select value={form.garantia} onChange={(e) => update('garantia', e.target.value)} className={inputClass}>
                <option value="sem garantia">Sem garantia</option>
                <option value="fiador">Fiador</option>
                <option value="caução">Caução em dinheiro</option>
                <option value="seguro fiança">Seguro fiança</option>
              </select>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="IPTU por conta de">
                <select value={form.iptuConta} onChange={(e) => update('iptuConta', e.target.value)} className={inputClass}>
                  <option>locatário</option>
                  <option>locador</option>
                </select>
              </Field>
              <Field label="Condomínio por conta de">
                <select value={form.condominioConta} onChange={(e) => update('condominioConta', e.target.value)} className={inputClass}>
                  <option>locatário</option>
                  <option>locador</option>
                </select>
              </Field>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <Field label="Cidade do foro"><input type="text" value={form.cidadeForo} onChange={(e) => update('cidadeForo', e.target.value)} className={inputClass} /></Field>
              </div>
              <Field label="UF"><input type="text" maxLength={2} value={form.ufForo} onChange={(e) => update('ufForo', e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))} className={inputClass} /></Field>
            </div>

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
              <p className="text-center font-bold text-sm mb-1 uppercase">Contrato de Locação Residencial</p>
              <p className="text-center text-[10px] mb-5 text-gray-500">(Lei nº 8.245/91 - Lei do Inquilinato)</p>
              {clausulas.map((c) => (
                <div key={c.titulo} className="mb-3">
                  <p className="font-bold text-[11px] mb-1">{c.titulo}</p>
                  <p className="whitespace-pre-line">{c.texto}</p>
                </div>
              ))}
              <p className="mt-4">{form.cidadeForo || '[cidade]'}, {dataHoje}.</p>
            </div>
          </div>
        </div>

        <LegalDisclaimer />

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">A Lei do Inquilinato em poucas palavras</h2>
          <p className="text-gray-600 dark:text-gray-400">
            A Lei nº 8.245, de 18 de outubro de 1991, conhecida como Lei do Inquilinato, é o
            principal diploma legal que regula as relações de locação de imóveis urbanos no Brasil.
            Ela estabelece direitos e deveres de locadores e locatários, define modalidades de
            garantia, regulamenta a renovação automática e os procedimentos de despejo, e cria um
            equilíbrio jurídico entre quem aluga e quem mora.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso modelo de contrato segue rigorosamente os artigos da lei: tipo de locação
            residencial (arts. 46 e 47, conforme o prazo escolhido), prazo determinado e prorrogação, modalidades de
            garantia (art. 37 e 38), responsabilidade por encargos (art. 22 e 23), benfeitorias
            (art. 35), rescisão antecipada com multa proporcional (art. 4º), além de cláusulas
            adicionais sobre vistoria, uso do imóvel, devolução e foro.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Cláusulas obrigatórias</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Embora a Lei do Inquilinato dê liberdade às partes para negociar a maioria dos termos,
            algumas cláusulas são essenciais para evitar disputas:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Identificação completa das partes:</strong> nome, CPF, RG, estado civil, endereço atual.</li>
            <li><strong>Descrição precisa do imóvel:</strong> endereço, metragem, características, número de inscrição do IPTU.</li>
            <li><strong>Valor do aluguel e do reajuste:</strong> índice utilizado e periodicidade mínima de 12 meses (Lei do Plano Real).</li>
            <li><strong>Prazo:</strong> data de início e duração em meses.</li>
            <li><strong>Garantia (uma única modalidade):</strong> a Lei proíbe exigir mais de uma garantia simultânea.</li>
            <li><strong>Encargos:</strong> deixar claro quem paga IPTU, condomínio, água, luz, gás.</li>
            <li><strong>Vistoria:</strong> obrigatória na entrada e na saída.</li>
            <li><strong>Foro de eleição:</strong> normalmente a comarca onde está o imóvel.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Tipos de garantia</h2>
          <p className="text-gray-600 dark:text-gray-400">
            A Lei do Inquilinato permite quatro modalidades de garantia, e o locador deve escolher
            apenas uma. É vedado exigir mais de uma garantia ao mesmo tempo (art. 37, parágrafo
            único):
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Fiador (fiança):</strong> uma terceira pessoa idônea se torna solidariamente responsável pelas obrigações do locatário. Não tem custo, mas exige alguém disposto a assumir o risco.</li>
            <li><strong>Caução:</strong> o locatário deposita o equivalente a até 3 meses de aluguel em conta poupança vinculada. O valor fica bloqueado durante o contrato e é devolvido com juros ao final.</li>
            <li><strong>Seguro fiança locatícia:</strong> o locatário contrata uma seguradora que paga o aluguel em caso de inadimplência. Custo mensal de 8% a 15% sobre o aluguel.</li>
            <li><strong>Cessão fiduciária de quotas de fundo de investimento:</strong> modalidade pouco utilizada, mais comum em contratos comerciais de alto valor.</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Também é possível contratar a locação <strong>sem garantia</strong>, o que costuma
            acontecer entre familiares ou em situações de confiança mútua. Nesse caso, o risco do
            calote fica todo com o locador.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Reajuste e prazo de 30 meses</h2>
          <p className="text-gray-600 dark:text-gray-400">
            O aluguel só pode ser reajustado uma vez por ano, com base no índice escolhido (IPCA,
            IGP-M, IGP-DI, INPC). Historicamente, o IGP-M foi o mais usado, mas após oscilações
            extremas em 2020/2021 muitos contratos passaram a adotar o IPCA, considerado mais
            estável. A escolha do índice deve constar expressamente no contrato.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O prazo de 30 meses é o mais comum porque, ao terminar esse período, o locador pode
            pedir o imóvel de volta sem precisar justificar (denúncia vazia, art. 46, §2º). Em
            contratos com prazo inferior a 30 meses, mesmo após o término, o locador só pode
            retomar o imóvel se justificar a necessidade — ou após 5 anos de prorrogação automática.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Multa rescisória proporcional</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Se o locatário decide sair antes do prazo, deve pagar multa rescisória, que será
            calculada de forma proporcional ao tempo restante do contrato (art. 4º). Por exemplo,
            em um contrato de 30 meses com multa equivalente a 3 aluguéis, se o locatário sai com
            15 meses cumpridos, deve pagar 1,5 aluguéis (proporcional).
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A multa não é devida quando: o locatário comprova transferência involuntária de trabalho
            (art. 4º, parágrafo único); o locatário foi notificado pelo locador para desocupar; ou
            há descumprimento contratual pelo locador que justifique a rescisão.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Direitos e deveres</h2>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Direitos do locatário:</strong> receber o imóvel em condições de uso; ter
            preferência na compra em caso de venda do imóvel (art. 27); ser indenizado por
            benfeitorias necessárias; rescindir o contrato com pagamento da multa proporcional;
            renovar o contrato se a relação for residencial e cumprir os requisitos legais.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Deveres do locatário:</strong> pagar o aluguel e encargos pontualmente; usar
            o imóvel exclusivamente para o fim contratado; conservar o imóvel; permitir vistorias
            mediante aviso prévio; comunicar ao locador qualquer problema estrutural.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Direitos do locador:</strong> receber o aluguel em dia; vistoriar o imóvel;
            pedir a desocupação ao final do prazo (em contratos de 30 meses ou mais); cobrar a
            multa rescisória em caso de saída antecipada; rescindir o contrato em caso de
            inadimplência.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Deveres do locador:</strong> entregar o imóvel em condições de habitabilidade;
            arcar com despesas extraordinárias de condomínio; indenizar benfeitorias necessárias;
            não interromper o uso do imóvel sem motivo legal.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Como usar a ferramenta</h2>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li>Preencha os dados completos do locador e do locatário, incluindo RG, CPF e estado civil.</li>
            <li>Descreva o imóvel: endereço, metragem, IPTU e características.</li>
            <li>Defina valor mensal, prazo (recomendamos 30 meses), data de início e índice de reajuste.</li>
            <li>Escolha a modalidade de garantia.</li>
            <li>Defina quem paga IPTU e condomínio.</li>
            <li>Informe a comarca para o foro de eleição.</li>
            <li>Baixe o PDF, imprima duas vias, faça vistoria do imóvel e assinem na presença de duas testemunhas.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Perguntas frequentes</h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Preciso registrar o contrato em cartório?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não é obrigatório. Mas registrar o contrato no Cartório de Registro de Imóveis garante
            o direito de preferência do locatário em caso de venda do imóvel e a vigência do
            contrato perante terceiros adquirentes (cláusula de vigência). Para contratos longos
            ou de valor relevante, é uma boa prática.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O locador pode aumentar o aluguel a qualquer momento?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. O reajuste só pode acontecer uma vez a cada 12 meses, com base no índice acordado
            no contrato. Aumentos fora dessa periodicidade são ilegais.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Vistoria de entrada é obrigatória?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não é obrigatória por lei, mas é altamente recomendada. Sem a vistoria de entrada
            documentando o estado do imóvel, fica difícil para o locador cobrar reparos no momento
            da devolução. Faça uma vistoria detalhada, com fotos, e anexe ao contrato.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Quando posso pedir o imóvel de volta?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Em contratos com prazo de 30 meses ou mais, ao final do prazo, o locador pode pedir o
            imóvel sem justificativa (denúncia vazia). Em contratos com prazo inferior, o locador
            só pode retomar nas hipóteses previstas no art. 47 da Lei do Inquilinato (uso próprio,
            de cônjuge, ascendente ou descendente, ou após 5 anos de prorrogação).
          </p>
        </div>
      </div>
    </>
  );
}
