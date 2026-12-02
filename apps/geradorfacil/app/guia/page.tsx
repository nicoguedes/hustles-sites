import { Breadcrumbs } from '../components/Breadcrumbs';

const guides = [
  {
    href: '/guia/como-gerar-cpf-valido',
    title: 'Como gerar um CPF válido (algoritmo módulo 11)',
    description: 'Entenda passo a passo como o CPF é calculado, com exemplo numérico e os usos legais (e ilegais) do gerador.',
  },
  {
    href: '/guia/matricula-de-certidao-explicada',
    title: 'Matrícula de Certidão CNJ: 32 dígitos explicados',
    description: 'Saiba o que cada segmento dos 32 dígitos significa, do código da serventia ao tipo do livro (1 = nascimento, 2 = casamento, 4 = óbito).',
  },
  {
    href: '/guia/o-que-e-renavam',
    title: 'O que é RENAVAM e quando ele é usado',
    description: 'Tudo sobre o Registro Nacional de Veículos Automotores: formato, IPVA, transferência e diferença para o Chassi.',
  },
  {
    href: '/guia/como-calcular-juros-compostos',
    title: 'Como calcular juros compostos (M = C(1+i)^t)',
    description: 'Aprenda a fórmula dos juros compostos, com exemplo numérico e diferença para juros simples.',
  },
  {
    href: '/guia/o-que-e-imc-como-calcular',
    title: 'O que é IMC e como calcular pelo padrão da OMS',
    description: 'Entenda o Índice de Massa Corporal, a fórmula peso/altura² e a tabela de classificação da OMS.',
  },
];

export default function GuiaHubPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[
        { name: 'Início', href: '/' },
        { name: 'Guia', href: '/guia' },
      ]} />

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Guias e Tutoriais
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
          Conteúdo educacional gratuito sobre documentos brasileiros, algoritmos
          de validação e cálculos do dia a dia. Tudo escrito em português, com
          exemplos práticos.
        </p>
      </header>

      <section className="prose prose-gray dark:prose-invert max-w-none mb-10">
        <p>
          A seção de guias do GeradorFacil reúne artigos didáticos para quem quer
          entender, e não apenas usar, as ferramentas disponíveis no site. Aqui você
          aprende como funciona o algoritmo módulo 11 do CPF, o que cada um dos 32
          dígitos da matrícula de certidão CNJ representa, como o RENAVAM identifica
          veículos no Brasil, como aplicar a fórmula dos juros compostos com aportes
          mensais e como interpretar o IMC pelos critérios da Organização Mundial da
          Saúde. Cada guia tem entre 600 e 800 palavras, exemplos numéricos e links
          diretos para a ferramenta correspondente.
        </p>
      </section>

      <section className="space-y-4">
        {guides.map((g) => (
          <a
            key={g.href}
            href={g.href}
            className="block p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-lg transition-all"
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400">
              {g.title}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {g.description}
            </p>
          </a>
        ))}
      </section>
    </div>
  );
}
