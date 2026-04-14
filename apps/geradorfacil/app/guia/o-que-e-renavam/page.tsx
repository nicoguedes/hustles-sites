import { GuideArticle } from '../../components/GuideArticle';

export default function GuiaRenavamPage() {
  return (
    <GuideArticle
      title="O que é RENAVAM? Formato, usos e diferença para o chassi"
      slug="o-que-e-renavam"
      datePublished="2026-04-13"
      description="Entenda o RENAVAM: o número de 11 dígitos do Registro Nacional de Veículos Automotores, quando ele é usado e como difere do chassi do veículo."
      faqs={[
        {
          question: 'Onde encontro o RENAVAM do meu carro?',
          answer:
            'O RENAVAM aparece no CRLV (Certificado de Registro e Licenciamento de Veículo), no canto superior direito. Ele também consta no CRV (documento de transferência) e em consultas online no site do Detran do seu estado.',
        },
        {
          question: 'O RENAVAM muda quando o carro é vendido?',
          answer:
            'Não. O RENAVAM é vinculado ao veículo desde o primeiro emplacamento e permanece o mesmo durante toda a vida do automóvel, independente de quem é o proprietário.',
        },
        {
          question: 'O RENAVAM é a mesma coisa que o chassi?',
          answer:
            'Não. O chassi é uma sequência alfanumérica de 17 caracteres (padrão VIN internacional) gravada na estrutura física do veículo pelo fabricante. O RENAVAM é um número de 11 dígitos atribuído pelo Denatran no momento do registro nacional.',
        },
        {
          question: 'Para que serve o último dígito do RENAVAM?',
          answer:
            'O último dígito é um verificador calculado pelo algoritmo módulo 11. Ele permite que sistemas detectem digitação errada antes de consultar o cadastro nacional.',
        },
      ]}
      related={[
        { title: 'Gerador de RENAVAM Online', href: '/geradores/renavam' },
        { title: 'Como funciona o módulo 11 (CPF)', href: '/guia/como-gerar-cpf-valido' },
      ]}
    >
      <p>
        O RENAVAM (<strong>Registro Nacional de Veículos Automotores</strong>) é
        o número de identificação único de cada veículo emplacado no Brasil. Ele
        é atribuído pelo Denatran no momento do primeiro registro do automóvel
        e permanece vinculado a ele por toda sua vida útil — mesmo após
        transferências de propriedade, mudança de estado ou troca de placa. O
        RENAVAM é, na prática, o "CPF do carro" e funciona como chave para
        consultas de pendências, IPVA, multas, licenciamento e histórico do
        veículo.
      </p>

      <h2>Formato: 11 dígitos com verificador</h2>
      <p>
        Originalmente, o RENAVAM tinha 9 dígitos. Em 2011, o Denatran ampliou
        para o formato atual de <strong>11 dígitos numéricos</strong>, com o
        último servindo como dígito verificador calculado pelo algoritmo módulo
        11. Os 10 primeiros dígitos formam o número de registro propriamente
        dito; o 11º permite que sistemas detectem digitação errada antes de
        consultar o cadastro do Denatran. Para veículos cujo RENAVAM original
        tinha 9 dígitos, o novo formato simplesmente adiciona zeros à esquerda.
      </p>

      <h2>Quando o RENAVAM é usado</h2>
      <p>
        O RENAVAM é solicitado em praticamente todas as operações relacionadas
        ao veículo. Os usos mais comuns incluem:
      </p>
      <ul>
        <li>
          <strong>Pagamento de IPVA</strong>: o boleto e o sistema bancário usam
          o RENAVAM como identificador principal.
        </li>
        <li>
          <strong>Licenciamento anual</strong>: o CRLV (Certificado de Registro
          e Licenciamento de Veículo) é emitido a partir do RENAVAM.
        </li>
        <li>
          <strong>Transferência de propriedade</strong>: ao vender ou comprar um
          carro, o RENAVAM é usado para emitir o ATPV-e (Autorização para
          Transferência de Propriedade Eletrônica).
        </li>
        <li>
          <strong>Consulta de multas e pendências</strong>: portais como
          Sem Parar, Detran e CET aceitam o RENAVAM como busca primária.
        </li>
        <li>
          <strong>Vistoria e laudo cautelar</strong>: empresas de vistoria
          confirmam a integridade do veículo a partir do número.
        </li>
      </ul>

      <h2>RENAVAM versus chassi: não confundir</h2>
      <p>
        Muita gente confunde RENAVAM com chassi, mas eles são identificadores
        completamente diferentes. O <strong>chassi</strong> (também chamado de
        VIN — <em>Vehicle Identification Number</em>) é uma sequência
        alfanumérica de 17 caracteres definida pelo fabricante e gravada
        fisicamente em diversas partes do veículo. Ele segue um padrão
        internacional (ISO 3779) e contém informações como país de origem,
        montadora, modelo, ano e número de série.
      </p>
      <p>
        O <strong>RENAVAM</strong>, por outro lado, é puramente numérico (11
        dígitos), nacional e atribuído pelo Denatran apenas no momento do
        registro brasileiro do veículo. Um carro importado, por exemplo, sai
        de fábrica com chassi mas só recebe RENAVAM ao ser oficialmente
        registrado no Brasil. Em resumo: o chassi identifica o veículo
        fisicamente e mundialmente; o RENAVAM identifica o veículo
        administrativamente no sistema brasileiro.
      </p>

      <h2>Onde encontrar o RENAVAM</h2>
      <p>
        O RENAVAM aparece em três lugares principais: no CRLV (Certificado de
        Registro e Licenciamento de Veículo, atualmente em formato digital pelo
        app Carteira Digital de Trânsito), no CRV (Certificado de Registro de
        Veículo, usado em transferências) e na consulta online no site do
        Detran do seu estado. Se você só tem a placa, é possível consultar o
        RENAVAM autenticando-se no portal do Denatran ou do Detran estadual.
      </p>
      <p>
        Se você desenvolve sistemas que lidam com veículos — gestão de frota,
        seguradoras, oficinas, marketplaces de usados — pode usar nosso{' '}
        <a href="/geradores/renavam">gerador de RENAVAM</a> para popular bases
        de teste com números matematicamente válidos. Lembre-se de que esses
        números não correspondem a veículos reais e devem ser usados apenas em
        ambientes de desenvolvimento e homologação.
      </p>
    </GuideArticle>
  );
}
