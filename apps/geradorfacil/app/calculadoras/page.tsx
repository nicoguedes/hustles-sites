import { Breadcrumbs } from '../components/Breadcrumbs';

const calculadoras = [
  {
    id: 'juros-compostos',
    title: 'Calculadora de Juros Compostos',
    description: 'Simule rendimentos com fórmula M = C(1+i)^t e aportes mensais.',
    href: '/calculadoras/juros-compostos',
    badge: 'Novo',
  },
  {
    id: 'imc',
    title: 'Calculadora de IMC',
    description: 'Calcule seu IMC e veja a classificação oficial da OMS.',
    href: '/calculadoras/imc',
    badge: 'Novo',
  },
  {
    id: 'pj-vs-clt',
    title: 'Calculadora PJ vs CLT',
    description: 'Compare salário líquido entre PJ e CLT com INSS, FGTS, IRRF e benefícios.',
    href: '/ferramentas/pj-vs-clt',
  },
  {
    id: 'sorteador',
    title: 'Sorteador de Números',
    description: 'Sorteie números aleatórios sem repetição para rifas e bingos.',
    href: '/ferramentas/sorteador',
  },
];

export default function CalculadorasHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[
        { name: 'Início', href: '/' },
        { name: 'Calculadoras', href: '/calculadoras' },
      ]} />

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Calculadoras Online Gratuitas
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
          Calculadoras práticas e gratuitas para o dia a dia: finanças pessoais,
          saúde, planejamento de carreira e sorteios. Tudo no navegador, sem
          cadastro e sem enviar dados a servidores.
        </p>
      </header>

      <section className="prose prose-gray dark:prose-invert max-w-none mb-10">
        <p>
          Reunimos nesta página as calculadoras mais úteis para quem quer tomar
          decisões financeiras e pessoais com mais segurança. A calculadora de juros
          compostos aplica a fórmula M = C(1+i)^t, opcionalmente com aportes mensais,
          para simular investimentos em CDBs, Tesouro Direto, poupança e fundos. Com
          ela você visualiza quanto o seu dinheiro pode render em diferentes prazos
          e taxas — fundamental para planejar metas como reserva de emergência,
          compra de imóvel ou aposentadoria.
        </p>
        <p>
          A calculadora de IMC (Índice de Massa Corporal) usa a fórmula peso/altura²
          recomendada pela Organização Mundial da Saúde para indicar se uma pessoa
          está abaixo do peso, no peso normal, com sobrepeso ou em algum grau de
          obesidade. É um cálculo rápido para acompanhamento, lembrando que o IMC
          não substitui avaliação médica profissional.
        </p>
        <p>
          Já a calculadora PJ vs CLT compara o salário líquido entre os dois regimes
          de contratação considerando INSS, IRRF, FGTS, férias, 13º salário, vale
          refeição e plano de saúde — essencial para quem está negociando uma
          proposta de PJ. Por fim, o sorteador de números é ideal para rifas, bingos
          e sorteios em redes sociais, garantindo aleatoriedade real.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Calculadoras disponíveis
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {calculadoras.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              className="group p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {tool.title}
                </h3>
                {tool.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded">
                    {tool.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {tool.description}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
