import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de privacidade do CustoKm. Saiba como tratamos seus dados. Processamento 100% no navegador, sem coleta de dados pessoais.',
  alternates: { canonical: '/privacidade' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://custokm.com.br/privacidade',
    siteName: 'CustoKm',
    title: 'Política de Privacidade — CustoKm',
    description:
      'Política de privacidade do CustoKm. Processamento 100% no navegador, sem coleta de dados pessoais.',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630, alt: 'CustoKm - Privacidade' }],
  },
};

export default function PrivacidadePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">Política de Privacidade</h1>
      <p className="text-sm text-gray-500 mb-8">Última atualização: 2 de dezembro de 2026</p>

      <div className="prose prose-invert prose-sm max-w-none prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
        <h2>1. Introdução</h2>
        <p>
          O <strong>CustoKm</strong> (custokm.com.br) é uma plataforma gratuita de calculadoras para
          motoristas de aplicativo. Esta política descreve como tratamos informações ao utilizar nosso site.
        </p>

        <h2>2. Calculadoras: nenhum dado coletado</h2>
        <p>
          As calculadoras do CustoKm <strong>não coletam nem transmitem dados pessoais</strong>. Todos os
          cálculos são processados no seu navegador. Os valores que você insere nas calculadoras (combustível,
          quilometragem, custos do veículo etc.) não são enviados para nossos servidores.
        </p>

        <h2>2.1. Diário do Motorista (com login)</h2>
        <p>
          O <a href="/diario">Diário do Motorista</a> é opcional e exige login com sua conta Google. Ao usá-lo,
          tratamos os seguintes dados, exclusivamente para prestar o serviço do diário:
        </p>
        <ul>
          <li><strong>Dados da conta Google:</strong> nome, e-mail, foto de perfil e um identificador da conta, fornecidos pelo Google no login. Não temos acesso à sua senha.</li>
          <li><strong>Dados que você anota:</strong> faturamento por aplicativo, km rodados, horas online, gastos extras, anotações e metas.</li>
          <li><strong>Sessão:</strong> um cookie técnico (<code>ck_sid</code>) mantém você conectado por até 90 dias.</li>
          <li><strong>Métricas de uso agregadas:</strong> contagem de visitas ao diário, cadastros e dias registrados, para sabermos se o recurso é útil. Não exibimos nem compartilhamos dados individuais.</li>
        </ul>
        <p>
          Os dados ficam armazenados na infraestrutura da Cloudflare (banco de dados D1). Não vendemos, alugamos
          nem compartilhamos seus dados com terceiros, e eles não são usados para publicidade. Base legal:
          execução do serviço solicitado por você (art. 7º, V, da LGPD).
        </p>
        <p>
          <strong>Seus direitos:</strong> você pode exportar seus registros (planilha CSV) e apagar sua conta e
          todos os dados a qualquer momento, pelo botão “Apagar minha conta e meus dados” no próprio diário. A
          exclusão é imediata: nome, e-mail, foto, identificador da conta Google, registros, metas e sessões são
          apagados. Mantemos apenas um registro estatístico anônimo — data de criação e de exclusão da conta e
          quantidade de dias anotados, sem nenhum dado que identifique você — para contarmos quantas contas
          existiram. Dúvidas: contato@custokm.com.br.
        </p>

        <h2>3. Armazenamento Local (localStorage)</h2>
        <p>
          Para sua conveniência, as configurações das calculadoras (como tipo de combustível e custos do
          veículo) podem ser salvas no <strong>localStorage</strong> do seu navegador. Esses dados:
        </p>
        <ul>
          <li>Ficam armazenados apenas no seu dispositivo</li>
          <li>Não são transmitidos para nenhum servidor (exceto o que você salvar no Diário, descrito acima)</li>
          <li>Podem ser apagados a qualquer momento limpando os dados do navegador</li>
          <li>Não contêm informações que identifiquem você pessoalmente</li>
        </ul>

        <h2>4. Google AdSense</h2>
        <p>
          O CustoKm utiliza o <strong>Google AdSense</strong> para exibir anúncios. O Google pode utilizar
          cookies e tecnologias semelhantes para exibir anúncios com base em visitas anteriores a este ou
          outros sites. Especificamente:
        </p>
        <ul>
          <li>
            O Google utiliza cookies (como o cookie DART) para veicular anúncios com base nas visitas do
            usuário a sites na internet
          </li>
          <li>
            Você pode desativar o uso de cookies pelo Google acessando as{' '}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:underline"
            >
              Configurações de Anúncios do Google
            </a>
          </li>
          <li>
            Para mais informações sobre como o Google usa dados, consulte a{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:underline"
            >
              Política de Privacidade do Google
            </a>
          </li>
        </ul>

        <h2>5. Cookies</h2>
        <p>
          O CustoKm em si <strong>não utiliza cookies próprios</strong>. No entanto, serviços de terceiros
          integrados ao site (como o Google AdSense) podem definir cookies no seu navegador. Esses cookies
          são gerenciados pelas respectivas empresas e estão sujeitos às suas políticas de privacidade.
        </p>

        <h2>6. Links Externos</h2>
        <p>
          O site pode conter links para sites externos. Não nos responsabilizamos pelas práticas de
          privacidade de outros sites. Recomendamos a leitura da política de privacidade de cada site
          que você visitar.
        </p>

        <h2>7. Dados de Menores</h2>
        <p>
          O CustoKm não é direcionado a menores de 18 anos e não coleta intencionalmente dados de
          menores de idade.
        </p>

        <h2>8. Alterações nesta Política</h2>
        <p>
          Esta política pode ser atualizada periodicamente. Alterações significativas serão comunicadas
          por meio de aviso no site. A data da última atualização estará sempre visível no topo desta
          página.
        </p>

        <h2>9. Contato</h2>
        <p>
          Para dúvidas sobre esta política de privacidade, entre em contato pelo e-mail{' '}
          <a href="mailto:contato@custokm.com.br" className="text-green-400 hover:underline">
            contato@custokm.com.br
          </a>
          .
        </p>
      </div>
    </div>
  );
}
