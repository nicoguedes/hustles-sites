export default function TermosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Termos de Uso
      </h1>
      <p className="text-sm text-gray-400 dark:text-gray-500 mb-8">
        Última atualização: 15 de março de 2026
      </p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            1. Aceitação dos Termos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Ao acessar e utilizar o site CalculePro (<a href="https://calculepro.com.br" className="text-indigo-600 dark:text-indigo-400 hover:underline">calculepro.com.br</a>),
            você concorda com estes termos de uso. Se não concordar com qualquer parte destes
            termos, por favor, não utilize o site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            2. Descrição do Serviço
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro é um serviço online gratuito que oferece calculadoras para cálculos
            trabalhistas, financeiros e do dia a dia. As ferramentas incluem calculadoras de
            salário líquido, rescisão trabalhista, férias, horas extras, porcentagem, IMC e
            ferramentas para motoristas de aplicativo. O serviço é sustentado por publicidade
            (Google AdSense) e não cobra dos usuários pelo uso das calculadoras.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            3. Natureza Informativa e Estimativas
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>As calculadoras do CalculePro têm caráter exclusivamente informativo e educacional.</strong>{' '}
            Os resultados fornecidos são estimativas baseadas nas tabelas oficiais de INSS, IRRF e
            na legislação trabalhista vigente (CLT — Consolidação das Leis do Trabalho), mas podem
            não refletir com exatidão os valores devidos no seu caso específico. Fatores como
            convenções coletivas, acordos sindicais, benefícios, adicionais e situações particulares
            podem impactar significativamente os valores reais.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Os resultados das calculadoras não constituem aconselhamento financeiro,
            contábil, jurídico ou trabalhista.</strong> Para decisões importantes envolvendo
            rescisão, direitos trabalhistas, planejamento financeiro ou questões tributárias,
            recomendamos fortemente que você consulte um profissional qualificado, como:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Um contador registrado (CRC) para cálculos de impostos e folha de pagamento</li>
            <li>Um advogado trabalhista para questões de rescisão e direitos trabalhistas</li>
            <li>O departamento de Recursos Humanos da sua empresa para informações específicas</li>
            <li>O sindicato da sua categoria para consultar a convenção coletiva aplicável</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            4. Limitação de Responsabilidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro não se responsabiliza por:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Diferenças entre os valores calculados e os valores reais devidos</li>
            <li>Decisões tomadas com base nos resultados das calculadoras</li>
            <li>Prejuízos financeiros decorrentes do uso das ferramentas</li>
            <li>Eventuais atrasos na atualização das tabelas de INSS, IRRF ou outras referências</li>
            <li>Indisponibilidade temporária do serviço</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Embora nos esforcemos para manter as tabelas e os cálculos atualizados, não garantimos
            que as informações estejam sempre corretas, completas ou atuais.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            5. Publicidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro exibe anúncios fornecidos pelo Google AdSense para manter o serviço
            gratuito. Ao utilizar o site, você reconhece e concorda com a exibição de publicidade.
            Os anúncios são de responsabilidade dos respectivos anunciantes e do Google. O
            CalculePro não endossa produtos ou serviços anunciados por terceiros.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            6. Uso Aceitável
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Ao utilizar o CalculePro, você concorda em:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Utilizar o site apenas para fins pessoais e legítimos</li>
            <li>Não tentar interferir no funcionamento do site ou dos anúncios</li>
            <li>Não utilizar bots, scrapers ou ferramentas automatizadas para acessar o site</li>
            <li>Não reproduzir, copiar ou distribuir o conteúdo do site sem autorização</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            7. Propriedade Intelectual
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Todo o conteúdo do site, incluindo textos, design, logotipos, código-fonte e
            calculadoras, é propriedade do CalculePro e protegido pela legislação brasileira
            de direitos autorais. É permitido o uso pessoal das calculadoras, mas a reprodução
            ou redistribuição do conteúdo sem autorização expressa é proibida.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            8. Disponibilidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro é disponibilizado &quot;como está&quot; (as is), sem garantias de
            disponibilidade contínua ou ininterrupta. Reservamo-nos o direito de modificar,
            suspender ou descontinuar qualquer funcionalidade do site a qualquer momento, sem
            aviso prévio.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            9. Alterações nos Termos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Podemos atualizar estes termos periodicamente. A data da última atualização será
            sempre indicada no topo desta página. O uso continuado do site após alterações
            constitui aceitação dos novos termos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            10. Legislação Aplicável
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Estes termos são regidos pelas leis da República Federativa do Brasil. Qualquer
            disputa será submetida ao foro da comarca do domicílio do usuário, conforme previsto
            no Código de Defesa do Consumidor (Lei nº 8.078/1990).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            11. Contato
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Para dúvidas sobre estes termos de uso, entre em contato pelo e-mail{' '}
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
