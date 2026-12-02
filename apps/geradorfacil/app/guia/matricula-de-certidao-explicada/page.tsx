import { GuideArticle } from '../../components/GuideArticle';

export default function GuiaMatriculaCertidaoPage() {
  return (
    <GuideArticle
      title="Matrícula da Certidão CNJ: os 32 dígitos explicados"
      slug="matricula-de-certidao-explicada"
      datePublished="2026-04-13"
      dateModified="2026-12-02"
      description="Entenda o que cada um dos 32 dígitos da matrícula CNJ de certidões significa: serventia (CNS), código do acervo, código 55, ano, tipo do livro, livro, folha, termo e dígitos verificadores."
      faqs={[
        {
          question: 'Por que a matrícula tem exatamente 32 dígitos?',
          answer:
            'Porque o Provimento 3/2009 do CNJ definiu uma estrutura padronizada com nove blocos numéricos, totalizando 32 posições. Esse formato permite identificar exclusivamente qualquer registro civil emitido em qualquer cartório do Brasil.',
        },
        {
          question: 'Qual a diferença entre acervo 01 e 02?',
          answer:
            'O código do acervo, nas posições 7 e 8, indica a origem do livro: 01 corresponde ao acervo próprio do cartório e 02 a um acervo incorporado de outra serventia. Ele não indica o tipo de certidão — isso fica a cargo do tipo do livro, na posição 15.',
        },
        {
          question: 'Como saber se a matrícula é de nascimento, casamento ou óbito?',
          answer:
            'Pelo dígito da posição 15, o tipo do livro: 1 (Livro A) é nascimento, 2 (Livro B) é casamento, 3 (Livro B Auxiliar) é casamento religioso com efeito civil, 4 (Livro C) é óbito, 5 (Livro C Auxiliar) é natimorto, 6 (Livro D) são proclamas e 7 (Livro E) são os demais atos. A matrícula não muda entre a primeira e a segunda via.',
        },
        {
          question: 'Como o checksum funciona?',
          answer:
            'Os dois últimos dígitos são verificadores calculados pelo módulo 11: o primeiro sobre os 30 dígitos anteriores e o segundo sobre os 31 (incluindo o primeiro verificador). Eles permitem que sistemas detectem digitação errada antes de consultar o cadastro nacional.',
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
        os cartórios identificavam registros apenas por número de livro, folha e
        termo — o que dificultava buscas, segundas vias e a integração com a
        Central de Informações do Registro Civil (CRC Nacional). O novo formato
        foi estabelecido pelo <strong>Provimento 3/2009 do CNJ</strong> (hoje
        consolidado no Código Nacional de Normas da Corregedoria) e incorpora
        esses dados, junto com o cartório e o ano, em 32 dígitos geralmente
        representados como CCCCCC.AA.55.YYYY.L.NNNNN.FFF.TTTTTTT-DD.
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
          <strong>Serventia (6 dígitos)</strong>: o Código Nacional da Serventia
          (CNS), que identifica o cartório de registro civil emissor. Cada
          cartório do país recebe um código único atribuído pelo CNJ.
        </li>
        <li>
          <strong>Código do acervo (2 dígitos)</strong>: <strong>01</strong>{' '}
          para o acervo próprio do cartório e <strong>02</strong> para acervos
          incorporados de outras serventias.
        </li>
        <li>
          <strong>Código do serviço (2 dígitos)</strong>: sempre{' '}
          <strong>55</strong>, que identifica o Registro Civil das Pessoas
          Naturais.
        </li>
        <li>
          <strong>Ano do registro (4 dígitos)</strong>: ano em que o ato foi
          lavrado.
        </li>
        <li>
          <strong>Tipo do livro (1 dígito)</strong>: indica a natureza do
          registro — 1 para nascimento (Livro A), 2 para casamento (Livro B), 4
          para óbito (Livro C), entre outros.
        </li>
        <li>
          <strong>Livro, folha e termo (15 dígitos)</strong>: número do livro (5
          dígitos), da folha (3) e do termo (7). É a parte que diferencia
          registros dentro do mesmo cartório, ano e tipo de livro.
        </li>
        <li>
          <strong>Dígitos verificadores (2 dígitos)</strong>: calculados pelo
          algoritmo módulo 11 sobre os dígitos anteriores. Detectam digitação
          errada e protegem a integridade do número.
        </li>
      </ul>

      <h2>Tipo do livro: como diferenciar nascimento, casamento e óbito</h2>
      <p>
        O dígito da posição 15 merece atenção especial porque é o que distingue
        certidões de tipos diferentes mesmo quando emitidas pela mesma serventia.
        O tipo <strong>1</strong> (Livro A) identifica certidões de nascimento — o
        primeiro documento de qualquer brasileiro. O <strong>2</strong> (Livro B)
        marca casamentos e contém referência aos cônjuges, regime de bens e
        mudanças de nome; o <strong>3</strong> é o Livro B Auxiliar, de
        casamentos religiosos com efeito civil. O <strong>4</strong> (Livro C)
        identifica óbitos, indispensáveis para inventário, pensão e encerramento
        de obrigações, e o <strong>5</strong> (Livro C Auxiliar) registra
        natimortos. Os tipos <strong>6</strong> (Livro D, proclamas) e{' '}
        <strong>7</strong> (Livro E, demais atos) completam a tabela. Um erro
        comum é confundir o código do acervo (01 ou 02, logo após o CNS) com o
        tipo de certidão: o acervo indica apenas se o livro é próprio do
        cartório ou foi incorporado de outra serventia.
      </p>

      <h2>Como funciona o checksum (módulo 11)</h2>
      <p>
        Os dois últimos dígitos protegem a matrícula contra erros de digitação. O
        cálculo usa o módulo 11 com pesos cíclicos: o primeiro dígito da
        matrícula é multiplicado por 2, o segundo por 3, e assim por diante até
        10; depois do 10, o peso volta a 0 e recomeça a subir. Os produtos dos 30
        primeiros dígitos são somados, e o resto da divisão por 11 é o primeiro
        verificador — quando o resto é 10, o dígito passa a ser 1. O segundo
        verificador repete o processo sobre 31 dígitos (incluindo o primeiro
        verificador), com pesos que começam em 1.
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
