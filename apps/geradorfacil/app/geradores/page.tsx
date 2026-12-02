import { Breadcrumbs } from '../components/Breadcrumbs';
import { categories } from '../tools-config';

const documentos = categories.find((c) => c.id === 'documentos')!;
const diversos = categories.find((c) => c.id === 'geradores')!;

const certidaoSubtools = [
  {
    id: 'certidao-nascimento',
    title: 'Certidão de Nascimento',
    description: 'Livro A (tipo 1) — gera matrícula CNJ de nascimento.',
    href: '/geradores/certidao-nascimento',
  },
  {
    id: 'certidao-casamento',
    title: 'Certidão de Casamento',
    description: 'Livro B (tipo 2) — gera matrícula CNJ de casamento.',
    href: '/geradores/certidao-casamento',
  },
  {
    id: 'certidao-obito',
    title: 'Certidão de Óbito',
    description: 'Livro C (tipo 4) — gera matrícula CNJ de óbito.',
    href: '/geradores/certidao-obito',
  },
];

export default function GeradoresHubPage() {
  const allDocs = [
    ...documentos.tools,
    ...certidaoSubtools.map((s) => ({
      id: s.id,
      title: s.title,
      shortTitle: s.title,
      description: s.description,
      href: s.href,
    })),
    ...diversos.tools,
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[
        { name: 'Início', href: '/' },
        { name: 'Geradores', href: '/geradores' },
      ]} />

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Geradores Online Gratuitos
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
          Acesse todos os geradores de documentos brasileiros e ferramentas de geração
          em um só lugar. Tudo gratuito, sem cadastro e com processamento 100% local
          no seu navegador.
        </p>
      </header>

      <section className="prose prose-gray dark:prose-invert max-w-none mb-10">
        <p>
          Os geradores reunidos nesta página foram criados para apoiar desenvolvedores,
          analistas de qualidade (QA) e profissionais que precisam de dados fictícios
          válidos para testar formulários, integrações e bancos de dados. Cada um deles
          implementa o algoritmo oficial do documento correspondente — como o módulo 11
          da Receita Federal para CPF e CNPJ, o algoritmo de Luhn para cartões de
          crédito ou o padrão CNJ de 32 dígitos para matrículas de certidão. Isso
          significa que os números resultantes passam pelas mesmas validações
          matemáticas usadas em sistemas reais, mas não correspondem a pessoas, empresas
          ou registros existentes.
        </p>
        <p>
          Use o gerador de CPF e CNPJ quando precisar popular bases de teste; o gerador
          de RG, CNH ou Título de Eleitor para validar formulários públicos; o de
          RENAVAM e cartão de crédito ao testar integrações automotivas e de pagamento;
          e os geradores de certidão (nascimento, casamento e óbito) para sistemas de
          registro civil. Todos os documentos seguem o formato oficial e podem ser
          copiados com ou sem máscara, individualmente ou em lotes. Além desses, oferecemos
          geradores de senhas fortes, QR Codes, UUIDs, nomes brasileiros, números
          aleatórios e textos Lorem Ipsum para complementar projetos de software.
        </p>
        <p>
          Importante: todos os dados gerados destinam-se exclusivamente a testes,
          aprendizado e desenvolvimento. O uso de documentos fictícios para fraudar,
          enganar terceiros ou se passar por outra pessoa é crime previsto no Código
          Penal Brasileiro (Artigos 297 a 299).
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Todos os geradores
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allDocs.map((tool) => (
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
