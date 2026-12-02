import type { Metadata } from 'next';
import { twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Termos de Uso do GeradorFacil. Conheça as regras e condições para utilização das nossas ferramentas online gratuitas.',
  alternates: {
    canonical: 'https://geradorfacil.com/termos',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'GeradorFacil',
    title: 'Termos de Uso - GeradorFacil',
    description: 'Termos de Uso do GeradorFacil. Conheça as regras e condições para utilização das nossas ferramentas.',
    url: 'https://geradorfacil.com/termos',
    images: [{ url: 'https://geradorfacil.com/og-image.jpg', width: 1200, height: 630, alt: 'Termos de Uso - GeradorFacil' }],
  },
  twitter: twitterCard('Termos de Uso - GeradorFacil', 'Termos de Uso do GeradorFacil. Conheça as regras e condições para utilização das nossas ferramentas.'),
};

export default function TermosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Termos de Uso
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
        Última atualização: 15 de março de 2026
      </p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Ao acessar e utilizar o GeradorFacil (<a href="https://geradorfacil.com" className="text-emerald-600 dark:text-emerald-400 hover:underline">geradorfacil.com</a>),
          você concorda com os seguintes Termos de Uso. Se você não concordar com algum dos
          termos abaixo, por favor, não utilize o site.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          1. Aceitação dos Termos
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Ao utilizar qualquer ferramenta disponível no GeradorFacil, você declara ter lido,
          compreendido e aceito estes Termos de Uso em sua totalidade. O uso continuado do site
          após eventuais alterações destes termos constitui aceitação das modificações.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          2. Descrição do Serviço
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O GeradorFacil é uma plataforma que oferece ferramentas online gratuitas, incluindo,
          mas não se limitando a: geradores de CPF, CNPJ, senhas, QR Codes, UUIDs, Lorem Ipsum,
          contador de caracteres e calculadoras. Todas as ferramentas são disponibilizadas
          gratuitamente e funcionam diretamente no navegador do usuário.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          3. Uso Permitido
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          As ferramentas do GeradorFacil podem ser utilizadas para:
        </p>
        <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
          <li>Testes e desenvolvimento de software</li>
          <li>Validação de formulários e sistemas</li>
          <li>Fins educacionais e de aprendizado</li>
          <li>Uso pessoal e profissional legítimo</li>
          <li>Criação de conteúdo e design (QR Codes, Lorem Ipsum)</li>
          <li>Análise de texto (contador de caracteres)</li>
          <li>Planejamento financeiro pessoal (calculadora PJ vs CLT)</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          4. Uso Proibido
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          É expressamente proibido utilizar as ferramentas do GeradorFacil para:
        </p>
        <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
          <li>
            <strong>Fraude ou falsidade ideológica:</strong> Utilizar números de CPF ou CNPJ gerados
            para se passar por outra pessoa, abrir contas fraudulentas, realizar compras ou qualquer
            outra atividade ilegal
          </li>
          <li>
            <strong>Atividades ilegais:</strong> Qualquer uso que viole leis federais, estaduais ou
            municipais brasileiras, ou leis de qualquer outra jurisdição aplicável
          </li>
          <li>
            <strong>Spam ou abuso:</strong> Utilizar as ferramentas para gerar conteúdo para fins de
            spam, phishing ou engenharia social
          </li>
          <li>
            <strong>Sobrecarga do serviço:</strong> Realizar acessos automatizados em massa (scraping,
            bots) que possam sobrecarregar nossos servidores
          </li>
        </ul>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O uso de números de CPF ou CNPJ falsos para se passar por outra pessoa é crime
          previsto no Art. 299 do Código Penal Brasileiro (falsidade ideológica), podendo
          resultar em pena de reclusão de 1 a 5 anos.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          5. Isenção de Responsabilidade
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          As ferramentas do GeradorFacil são fornecidas &quot;como estão&quot;, sem garantias de
          qualquer tipo, expressas ou implícitas. O GeradorFacil não se responsabiliza por:
        </p>
        <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
          <li>Uso indevido das ferramentas ou dos dados gerados</li>
          <li>Danos diretos ou indiretos decorrentes do uso do site</li>
          <li>Indisponibilidade temporária do serviço</li>
          <li>Decisões financeiras baseadas na calculadora PJ vs CLT (consulte um contador para orientação profissional)</li>
          <li>Perda de senhas geradas que não foram salvas pelo usuário</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          6. Precisão dos Cálculos
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Embora nos esforcemos para manter todas as ferramentas e calculadoras precisas e
          atualizadas, não garantimos a exatidão absoluta dos resultados. A calculadora PJ vs CLT,
          por exemplo, utiliza alíquotas e valores de referência que podem ser alterados pelo
          governo. Sempre consulte um profissional de contabilidade para decisões financeiras importantes.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          7. Propriedade Intelectual
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Todo o conteúdo do site GeradorFacil, incluindo textos, design, logotipos, código-fonte
          e interface, é de propriedade do GeradorFacil e está protegido pelas leis de direitos
          autorais brasileiras e internacionais.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Os dados gerados pelas ferramentas (CPFs, senhas, QR Codes, etc.) não são de nossa
          propriedade e podem ser livremente utilizados pelo usuário, respeitando os limites
          legais descritos nestes termos.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          8. Publicidade
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O GeradorFacil é um serviço gratuito sustentado por publicidade. Utilizamos o Google
          AdSense para exibir anúncios relevantes. Os anúncios são fornecidos por terceiros e
          não representam endosso ou recomendação do GeradorFacil. Para mais informações sobre
          como os anúncios funcionam, consulte nossa{' '}
          <a href="/privacidade" className="text-emerald-600 dark:text-emerald-400 hover:underline">
            Política de Privacidade
          </a>.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          9. Modificações do Serviço
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          O GeradorFacil reserva-se o direito de modificar, suspender ou descontinuar qualquer
          ferramenta ou funcionalidade do site a qualquer momento, sem aviso prévio. Também
          podemos adicionar novas ferramentas periodicamente.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          10. Alterações nos Termos
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Podemos atualizar estes Termos de Uso a qualquer momento. As alterações entram em
          vigor imediatamente após sua publicação nesta página. A data da última atualização
          será sempre indicada no topo desta página.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          11. Legislação Aplicável
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Qualquer
          disputa será submetida ao foro da comarca do domicílio do usuário, conforme previsto
          no Código de Defesa do Consumidor.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">
          12. Contato
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco pelo
          e-mail{' '}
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
