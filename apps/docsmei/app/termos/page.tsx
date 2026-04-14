import type { Metadata } from 'next';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Termos de Uso do DocsMEI. Regras, disclaimers, propriedade intelectual, modelo publicitário e limitação de responsabilidade.',
  alternates: { canonical: 'https://docsmei.com/termos' },
  openGraph: {
    title: 'Termos de Uso - DocsMEI',
    description: 'Conheça as regras e limitações de uso do DocsMEI.',
    url: 'https://docsmei.com/termos',
  },
};

export default function TermosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ name: 'Início', href: '/' }, { name: 'Termos', href: '/termos' }]} />

      <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 dark:text-white mb-2">
        Termos de Uso
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
        Última atualização: 13 de abril de 2026
      </p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-5">
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Estes Termos de Uso regem o acesso e a utilização do site DocsMEI (docsmei.com) e de todas
          as ferramentas, modelos e calculadoras nele disponibilizados. Ao usar o DocsMEI, você
          concorda integralmente com estes termos. Se discordar de qualquer cláusula, por favor não
          use o serviço.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">1. Uso permitido</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O DocsMEI é livre para uso pessoal e comercial, sem restrições de quantidade. Você pode
          gerar quantos documentos quiser, modificá-los como desejar e usá-los nas suas atividades
          profissionais e particulares. Não exigimos atribuição, embora apreciemos quando alguém
          recomenda o site.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">2. Uso proibido</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          É expressamente proibido usar o DocsMEI para:
        </p>
        <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1.5">
          <li>Praticar fraudes, falsidade ideológica, estelionato ou qualquer outro crime</li>
          <li>Gerar documentos contendo dados de terceiros sem autorização</li>
          <li>Fazer engenharia reversa, scraping massivo ou tentar comprometer a segurança do site</li>
          <li>Distribuir cópias do site ou criar serviços derivados que se passem pelo DocsMEI</li>
          <li>Qualquer atividade que viole leis brasileiras ou direitos de terceiros</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">3. Disclaimer jurídico (importante)</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          <strong>Os modelos de contratos, declarações, procurações e outros documentos disponibilizados
          no DocsMEI são apenas referências genéricas.</strong> Eles foram elaborados para situações
          comuns e simples, e podem não ser adequados para casos específicos, valores elevados, partes
          internacionais, regimes especiais ou disputas em curso. O DocsMEI não presta serviços
          jurídicos, não substitui um advogado e não oferece consultoria legal.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          <strong>Você é o único responsável pelo conteúdo final do documento e pelo uso que dele
          faz.</strong> Antes de assinar ou enviar um documento gerado aqui — especialmente contratos
          com valor relevante, contratos imobiliários, ou documentos que envolvam responsabilidade
          civil ou criminal — recomendamos fortemente a revisão por um advogado de sua confiança.
          O DocsMEI não se responsabiliza por prejuízos decorrentes do uso dos modelos.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          As calculadoras (incluindo a calculadora DAS-MEI) são fornecidas a título informativo. Os
          valores oficiais devem sempre ser confirmados nos canais governamentais competentes (Portal
          do Empreendedor, Receita Federal, Sebrae, etc.).
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">4. Propriedade intelectual</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          A marca, o design, a interface e o código-fonte do DocsMEI são de propriedade dos seus
          criadores. Os modelos de documentos por si só não são protegidos por copyright (são modelos
          padrão amplamente disponíveis), mas a forma como o site organiza, gera e apresenta esses
          modelos é protegida. É proibido reproduzir o site ou suas partes substanciais sem
          autorização.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">5. Modelo publicitário</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O DocsMEI é um serviço gratuito sustentado pela exibição de anúncios automáticos do Google
          AdSense. Esses anúncios são selecionados pelo Google e podem ser personalizados conforme
          o seu histórico de navegação. Não temos controle direto sobre quais anúncios são exibidos
          e não endossamos os produtos ou serviços anunciados. Para mais informações sobre como o
          AdSense funciona, consulte nossa{' '}
          <a href="/privacidade" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            Política de Privacidade
          </a>.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">6. Disponibilidade do serviço</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Fazemos o possível para manter o DocsMEI disponível 24 horas por dia, 7 dias por semana,
          mas não garantimos disponibilidade ininterrupta. O site pode ficar fora do ar para
          manutenção, atualizações ou por motivos fora do nosso controle. Reservamo-nos o direito
          de modificar, suspender ou descontinuar qualquer ferramenta a qualquer momento, sem aviso
          prévio.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">7. Limitação de responsabilidade</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O DocsMEI é fornecido &quot;como está&quot; (as is), sem garantias de qualquer espécie,
          expressas ou implícitas. Em nenhuma hipótese o DocsMEI ou seus mantenedores serão
          responsáveis por danos diretos, indiretos, incidentais, consequenciais, perda de lucros,
          perda de dados ou qualquer outro prejuízo decorrente do uso ou da impossibilidade de uso
          do site.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">8. Lei aplicável e foro</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica eleito
          o foro da comarca do Rio de Janeiro/RJ para dirimir quaisquer controvérsias decorrentes
          deste documento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">9. Alterações dos termos</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Podemos alterar estes Termos de Uso a qualquer momento, publicando a versão atualizada
          nesta página. O uso continuado do DocsMEI após qualquer alteração constitui aceitação dos
          novos termos.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">10. Contato</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Dúvidas sobre estes termos?{' '}
          <a href="mailto:contato@docsmei.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            contato@docsmei.com
          </a>.
        </p>
      </div>
    </div>
  );
}
