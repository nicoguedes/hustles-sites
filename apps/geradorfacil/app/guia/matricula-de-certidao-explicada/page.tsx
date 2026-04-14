import { GuideArticle } from '../../components/GuideArticle';

export default function GuiaMatriculaCertidaoPage() {
  return (
    <GuideArticle
      title="Matrícula da Certidão CNJ: os 32 dígitos explicados"
      slug="matricula-de-certidao-explicada"
      datePublished="2026-04-13"
      description="Entenda o que cada um dos 32 dígitos da matrícula CNJ de certidões significa: serventia, código de acervo (01, 02, 03), ano, via, sequencial e checksum."
      faqs={[
        {
          question: 'Por que a matrícula tem exatamente 32 dígitos?',
          answer:
            'Porque o Provimento 3/2009 do CNJ definiu uma estrutura padronizada com sete blocos numéricos, totalizando 32 posições. Esse formato permite identificar exclusivamente qualquer registro civil emitido em qualquer cartório do Brasil.',
        },
        {
          question: 'Qual a diferença entre acervo 01, 02 e 03?',
          answer:
            'O código de acervo identifica o tipo de registro: 01 corresponde a nascimentos, 02 a casamentos e 03 a óbitos. Esses códigos aparecem nas posições 7 e 8 da matrícula.',
        },
        {
          question: 'O que é o tipo de via dentro da matrícula?',
          answer:
            'O dígito de via, na posição 15, indica se o documento é a primeira via, segunda via, ou outra emissão posterior. Cada solicitação de nova via incrementa esse contador.',
        },
        {
          question: 'Como o checksum funciona?',
          answer:
            'Os dois últimos dígitos são verificadores calculados pelo módulo 11 sobre os 30 anteriores. Eles permitem que sistemas detectem digitação errada antes de consultar o cadastro nacional.',
        },
      ]}
      related={[
        { title: 'Gerador de Certidão (todos os tipos)', href: '/geradores/certidao' },
        { title: 'Gerador de Certidão de Nascimento', href: '/geradores/certidao-nascimento' },
        { title: 'Gerador de Certidão de Casamento', href: '/geradores/certidao-casamento' },
        { title: 'Gerador de Certidão de Óbito', href: '/geradores/certidao-obito' },
      ]}
    >
      <p>
        A partir de 2010, todas as certidões de registro civil emitidas no Brasil
        passaram a ter uma matrícula única padronizada de 32 dígitos. Antes disso,
        os cartórios identificavam registros por número de livro, folha e termo —
        o que dificultava buscas, segundas vias e a integração com a Central de
        Informações do Registro Civil (CRC Nacional). O novo formato foi
        estabelecido pelo <strong>Provimento 3/2009 do CNJ</strong> e organiza os
        32 dígitos em sete blocos visualmente separáveis, geralmente
        representados como SSSSSS.TT.AA.AAAA.V.NNNNN.NNN.NNNNNNN-DD.
      </p>

      <h2>O que cada bloco da matrícula significa</h2>
      <p>
        Conhecer o significado de cada bloco é essencial para qualquer sistema
        que importe ou exporte certidões, ou para quem precisa decifrar uma
        matrícula impressa em um documento. A seguir, o que cada segmento
        representa:
      </p>
      <ul>
        <li>
          <strong>Serventia (6 dígitos)</strong>: identifica o cartório de
          registro civil emissor. Cada cartório do país recebe um código único
          atribuído pelo CNJ.
        </li>
        <li>
          <strong>Código de acervo (2 dígitos)</strong>: indica o tipo de
          registro. <strong>01</strong> para nascimento, <strong>02</strong>{' '}
          para casamento e <strong>03</strong> para óbito.
        </li>
        <li>
          <strong>Tipo de livro (2 dígitos)</strong>: identifica o livro físico
          ou eletrônico onde o registro está armazenado.
        </li>
        <li>
          <strong>Ano do registro (4 dígitos)</strong>: ano em que o ato foi
          lavrado.
        </li>
        <li>
          <strong>Tipo de via (1 dígito)</strong>: 1 indica primeira via, 2
          segunda via, e assim por diante.
        </li>
        <li>
          <strong>Número sequencial (15 dígitos)</strong>: composto por três
          subgrupos (folha, termo e ordem). É a parte que diferencia registros
          dentro do mesmo cartório, ano e tipo.
        </li>
        <li>
          <strong>Dígitos verificadores (2 dígitos)</strong>: calculados pelo
          algoritmo módulo 11 sobre os 30 dígitos anteriores. Detectam
          digitação errada e protegem a integridade do número.
        </li>
      </ul>

      <h2>Códigos de acervo: 01, 02 e 03</h2>
      <p>
        O código de acervo merece atenção especial porque é o que distingue
        certidões de tipos diferentes mesmo quando emitidas pela mesma serventia.
        O código <strong>01</strong> identifica certidões de nascimento — o
        primeiro documento de qualquer brasileiro. O <strong>02</strong> marca
        casamentos e contém referência aos cônjuges, regime de bens e mudanças de
        nome. O <strong>03</strong> identifica óbitos, indispensáveis para
        inventário, pensão e encerramento de obrigações.
      </p>

      <h2>Como funciona o checksum (módulo 11)</h2>
      <p>
        Os dois últimos dígitos protegem a matrícula contra erros de digitação. O
        cálculo segue o algoritmo módulo 11 da Receita Federal: cada um dos 30
        primeiros dígitos é multiplicado por um peso cíclico (de 2 a 11), os
        produtos são somados, e o resto da divisão por 11 determina o dígito
        verificador. Quando o resto é 0 ou 1, o dígito também é 0 (regra de
        normalização). O segundo verificador repete o processo incluindo o
        primeiro já calculado.
      </p>

      <h2>Por que a matrícula CNJ importa</h2>
      <p>
        A unificação trouxe três benefícios principais. Primeiro, qualquer
        cartório do país pode emitir segunda via de qualquer certidão a partir do
        número da matrícula, sem precisar contatar o cartório de origem.
        Segundo, sistemas governamentais (saúde, educação, INSS, Receita) podem
        consultar um único cadastro nacional. Terceiro, a presença de checksum
        reduz erros operacionais quando dados são digitados manualmente em
        formulários ou planilhas.
      </p>
      <p>
        Se você desenvolve sistemas que armazenam certidões, gere matrículas de
        teste com nosso <a href="/geradores/certidao">gerador de certidão</a>{' '}
        para popular ambientes de homologação. Os números são matematicamente
        válidos, seguem o Provimento 3/2009 e nunca correspondem a registros
        reais.
      </p>
    </GuideArticle>
  );
}
