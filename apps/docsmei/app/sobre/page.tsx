import type { Metadata } from 'next';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { pageMetadata } from '../components/seo';
import { ANO_REFERENCIA } from '../data/mei';

export const metadata: Metadata = pageMetadata({
  path: '/sobre',
  title: 'Sobre Nós: Missão, Ferramentas e Privacidade',
  description:
    'Conheça o DocsMEI: documentos, contratos e calculadoras grátis para microempreendedores individuais (MEI) e profissionais autônomos do Brasil.',
  ogTitle: 'Sobre o DocsMEI',
});

export default function SobrePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'Sobre o DocsMEI',
            url: 'https://docsmei.com/sobre',
            description:
              'Documentos profissionais grátis para microempreendedores individuais e autônomos brasileiros.',
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Sobre', href: '/sobre' }]} />

        <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white mb-6">
          Sobre o DocsMEI
        </h1>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-5">
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            O <strong>DocsMEI</strong> é uma plataforma gratuita de documentos profissionais criada
            especialmente para microempreendedores individuais (MEI) e profissionais autônomos brasileiros.
            Nosso objetivo é descomplicar a parte burocrática de quem trabalha por conta própria,
            oferecendo modelos prontos de orçamentos, contratos, declarações, procurações e calculadoras
            úteis — tudo no mesmo lugar, sem cadastro e sem custos.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Nossa missão</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Ser MEI ou autônomo no Brasil exige tempo, organização e acesso a ferramentas que muitas
            vezes só estão disponíveis em pacotes pagos de gestão empresarial. O DocsMEI nasceu para
            mudar isso: acreditamos que documentos básicos como um orçamento bem formatado, um contrato
            de prestação de serviços padrão ou uma declaração de residência não deveriam custar nada
            nem exigir que você crie uma conta em um sistema complexo. Tudo aqui é direto ao ponto:
            preencha o formulário, gere o PDF e use.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Para quem é o DocsMEI</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Nossas ferramentas são pensadas para:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1.5">
            <li>Microempreendedores individuais (MEI) que precisam emitir orçamentos e contratos no dia a dia</li>
            <li>Profissionais autônomos sem CNPJ que prestam serviços para pessoas físicas e jurídicas</li>
            <li>Pequenos prestadores de serviço (cabeleireiros, eletricistas, designers, professores particulares, faxineiras, etc.)</li>
            <li>Locadores e locatários que precisam de um contrato de aluguel residencial simples</li>
            <li>Qualquer pessoa que precise de uma declaração de residência ou procuração particular para fins administrativos</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Nossas ferramentas</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O DocsMEI oferece uma seleção curada de ferramentas essenciais:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1.5">
            <li><strong>Gerador de Orçamento:</strong> crie propostas comerciais profissionais com itens, valores e condições de pagamento.</li>
            <li><strong>Contrato de Prestação de Serviços:</strong> modelo padrão com cláusulas essenciais para formalizar trabalhos PJ ou PF.</li>
            <li><strong>Contrato de Locação Residencial:</strong> modelo baseado na Lei do Inquilinato (Lei 8.245/91).</li>
            <li><strong>Declaração de Residência:</strong> documento simples para apresentar a órgãos públicos e instituições.</li>
            <li><strong>Procuração Simples:</strong> procuração particular para representação em atos cotidianos.</li>
            <li><strong>Calculadora DAS-MEI {ANO_REFERENCIA}:</strong> calcule o valor mensal do DAS e acompanhe seu limite anual de faturamento.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Tecnologia e privacidade</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O DocsMEI é construído com Next.js e hospedado na Cloudflare Pages. Todo o processamento
            acontece diretamente no seu navegador, usando JavaScript e a biblioteca pdf-lib para gerar
            os PDFs. Isso significa que <strong>nenhum dado que você digita aqui é enviado para servidores nossos</strong>:
            seu nome, CPF, endereço, valores e cláusulas ficam exclusivamente no seu dispositivo. A
            única consulta externa é opcional: ao clicar em &quot;Buscar&quot; ao lado de um CNPJ ou CEP,
            apenas esse número é consultado na BrasilAPI (serviço público e gratuito) para
            preencher o endereço ou a razão social automaticamente.
            Quando você clica em &quot;baixar PDF&quot;, o arquivo é gerado e baixado localmente, sem
            passar por qualquer banco de dados nosso. Para detalhes completos, leia nossa{' '}
            <a href="/privacidade" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              Política de Privacidade
            </a>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Por que é grátis?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O DocsMEI é mantido por anúncios automáticos do Google AdSense. Isso nos permite oferecer
            todas as ferramentas sem cobrar nada e sem limitar o número de documentos que você pode
            gerar. Acreditamos que esse modelo é mais justo para o pequeno empreendedor do que paywalls
            ou planos mensais que não cabem no orçamento de quem está começando.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Contato</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Tem uma sugestão de ferramenta, encontrou um bug ou quer falar com a gente? Mande um e-mail
            para{' '}
            <a href="mailto:contato@docsmei.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              contato@docsmei.com
            </a>. Lemos todas as mensagens e usamos o feedback dos usuários para priorizar novas
            funcionalidades.
          </p>
        </div>
      </div>
    </>
  );
}
