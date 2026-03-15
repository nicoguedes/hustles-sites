export default function SobrePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Sobre o CalculePro
      </h1>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Nossa Missão
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro nasceu com o objetivo de democratizar o acesso à informação financeira e
            trabalhista para todos os brasileiros. Sabemos que entender os descontos no contracheque,
            calcular uma rescisão trabalhista ou planejar as férias pode ser confuso e estressante.
            Por isso, criamos ferramentas simples, precisas e 100% gratuitas para ajudar você a
            tomar decisões mais informadas sobre sua vida financeira.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O Que Oferecemos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossas calculadoras são desenvolvidas com base na legislação trabalhista brasileira (CLT)
            e nas tabelas oficiais de INSS e IRRF. Atualizamos as tabelas sempre que o governo
            publica novos valores, garantindo que você tenha resultados confiáveis.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Atualmente, oferecemos as seguintes calculadoras:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li>
              <strong>Salário Líquido:</strong> Descubra quanto vai cair na sua conta após os descontos
              de INSS e IRRF, com suporte a dependentes e outros descontos.
            </li>
            <li>
              <strong>Rescisão Trabalhista:</strong> Simule todos os valores de uma rescisão CLT,
              incluindo saldo de salário, 13º proporcional, férias, aviso prévio e multa do FGTS.
              Suporte para demissão sem justa causa, pedido de demissão, acordo e justa causa.
            </li>
            <li>
              <strong>Férias:</strong> Calcule o valor líquido das suas férias com o terço
              constitucional, descontos e opção de abono pecuniário (venda de 10 dias).
            </li>
            <li>
              <strong>Horas Extras:</strong> Calcule o valor de horas extras a 50% e 100%, adicional
              noturno e reflexos no DSR (Descanso Semanal Remunerado).
            </li>
            <li>
              <strong>Porcentagem:</strong> Calcule porcentagem de forma rápida: quanto é X% de Y,
              aumento, desconto e diferença percentual entre valores.
            </li>
            <li>
              <strong>IMC:</strong> Calcule seu Índice de Massa Corporal e descubra sua classificação
              segundo a Organização Mundial da Saúde (OMS).
            </li>
            <li>
              <strong>Motorista de App:</strong> Calculadoras especializadas para motoristas de
              Uber, 99 e iFood, incluindo custo por km rodado e análise de rentabilidade por corrida.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Privacidade e Segurança
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Todos os cálculos são realizados diretamente no seu navegador. Nenhum dado pessoal,
            salarial ou financeiro é enviado para nossos servidores. Seus dados permanecem
            exclusivamente no seu dispositivo. Não exigimos cadastro, login ou qualquer informação
            pessoal para utilizar nossas ferramentas.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como nos Mantemos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CalculePro é um serviço gratuito mantido por publicidade. Utilizamos o Google AdSense
            para exibir anúncios relevantes que permitem cobrir os custos de hospedagem e
            desenvolvimento. Dessa forma, conseguimos manter todas as calculadoras disponíveis
            sem cobrar nada dos nossos usuários.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Aviso Importante
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            As calculadoras do CalculePro têm caráter informativo e educacional. Os resultados são
            estimativas baseadas nas tabelas e regras vigentes, mas podem não contemplar todas as
            particularidades do seu caso. Convenções coletivas, acordos sindicais e situações
            específicas podem alterar os valores reais. Para decisões financeiras ou trabalhistas
            importantes, recomendamos sempre consultar um contador ou advogado trabalhista.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Contato
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Dúvidas, sugestões ou correções? Entre em contato conosco pelo e-mail{' '}
            <a
              href="mailto:contato@calculepro.com.br"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              contato@calculepro.com.br
            </a>
            . Valorizamos o feedback dos nossos usuários e estamos sempre buscando melhorar
            nossas ferramentas.
          </p>
        </section>
      </div>
    </div>
  );
}
