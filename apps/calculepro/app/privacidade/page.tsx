export default function PrivacidadePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Política de Privacidade
      </h1>
      <p className="text-sm text-gray-400 dark:text-gray-500 mb-8">
        Última atualização: 15 de março de 2026
      </p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            1. Introdução
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro (<a href="https://calculepro.com.br" className="text-indigo-600 dark:text-indigo-400 hover:underline">calculepro.com.br</a>)
            respeita a sua privacidade. Esta política descreve como tratamos as informações
            dos visitantes do nosso site, em conformidade com a Lei Geral de Proteção de Dados
            (LGPD — Lei nº 13.709/2018).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            2. Processamento Local (Client-Side)
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Todas as calculadoras do CalculePro funcionam inteiramente no seu navegador (processamento
            client-side). Isso significa que:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>
              <strong>Nenhum dado salarial, financeiro ou pessoal é enviado para nossos servidores.</strong>{' '}
              Os valores que você digita nas calculadoras são processados localmente no seu
              dispositivo e não são transmitidos pela internet.
            </li>
            <li>
              Os cálculos são realizados usando JavaScript diretamente no seu navegador.
            </li>
            <li>
              Não armazenamos histórico de cálculos, valores digitados ou resultados obtidos.
            </li>
            <li>
              Não exigimos cadastro, login, nome, e-mail ou qualquer informação pessoal para
              utilizar nossas ferramentas.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            3. Dados que Coletamos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro <strong>não coleta dados pessoais identificáveis</strong> diretamente.
            No entanto, serviços de terceiros utilizados no site podem coletar dados de navegação
            de forma automatizada, conforme descrito abaixo.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            4. Google AdSense e Publicidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro utiliza o Google AdSense (ID do editor: ca-pub-5145090180776915) para
            exibir anúncios e manter o serviço gratuito. O Google AdSense pode:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>
              Utilizar cookies para personalizar anúncios com base nos seus interesses e histórico
              de navegação.
            </li>
            <li>
              Coletar informações como endereço IP, tipo de navegador, sistema operacional e
              páginas visitadas para fins de segmentação de anúncios.
            </li>
            <li>
              Usar tecnologias como web beacons e pixels de rastreamento para medir a eficácia
              dos anúncios.
            </li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Você pode optar por desativar a personalização de anúncios visitando as{' '}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Configurações de Anúncios do Google
            </a>{' '}
            ou utilizando a{' '}
            <a
              href="https://optout.aboutads.info/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              página de desativação da Digital Advertising Alliance
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            5. Cookies
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro pode utilizar os seguintes tipos de cookies:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>
              <strong>Cookies essenciais:</strong> Necessários para o funcionamento básico do site,
              como preferências de tema (claro/escuro).
            </li>
            <li>
              <strong>Cookies de publicidade (Google AdSense):</strong> Utilizados pelo Google
              para exibir anúncios relevantes. Esses cookies podem rastrear sua atividade em
              outros sites para personalizar a publicidade.
            </li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Você pode controlar e excluir cookies através das configurações do seu navegador.
            Note que desativar cookies pode afetar a experiência de navegação.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            6. Compartilhamento de Dados
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Não vendemos, alugamos ou compartilhamos dados pessoais com terceiros. Os únicos
            dados coletados são aqueles obtidos automaticamente pelo Google AdSense conforme
            descrito na seção 4, sujeitos à{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Política de Privacidade do Google
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            7. Segurança
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro utiliza conexão segura (HTTPS) para proteger a comunicação entre o seu
            navegador e nosso site. Como não coletamos nem armazenamos dados pessoais em nossos
            servidores, o risco de exposição de dados é mínimo.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            8. Direitos do Usuário (LGPD)
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Conforme a LGPD, você tem direito a:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Confirmar a existência de tratamento de dados</li>
            <li>Acessar seus dados</li>
            <li>Solicitar a correção ou exclusão de dados</li>
            <li>Revogar o consentimento para uso de cookies</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Como o CalculePro não coleta dados pessoais identificáveis, esses direitos se aplicam
            principalmente aos cookies de publicidade do Google, que podem ser gerenciados conforme
            descrito na seção 5.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            9. Menores de Idade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro não é direcionado a menores de 13 anos e não coleta intencionalmente
            informações de crianças. As calculadoras são ferramentas educacionais e informativas
            voltadas para adultos e profissionais.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            10. Alterações nesta Política
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Podemos atualizar esta política periodicamente. Alterações significativas serão
            comunicadas através de aviso no site. Recomendamos revisar esta página regularmente.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            11. Contato
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Para dúvidas sobre esta política de privacidade ou sobre o tratamento dos seus dados,
            entre em contato pelo e-mail{' '}
            <a
              href="mailto:contato@calculepro.com.br"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              contato@calculepro.com.br
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
