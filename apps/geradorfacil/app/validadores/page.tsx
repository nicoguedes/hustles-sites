import { Breadcrumbs } from '../components/Breadcrumbs';
import { categories } from '../tools-config';

const validadores = categories.find((c) => c.id === 'validadores')!;

export default function ValidadoresHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[
        { name: 'Início', href: '/' },
        { name: 'Validadores', href: '/validadores' },
      ]} />

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Validadores de Documentos Online
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
          Verifique se um número de documento é matematicamente válido em segundos.
          Todas as ferramentas usam o algoritmo oficial e processam os dados localmente
          no seu navegador — nada é enviado para servidores externos.
        </p>
      </header>

      <section className="prose prose-gray dark:prose-invert max-w-none mb-10">
        <p>
          Validar documentos é uma etapa fundamental em qualquer sistema que receba
          informações cadastrais. CPF e CNPJ, por exemplo, possuem dois dígitos
          verificadores calculados pelo algoritmo módulo 11 da Receita Federal — um
          mecanismo matemático que detecta erros de digitação antes mesmo que a
          informação chegue ao backend. Os validadores desta página implementam
          exatamente esses cálculos no seu navegador, retornando o resultado em tempo
          real conforme você digita.
        </p>
        <p>
          Use o validador de CPF para confirmar se um número de Cadastro de Pessoas
          Físicas tem dígitos verificadores corretos. Use o validador de CNPJ para
          checar Cadastros Nacionais da Pessoa Jurídica. Lembre-se de que a validação
          matemática garante apenas que o número segue o padrão da Receita Federal —
          ela não confirma se o documento existe ou está ativo no cadastro nacional.
          Para essa verificação adicional é necessário consultar o site oficial da
          Receita Federal ou serviços autorizados.
        </p>
        <p>
          Profissionais de QA, desenvolvedores e analistas usam essas ferramentas para
          verificar formulários, validar exportações de planilhas, conferir CSVs com
          dados de clientes e depurar integrações. Como tudo roda no navegador, você
          pode validar documentos sensíveis sem se preocupar com privacidade.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Validadores disponíveis
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {validadores.tools.map((tool) => (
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
