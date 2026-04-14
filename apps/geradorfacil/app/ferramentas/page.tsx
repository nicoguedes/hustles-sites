import { Breadcrumbs } from '../components/Breadcrumbs';
import { categories } from '../tools-config';

const texto = categories.find((c) => c.id === 'texto')!;

export default function FerramentasHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[
        { name: 'Início', href: '/' },
        { name: 'Ferramentas', href: '/ferramentas' },
      ]} />

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Ferramentas de Texto Online
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
          Manipule textos rapidamente com contadores, conversores, ordenadores e
          transformadores. Tudo gratuito, sem cadastro e processado no seu navegador.
        </p>
      </header>

      <section className="prose prose-gray dark:prose-invert max-w-none mb-10">
        <p>
          As ferramentas de texto desta categoria foram pensadas para escritores,
          estudantes, redatores SEO, programadores e qualquer pessoa que trabalhe
          com palavras o dia inteiro. O contador de caracteres mostra em tempo real
          quantos caracteres, palavras, frases e parágrafos seu texto possui — útil
          para se manter dentro de limites de redes sociais como Twitter (280
          caracteres), descrição de Instagram (2.200) ou meta descriptions de SEO
          (entre 150 e 160).
        </p>
        <p>
          O conversor de maiúsculas e minúsculas transforma textos entre MAIÚSCULAS,
          minúsculas, Título e formatos alternados em um clique, eliminando o
          trabalho manual de retipar. O removedor de acentos usa normalização Unicode
          NFD para remover acentuação preservando o significado original — perfeito
          para gerar slugs de URL, exportar CSVs ou normalizar dados antes de
          importação. Já a ferramenta de ordem alfabética organiza listas crescente
          ou decrescentemente e remove duplicatas.
        </p>
        <p>
          Você ainda encontra o inversor de texto (que pode reverter caracteres ou
          palavras), o conversor de número por extenso em português (ideal para
          cheques, contratos e documentos jurídicos) e várias outras utilidades.
          Todas processam tudo localmente, então mesmo textos confidenciais ficam
          em segurança no seu navegador.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Ferramentas disponíveis
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {texto.tools.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              className="group p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-lg transition-all"
            >
              <h3 className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                {tool.title}
              </h3>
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
