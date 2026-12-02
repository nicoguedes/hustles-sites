import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Termos de uso do CustoKm. Condições para utilização da calculadora gratuita de custo por km para motoristas de aplicativo.',
  alternates: { canonical: '/termos' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://custokm.com.br/termos',
    siteName: 'CustoKm',
    title: 'Termos de Uso — CustoKm',
    description:
      'Termos de uso do CustoKm. Condições para utilização da calculadora gratuita de custo por km.',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630, alt: 'CustoKm - Termos de Uso' }],
  },
};

export default function TermosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">Termos de Uso</h1>
      <p className="text-sm text-gray-500 mb-8">Última atualização: 15 de março de 2026</p>

      <div className="prose prose-invert prose-sm max-w-none prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
        <h2>1. Aceitação dos Termos</h2>
        <p>
          Ao acessar e utilizar o site <strong>CustoKm</strong> (custokm.com.br), você concorda com estes
          Termos de Uso. Caso não concorde, por favor, não utilize o site.
        </p>

        <h2>2. Descrição do Serviço</h2>
        <p>
          O CustoKm oferece calculadoras gratuitas para motoristas de aplicativo (Uber, 99, iFood e outros),
          incluindo:
        </p>
        <ul>
          <li>Calculadora de custo por km rodado</li>
          <li>Simulador de "vale a pena essa corrida?"</li>
          <li>Conteúdo educativo no blog sobre finanças para motoristas</li>
        </ul>
        <p>
          Todas as ferramentas funcionam diretamente no navegador. Nenhum dado é enviado para servidores
          externos. Os dados do veículo e das corridas ficam salvos apenas no seu dispositivo.
        </p>

        <h2>3. Uso Permitido</h2>
        <p>Você pode utilizar o CustoKm para:</p>
        <ul>
          <li>Calcular custos e lucros como motorista de aplicativo</li>
          <li>Tomar decisões pessoais sobre aceitar ou recusar corridas</li>
          <li>Consultar conteúdo educativo do blog</li>
        </ul>
        <p>
          É proibido utilizar o site para fins ilegais, tentar acessar sistemas ou dados de forma não
          autorizada, ou reproduzir o conteúdo para fins comerciais sem autorização.
        </p>

        <h2>4. Resultados e Estimativas</h2>
        <p>
          Os valores apresentados pelas calculadoras são <strong>estimativas</strong> baseadas nos dados
          informados pelo usuário. O CustoKm <strong>não garante</strong> a precisão dos resultados, que
          podem variar conforme:
        </p>
        <ul>
          <li>Condições reais do veículo e da estrada</li>
          <li>Variações nos preços de combustível e manutenção</li>
          <li>Mudanças nas tarifas dos aplicativos</li>
          <li>Alterações na legislação tributária</li>
        </ul>
        <p>
          Os resultados não substituem orientação profissional de contadores, mecânicos ou consultores
          financeiros. Use as calculadoras como ferramenta auxiliar, não como única base para decisões
          financeiras.
        </p>

        <h2>5. Propriedade Intelectual</h2>
        <p>
          Todo o conteúdo do CustoKm (textos, calculadoras, design, logotipo e código-fonte) é de
          propriedade do CustoKm e está protegido por leis de direitos autorais. É permitido compartilhar
          links para o site, mas não é permitido copiar ou reproduzir o conteúdo sem autorização prévia.
        </p>

        <h2>6. Publicidade</h2>
        <p>
          O CustoKm exibe anúncios fornecidos pelo <strong>Google AdSense</strong> para manter o serviço
          gratuito. Os anúncios são selecionados e gerenciados pelo Google. O CustoKm não tem controle
          sobre o conteúdo específico dos anúncios exibidos.
        </p>

        <h2>7. Disponibilidade</h2>
        <p>
          O CustoKm se esforça para manter o site disponível, mas não garante acesso ininterrupto.
          O serviço pode ser suspenso temporariamente para manutenção ou atualizações, sem aviso prévio.
        </p>

        <h2>8. Limitação de Responsabilidade</h2>
        <p>
          O CustoKm é fornecido "como está", sem garantias de qualquer tipo. Não nos responsabilizamos
          por decisões tomadas com base nos resultados das calculadoras, perdas financeiras ou qualquer
          dano direto ou indireto decorrente do uso do site.
        </p>

        <h2>9. Alterações nos Termos</h2>
        <p>
          Estes termos podem ser atualizados a qualquer momento. Alterações significativas serão comunicadas
          por meio de aviso no site. O uso continuado do site após alterações constitui aceitação dos novos
          termos.
        </p>

        <h2>10. Legislação Aplicável</h2>
        <p>
          Estes termos são regidos pelas leis da República Federativa do Brasil. Eventuais disputas serão
          resolvidas no foro da comarca do domicílio do usuário, conforme o Código de Defesa do Consumidor.
        </p>

        <h2>11. Contato</h2>
        <p>
          Para dúvidas sobre estes termos, entre em contato pelo e-mail{' '}
          <a href="mailto:contato@custokm.com.br" className="text-green-400 hover:underline">
            contato@custokm.com.br
          </a>
          .
        </p>
      </div>
    </div>
  );
}
