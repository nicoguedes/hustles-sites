import type { Metadata } from 'next';
import { twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de Privacidade do GeradorFacil. Saiba como tratamos seus dados e protegemos sua privacidade.',
  alternates: {
    canonical: 'https://geradorfacil.com/privacidade',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'GeradorFacil',
    title: 'Política de Privacidade - GeradorFacil',
    description: 'Saiba como o GeradorFacil trata seus dados e protege sua privacidade.',
    url: 'https://geradorfacil.com/privacidade',
    images: [{ url: 'https://geradorfacil.com/og-image.jpg', width: 1200, height: 630, alt: 'Política de Privacidade - GeradorFacil' }],
  },
  twitter: twitterCard('Política de Privacidade - GeradorFacil', 'Saiba como o GeradorFacil trata seus dados e protege sua privacidade.'),
};

export default function PrivacidadePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Política de Privacidade
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
        Última atualização: 15 de março de 2026
      </p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O GeradorFacil (<a href="https://geradorfacil.com" className="text-emerald-600 dark:text-emerald-400 hover:underline">geradorfacil.com</a>)
          valoriza a privacidade dos seus usuários. Esta Política de Privacidade explica como
          coletamos, usamos e protegemos as informações quando você utiliza nosso site e
          nossas ferramentas.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          1. Processamento Local de Dados
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Todas as ferramentas do GeradorFacil funcionam inteiramente no seu navegador. Isso significa
          que os dados que você insere nas nossas ferramentas — como textos para contagem de caracteres,
          configurações de senha ou valores para cálculos — são processados localmente no seu
          dispositivo usando JavaScript.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          <strong>Nenhum dado inserido nas ferramentas é enviado para nossos servidores ou para terceiros.</strong>{' '}
          Os resultados gerados (CPFs, CNPJs, senhas, QR Codes, UUIDs, etc.) são criados
          exclusivamente no seu navegador e não são armazenados em nenhum servidor.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          2. Informações que Coletamos
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Não coletamos informações pessoais identificáveis dos nossos usuários. Não exigimos
          cadastro, login, nome, e-mail ou qualquer outro dado pessoal para utilizar nossas
          ferramentas.
        </p>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
          2.1 Dados de Navegação
        </h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Como a maioria dos sites na internet, podemos coletar automaticamente informações
          técnicas básicas de navegação, incluindo:
        </p>
        <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
          <li>Endereço IP (anonimizado)</li>
          <li>Tipo de navegador e sistema operacional</li>
          <li>Páginas visitadas e tempo de permanência</li>
          <li>URL de referência (site que direcionou você ao GeradorFacil)</li>
        </ul>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Essas informações são usadas exclusivamente para fins estatísticos e de melhoria
          do serviço, e não são associadas a nenhum usuário individual.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          3. Cookies e Armazenamento Local
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O GeradorFacil utiliza armazenamento local do navegador (localStorage) apenas para
          salvar suas preferências de tema (claro ou escuro). Não utilizamos cookies próprios
          para rastreamento.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Serviços de terceiros integrados ao nosso site podem utilizar cookies para seus
          próprios fins, conforme descrito na seção abaixo.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          4. Serviços de Terceiros
        </h2>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
          4.1 Google AdSense
        </h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Utilizamos o Google AdSense para exibir anúncios no site. O Google AdSense pode
          usar cookies e tecnologias semelhantes para exibir anúncios baseados em visitas
          anteriores ao nosso site ou a outros sites na internet. Você pode desativar a
          publicidade personalizada nas{' '}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Configurações de Anúncios do Google
          </a>.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Para mais informações sobre como o Google usa dados de sites parceiros, visite:{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Como o Google usa informações de sites ou apps que utilizam nossos serviços
          </a>.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          5. Segurança
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O GeradorFacil utiliza conexão HTTPS (SSL/TLS) para proteger a comunicação entre
          o seu navegador e nosso servidor. Como não coletamos nem armazenamos dados pessoais,
          os riscos de segurança são minimizados. Nosso site é hospedado em infraestrutura
          segura da Cloudflare, que oferece proteção adicional contra ataques DDoS e outras
          ameaças.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          6. Links Externos
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Nosso site pode conter links para outros sites. Não somos responsáveis pelas
          práticas de privacidade de sites externos. Recomendamos que você leia a política
          de privacidade de cada site que visitar.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          7. Direitos dos Usuários
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Como não coletamos dados pessoais identificáveis, não mantemos informações que
          possam ser objeto de solicitações de acesso, correção ou exclusão. Se você tiver
          qualquer dúvida sobre privacidade, entre em contato conosco.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          8. Menores de Idade
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O GeradorFacil não é direcionado a menores de 13 anos e não coletamos
          intencionalmente informações de crianças.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          9. Alterações nesta Política
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Podemos atualizar esta Política de Privacidade periodicamente. Quaisquer alterações
          serão publicadas nesta página com a data de atualização revisada. Recomendamos que
          você revise esta página regularmente.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          10. Contato
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Se você tiver dúvidas ou preocupações sobre esta Política de Privacidade, entre em
          contato conosco pelo e-mail{' '}
          <a
            href="mailto:contato@geradorfacil.com"
            className="text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            contato@geradorfacil.com
          </a>.
        </p>
      </div>
    </div>
  );
}
