import type { Metadata } from 'next';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { pageMetadata } from '../components/seo';

export const metadata: Metadata = pageMetadata({
  path: '/privacidade',
  title: 'Política de Privacidade',
  description:
    'Política de Privacidade do DocsMEI. Saiba como tratamos seus dados, processamento no navegador, consultas opcionais de CNPJ/CEP, cookies do AdSense e seus direitos sob a LGPD.',
  ogTitle: 'Política de Privacidade - DocsMEI',
});

export default function PrivacidadePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Privacidade', href: '/privacidade' }]} />

      <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white mb-2">
        Política de Privacidade
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
        Última atualização: 2 de dezembro de 2026
      </p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-5">
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O DocsMEI (<a href="https://docsmei.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">docsmei.com</a>)
          respeita a privacidade dos seus usuários. Esta Política de Privacidade explica como tratamos
          as informações quando você usa nosso site e nossas ferramentas. Ao continuar usando o DocsMEI,
          você concorda com as práticas descritas abaixo.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">1. Processamento 100% no seu navegador</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Todas as ferramentas do DocsMEI funcionam exclusivamente no seu navegador. Isso significa que
          os dados que você digita nos formulários — nome, CPF, CNPJ, endereço, valores, cláusulas
          contratuais, descrições de itens, etc. — são processados localmente no seu dispositivo
          usando JavaScript. <strong>Nenhuma dessas informações é enviada para nossos servidores ou
          armazenada em qualquer banco de dados nosso.</strong> Os PDFs são gerados pela biblioteca
          pdf-lib diretamente no navegador e baixados localmente.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          As ferramentas salvam automaticamente um rascunho no seu dispositivo usando o
          localStorage do navegador, para que você não perca o que digitou. Esses rascunhos ficam apenas no seu próprio computador ou celular
          e podem ser apagados a qualquer momento limpando os dados do site nas configurações do
          navegador. Em computadores compartilhados, recomendamos usar uma janela anônima.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          <strong>Consultas opcionais de CNPJ e CEP.</strong> Alguns formulários têm um botão
          &quot;Buscar&quot; ao lado do CNPJ ou do CEP. Somente quando você clica nele, o número
          digitado (e nada mais) é enviado diretamente do seu navegador para a{' '}
          <a href="https://brasilapi.com.br" target="_blank" rel="noopener" className="text-indigo-600 dark:text-indigo-400 hover:underline">BrasilAPI</a>,
          um projeto público e gratuito que devolve dados cadastrais públicos (razão social e
          endereço do CNPJ, na base aberta da Receita Federal, ou logradouro do CEP). O DocsMEI não
          recebe nem armazena essas consultas.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">2. Informações que coletamos automaticamente</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Como qualquer site na internet, recebemos automaticamente alguns dados técnicos do seu
          navegador quando você acessa o DocsMEI: endereço IP, tipo de navegador, sistema operacional,
          páginas visitadas e tempo de permanência. Esses dados são processados pelo nosso provedor
          de hospedagem (Cloudflare) e por ferramentas de análise para fins de segurança e melhoria
          do site. Não vinculamos esses dados técnicos a você como pessoa.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">3. Cookies e Google AdSense</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O DocsMEI usa o Google AdSense para exibir anúncios e se manter gratuito. O AdSense pode
          usar cookies e tecnologias similares para personalizar os anúncios que você vê com base no
          seu histórico de navegação em outros sites. O Google é o responsável por esses cookies, e
          você pode controlar suas preferências de anúncios na página{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            Configurações de Anúncios do Google
          </a>{' '}
          ou desativar a personalização através do{' '}
          <a href="https://www.aboutads.info" target="_blank" rel="noopener" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            aboutads.info
          </a>.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Também usamos um cookie técnico próprio (no localStorage) apenas para lembrar sua preferência
          de tema (claro ou escuro). Esse cookie não rastreia você nem é compartilhado com terceiros.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">4. LGPD e seus direitos</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O DocsMEI está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018).
          Como praticamente não coletamos dados pessoais (todo o processamento é local), o impacto
          sobre sua privacidade é mínimo. Ainda assim, você tem todos os direitos previstos na lei:
        </p>
        <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1.5">
          <li>Confirmar a existência de tratamento de dados</li>
          <li>Acessar, corrigir ou excluir seus dados</li>
          <li>Solicitar a portabilidade dos dados</li>
          <li>Revogar o consentimento</li>
          <li>Apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD)</li>
        </ul>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Para exercer qualquer um desses direitos, escreva para{' '}
          <a href="mailto:contato@docsmei.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            contato@docsmei.com
          </a>.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">5. Segurança</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O DocsMEI é servido exclusivamente via HTTPS, com certificado TLS válido. Como os dados
          inseridos nos formulários não saem do seu navegador, o risco de vazamento por
          intermediação é zero — ninguém entre você e o nosso servidor consegue ler informações
          sensíveis, porque elas simplesmente não trafegam.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">6. Serviços de terceiros</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Usamos os seguintes serviços de terceiros, que possuem suas próprias políticas de privacidade:
        </p>
        <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1.5">
          <li><strong>Cloudflare Pages:</strong> hospedagem do site e CDN.</li>
          <li><strong>Google Fonts:</strong> fontes tipográficas.</li>
          <li><strong>Google AdSense:</strong> exibição de anúncios automáticos.</li>
          <li><strong>BrasilAPI:</strong> consulta opcional de CNPJ e CEP, acionada apenas quando você clica em &quot;Buscar&quot;.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">7. Alterações desta política</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Podemos atualizar esta Política de Privacidade periodicamente. A data da última atualização
          fica indicada no topo desta página. Mudanças significativas serão destacadas no site.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">8. Contato</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Dúvidas ou solicitações relacionadas à privacidade?{' '}
          <a href="mailto:contato@docsmei.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            contato@docsmei.com
          </a>.
        </p>
      </div>
    </div>
  );
}
