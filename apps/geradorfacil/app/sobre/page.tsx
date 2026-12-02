import type { Metadata } from 'next';
import { twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Sobre o GeradorFacil' },
  description:
    'Conheça o GeradorFacil: ferramentas online gratuitas para desenvolvedores e profissionais. Geradores de CPF, CNPJ, senhas, QR Code e muito mais.',
  alternates: {
    canonical: 'https://geradorfacil.com/sobre',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'GeradorFacil',
    title: 'Sobre o GeradorFacil',
    description:
      'Conheça o GeradorFacil: ferramentas online gratuitas para desenvolvedores e profissionais.',
    url: 'https://geradorfacil.com/sobre',
    images: [{ url: 'https://geradorfacil.com/og-image.jpg', width: 1200, height: 630, alt: 'Sobre o GeradorFacil' }],
  },
  twitter: twitterCard('Sobre o GeradorFacil', 'Conheça o GeradorFacil: ferramentas online gratuitas para desenvolvedores e profissionais.'),
};

export default function SobrePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'Sobre o GeradorFacil',
            url: 'https://geradorfacil.com/sobre',
            description:
              'Ferramentas online gratuitas para desenvolvedores e profissionais brasileiros.',
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Sobre o GeradorFacil
        </h1>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            O <strong>GeradorFacil</strong> é uma plataforma de ferramentas online gratuitas criada para
            facilitar o dia a dia de desenvolvedores de software, profissionais de tecnologia, estudantes
            e qualquer pessoa que precise de utilitários práticos na internet.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
            Nossa Missão
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Acreditamos que ferramentas úteis devem ser acessíveis a todos, sem custos, sem cadastros
            e sem complicações. Por isso, desenvolvemos cada ferramenta com foco em simplicidade,
            velocidade e segurança. Todas as nossas ferramentas funcionam diretamente no seu navegador,
            sem necessidade de instalação ou envio de dados para servidores externos.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
            Nossas Ferramentas
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O GeradorFacil oferece uma coleção de ferramentas cuidadosamente desenvolvidas para
            atender às necessidades mais comuns de quem trabalha com tecnologia e desenvolvimento:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>
              <strong>Gerador de CPF e CNPJ:</strong> Gere números válidos para testes de software,
              validação de formulários e ambientes de desenvolvimento. Os números são criados usando
              os algoritmos oficiais de validação da Receita Federal.
            </li>
            <li>
              <strong>Gerador de Senhas:</strong> Crie senhas fortes e seguras com personalização
              completa de comprimento, tipos de caracteres e complexidade. Ideal para proteger
              suas contas online.
            </li>
            <li>
              <strong>Gerador de QR Code:</strong> Transforme qualquer texto ou URL em um QR Code
              personalizado. Escolha cores, tamanho e baixe em formato PNG de alta qualidade.
            </li>
            <li>
              <strong>Gerador de UUID:</strong> Gere identificadores únicos universais (UUID v4) para
              uso em bancos de dados, APIs e sistemas distribuídos.
            </li>
            <li>
              <strong>Gerador de Texto:</strong> Crie texto placeholder (Lorem Ipsum) para projetos de design
              e desenvolvimento web, com opções de parágrafos, frases ou palavras.
            </li>
            <li>
              <strong>Contador de Caracteres:</strong> Conte caracteres, palavras, frases e parágrafos
              em tempo real. Inclui limites específicos para redes sociais como Twitter, Instagram e LinkedIn.
            </li>
            <li>
              <strong>Calculadora PJ vs CLT:</strong> Compare os regimes tributários e descubra qual
              modalidade de contratação é mais vantajosa para o seu caso.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
            Privacidade e Segurança
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A privacidade dos nossos usuários é uma prioridade. Todas as ferramentas do GeradorFacil
            processam dados localmente no seu navegador, utilizando JavaScript. Isso significa que:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>Nenhum dado é enviado para nossos servidores</li>
            <li>Não armazenamos informações pessoais dos usuários</li>
            <li>Não é necessário criar conta ou fazer login</li>
            <li>O processamento acontece 100% no seu dispositivo</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Para mais detalhes, consulte nossa{' '}
            <a href="/privacidade" className="text-emerald-600 dark:text-emerald-400 hover:underline">
              Política de Privacidade
            </a>{' '}
            e nossos{' '}
            <a href="/termos" className="text-emerald-600 dark:text-emerald-400 hover:underline">
              Termos de Uso
            </a>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
            Tecnologia
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O GeradorFacil é construído com tecnologias modernas de desenvolvimento web, incluindo
            Next.js e Tailwind CSS. O site é otimizado para carregamento rápido, acessibilidade
            e compatibilidade com todos os navegadores modernos, tanto em desktops quanto em
            dispositivos móveis. Oferecemos também suporte a modo escuro para maior conforto visual.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
            Contato
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Tem alguma dúvida, sugestão de ferramenta ou encontrou algum problema? Entre em contato
            conosco pelo e-mail{' '}
            <a
              href="mailto:contato@geradorfacil.com"
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              contato@geradorfacil.com
            </a>.
            Adoramos receber feedback e estamos sempre trabalhando para melhorar nossas ferramentas
            e adicionar novas funcionalidades.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
            Nosso Compromisso
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O GeradorFacil se compromete a:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>Manter todas as ferramentas 100% gratuitas e sem limites de uso</li>
            <li>Priorizar a privacidade e segurança dos usuários</li>
            <li>Continuar desenvolvendo novas ferramentas úteis</li>
            <li>Manter o site atualizado com as melhores práticas de acessibilidade e performance</li>
          </ul>
        </div>
      </div>
    </>
  );
}
