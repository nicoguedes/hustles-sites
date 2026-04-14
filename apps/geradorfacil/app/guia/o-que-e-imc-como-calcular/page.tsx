import { GuideArticle } from '../../components/GuideArticle';

export default function GuiaImcPage() {
  return (
    <GuideArticle
      title="O que é IMC e como calcular pela fórmula da OMS"
      slug="o-que-e-imc-como-calcular"
      datePublished="2026-04-13"
      description="Aprenda a calcular o IMC (Índice de Massa Corporal) pela fórmula peso/altura². Veja a tabela oficial da OMS, limitações e quando procurar um médico."
      faqs={[
        {
          question: 'Atletas e pessoas musculosas podem ter IMC errado?',
          answer:
            'Sim. Como o IMC só considera peso e altura, atletas com muita massa muscular podem ter IMC indicando sobrepeso ou obesidade, mesmo com baixo percentual de gordura. Para esse público, exames de bioimpedância são mais precisos.',
        },
        {
          question: 'O IMC vale para crianças e idosos?',
          answer:
            'A tabela oficial da OMS é válida para adultos entre 20 e 60 anos. Crianças usam curvas de percentil específicas por idade e sexo, e idosos têm faixas levemente diferentes (peso normal entre 22 e 27).',
        },
        {
          question: 'Gestantes podem usar a calculadora de IMC?',
          answer:
            'Não diretamente. Durante a gravidez, o ganho de peso é esperado e segue tabelas específicas de acompanhamento pré-natal. Gestantes devem usar referências orientadas pelo obstetra.',
        },
        {
          question: 'IMC alto significa obrigatoriamente que estou doente?',
          answer:
            'Não. O IMC é uma triagem populacional, não um diagnóstico individual. Pessoas com IMC alto devem complementar com exames laboratoriais, medida da circunferência abdominal e avaliação médica para entender riscos reais.',
        },
      ]}
      related={[
        { title: 'Calculadora de IMC Online', href: '/calculadoras/imc' },
        { title: 'Calculadora de Juros Compostos', href: '/calculadoras/juros-compostos' },
      ]}
    >
      <p>
        O IMC (Índice de Massa Corporal) é o indicador mais usado no mundo para
        avaliar se o peso de uma pessoa está dentro de uma faixa considerada
        saudável em relação à sua altura. Foi desenvolvido no século XIX pelo
        belga Adolphe Quetelet e adotado pela <strong>Organização Mundial da
        Saúde (OMS)</strong> como referência global. A vantagem do IMC é a
        simplicidade: você só precisa do peso e da altura para calculá-lo, sem
        equipamentos especiais. Mas essa simplicidade também é sua limitação,
        como veremos adiante.
      </p>

      <h2>A fórmula do IMC</h2>
      <p>
        A fórmula do IMC é <strong>IMC = peso ÷ (altura × altura)</strong>, com
        peso em quilogramas e altura em metros. O resultado é dado em kg/m².
        Por exemplo, para uma pessoa de 70 kg e 1,75 m de altura:
      </p>
      <p>
        IMC = 70 ÷ (1,75 × 1,75) = 70 ÷ 3,0625 = <strong>22,86 kg/m²</strong>
      </p>
      <p>
        Esse valor cai dentro da faixa de "peso normal" segundo a OMS. Para
        calcular o seu, basta dividir o peso pelo quadrado da altura. Se a
        altura estiver em centímetros (170 cm), converta primeiro para metros
        (1,70 m) antes de elevar ao quadrado.
      </p>

      <h2>Tabela de classificação da OMS</h2>
      <p>
        A OMS define seis faixas principais para adultos, baseadas em estudos
        epidemiológicos sobre risco de doenças cardiovasculares, diabetes e
        outras condições crônicas:
      </p>
      <ul>
        <li><strong>Abaixo de 18,5</strong>: Abaixo do peso (magreza)</li>
        <li><strong>18,5 a 24,9</strong>: Peso normal</li>
        <li><strong>25 a 29,9</strong>: Sobrepeso</li>
        <li><strong>30 a 34,9</strong>: Obesidade grau I</li>
        <li><strong>35 a 39,9</strong>: Obesidade grau II</li>
        <li><strong>40 ou mais</strong>: Obesidade grau III (mórbida)</li>
      </ul>
      <p>
        As faixas valem para adultos entre 20 e 60 anos. Crianças e adolescentes
        usam curvas de percentil específicas por idade e sexo; idosos têm
        faixas levemente diferentes, com peso normal entre 22 e 27 kg/m²
        segundo a OPAS.
      </p>

      <h2>Limitações do IMC</h2>
      <p>
        Embora amplamente usado, o IMC tem limitações importantes que precisam
        ser conhecidas:
      </p>
      <ul>
        <li>
          <strong>Não diferencia gordura de músculo</strong>: atletas e pessoas
          com muita massa muscular podem ter IMC alto sem excesso de gordura
          corporal.
        </li>
        <li>
          <strong>Não considera a distribuição de gordura</strong>: a gordura
          visceral (abdominal) tem riscos cardiovasculares maiores que a
          gordura periférica. A medida da cintura é um complemento importante.
        </li>
        <li>
          <strong>Não é apropriado para gestantes</strong>: o ganho de peso
          natural da gravidez distorce o índice.
        </li>
        <li>
          <strong>Pode subestimar risco em idosos</strong>: a perda de massa
          muscular (sarcopenia) pode mascarar excesso de gordura.
        </li>
        <li>
          <strong>Não considera diferenças étnicas</strong>: estudos mostram
          que populações asiáticas, por exemplo, podem desenvolver doenças
          metabólicas em IMCs menores que os de referência ocidentais.
        </li>
      </ul>

      <h2>Quando consultar um médico</h2>
      <p>
        Se o seu IMC indica sobrepeso ou obesidade, ou se está abaixo de 18,5,
        agende uma consulta médica. O profissional avaliará o seu caso de forma
        individual considerando histórico familiar, exames laboratoriais,
        circunferência abdominal, percentual de gordura corporal e estilo de
        vida. O IMC é apenas o ponto de partida — uma triagem rápida e barata
        que orienta a investigação clínica, mas nunca substitui acompanhamento
        profissional. Da mesma forma, mudanças significativas de peso (ganho
        ou perda involuntária) merecem atenção médica, independente do número
        atual.
      </p>
      <p>
        Use nossa <a href="/calculadoras/imc">calculadora de IMC</a> para
        calcular o índice em segundos e ver a classificação automaticamente.
        O cálculo é feito 100% no navegador, sem enviar dados pessoais a
        servidores.
      </p>
    </GuideArticle>
  );
}
