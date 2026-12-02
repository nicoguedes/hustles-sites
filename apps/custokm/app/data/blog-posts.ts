export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  date: string;
  /** Data da última revisão real do conteúdo (AAAA-MM-DD). */
  updated?: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'quanto-ganha-motorista-uber-2026',
    title: 'Quanto ganha um motorista de Uber em 2026?',
    description:
      'Descubra quanto ganha um motorista de Uber em 2026. Veja valores reais de faturamento bruto, custos e lucro líquido por mês.',
    keywords: [
      'quanto ganha motorista uber',
      'salário uber',
      'ganho uber por mês',
      'quanto ganha uber 2026',
      'renda motorista app',
    ],
    date: '2026-03-10',
    content: `
<p>Uma das perguntas mais feitas no Google por quem pensa em virar motorista de aplicativo é: <strong>quanto ganha um motorista de Uber em 2026?</strong> A resposta depende de vários fatores — cidade, horários, tipo de veículo e, principalmente, como você controla seus custos.</p>

<p>Neste artigo, vamos mostrar números realistas baseados no dia a dia de motoristas em capitais brasileiras.</p>

<h2>Faturamento bruto médio</h2>

<p>Um motorista que roda entre 8 e 10 horas por dia, 6 dias por semana, costuma faturar entre <strong>R$ 6.000 e R$ 10.000 por mês</strong> em cidades como São Paulo, Rio de Janeiro e Belo Horizonte. Esse é o valor bruto — o que aparece no app antes de descontar qualquer custo.</p>

<p>Em cidades menores, o faturamento bruto gira em torno de R$ 4.000 a R$ 7.000 por mês, já que a demanda é menor e as corridas tendem a ser mais curtas.</p>

<h2>Custos fixos e variáveis</h2>

<p>O erro mais comum de motoristas iniciantes é olhar só o faturamento bruto. Na prática, <strong>entre 40% e 60% do que você fatura vai embora em custos</strong>. Veja os principais:</p>

<ul>
  <li><strong>Combustível:</strong> O maior custo variável. Se você roda 200 km por dia com um carro que faz 10 km/l e a gasolina custa R$ 6,00, são R$ 120 por dia só de combustível — cerca de R$ 3.120/mês.</li>
  <li><strong>Comissão do app:</strong> Uber e 99 ficam com 20% a 25% do valor de cada corrida.</li>
  <li><strong>Manutenção:</strong> Óleo, pneus, freios, suspensão. Em média, R$ 500 a R$ 800/mês para quem roda bastante.</li>
  <li><strong>Seguro e IPVA:</strong> Diluídos por mês, somam de R$ 300 a R$ 600.</li>
  <li><strong>Depreciação:</strong> Seu carro perde valor a cada km rodado. Para um carro de R$ 70.000, a depreciação pode chegar a R$ 800/mês.</li>
</ul>

<h2>Lucro líquido real</h2>

<p>Depois de descontar todos os custos, a maioria dos motoristas em capitais fica com um <strong>lucro líquido entre R$ 3.000 e R$ 5.000 por mês</strong>. Motoristas mais experientes, que escolhem horários estratégicos e recusam corridas ruins, podem chegar a R$ 6.000 líquidos.</p>

<p>Mas atenção: esse valor não considera férias, 13º, FGTS ou contribuição previdenciária. Se você quer ter esses benefícios, precisa ser MEI e pagar o INSS por conta própria.</p>

<h2>Fatores que aumentam seu ganho</h2>

<ul>
  <li><strong>Horários de pico:</strong> Dirigir das 6h às 9h e das 17h às 21h durante a semana, e nas madrugadas de sexta e sábado.</li>
  <li><strong>Preço dinâmico:</strong> Ficar atento às áreas com multiplicador de tarifa.</li>
  <li><strong>Recusar corridas ruins:</strong> Corridas muito curtas ou muito distantes do ponto de embarque geralmente dão prejuízo.</li>
  <li><strong>Conhecer seu custo por km:</strong> Se você sabe que gasta R$ 0,90 por km, consegue calcular na hora se uma corrida compensa.</li>
</ul>

<h2>Como calcular seu ganho real</h2>

<p>A melhor forma de saber exatamente quanto você ganha é usar uma calculadora que considera todos os custos. O <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida do CustoKm</a> analisa cada viagem individualmente e mostra o lucro real.</p>

<p>Você também pode usar a <a href="/calculadoras/custo-km">calculadora de custo por km</a> para descobrir o custo total do seu veículo por quilômetro rodado. Com esse número em mãos, fica muito mais fácil decidir quais corridas aceitar.</p>

<h2>Conclusão</h2>

<p>Ser motorista de Uber em 2026 pode render uma boa renda, mas <strong>só se você controlar seus custos de perto</strong>. Motoristas que rodam sem saber quanto gastam por km acabam trabalhando muito e lucrando pouco. A diferença entre ganhar R$ 3.000 e R$ 6.000 por mês muitas vezes está na capacidade de recusar corridas que não compensam.</p>
`,
  },
  {
    slug: 'custo-por-km-rodado-uber-99',
    title: 'Custo por km rodado: como calcular para Uber e 99',
    description:
      'Aprenda a calcular o custo real por km rodado no Uber e 99. Inclui combustível, manutenção, depreciação, seguro e IPVA.',
    keywords: [
      'custo por km',
      'custo por km rodado',
      'calcular custo km',
      'custo km uber',
      'custo quilômetro rodado',
    ],
    date: '2026-03-08',
    updated: '2026-12-02',
    content: `
<p>Se você é motorista de aplicativo e não sabe o seu <strong>custo por km rodado</strong>, está dirigindo no escuro. Esse número é a base para decidir se uma corrida vale a pena ou se você está pagando para trabalhar.</p>

<p>Neste guia completo, vamos mostrar passo a passo como calcular o custo real por quilômetro rodado, considerando todos os gastos do veículo.</p>

<h2>Por que calcular o custo por km é essencial</h2>

<p>Quando o Uber ou 99 mostra uma corrida de R$ 15 por 12 km, parece bom, certo? Mas se o seu custo por km é R$ 1,00, você gastou R$ 12 para fazer essa corrida — sobrando apenas R$ 3. E isso sem contar o tempo de deslocamento até o passageiro.</p>

<p>Conhecer seu custo por km permite:</p>

<ul>
  <li>Saber instantaneamente se uma corrida dá lucro</li>
  <li>Calcular o lucro real no fim do mês</li>
  <li>Comparar se gasolina, etanol ou GNV compensa mais</li>
  <li>Decidir se vale a pena trocar de carro</li>
</ul>

<h2>Os 6 componentes do custo por km</h2>

<h3>1. Combustível</h3>
<p>O custo mais óbvio. Divida o preço do litro pelo consumo do carro. Exemplo: gasolina a R$ 6,00 ÷ 10 km/l = <strong>R$ 0,60 por km</strong>. Se usar etanol a R$ 4,20 com consumo de 7 km/l = R$ 0,60/km também — nesse caso, tanto faz.</p>

<h3>2. Manutenção</h3>
<p>Inclui troca de óleo, filtros, pneus, pastilhas de freio, suspensão, correia dentada e revisões gerais. Para motoristas de app que rodam 5.000 km/mês, o custo de manutenção fica entre <strong>R$ 0,08 e R$ 0,15 por km</strong>.</p>

<h3>3. Depreciação</h3>
<p>Seu carro perde valor todos os dias, e cada km rodado acelera essa perda. Um carro que vale R$ 60.000 e perde 15% de valor por ano tem uma depreciação de R$ 9.000/ano. Se você roda 60.000 km/ano, são <strong>R$ 0,15 por km</strong> só de desvalorização.</p>

<h3>4. Seguro</h3>
<p>Um seguro completo para carro de app custa entre R$ 2.500 e R$ 5.000 por ano. Dividindo por 60.000 km/ano, dá entre <strong>R$ 0,04 e R$ 0,08 por km</strong>.</p>

<h3>5. IPVA e licenciamento</h3>
<p>O IPVA varia de 2% a 4% do valor do carro, dependendo do estado. Para um carro de R$ 60.000, são R$ 1.200 a R$ 2.400/ano. Somando o licenciamento, dá entre <strong>R$ 0,02 e R$ 0,04 por km</strong>.</p>

<h3>6. Impostos (MEI/DAS)</h3>
<p>Se você é MEI, paga de R$ 82,05 a R$ 86,05/mês de DAS (valores de 2026). Diluído nos km rodados, representa cerca de <strong>R$ 0,01 por km</strong>. Quem não é MEI e declara como pessoa física pode pagar mais.</p>

<h2>Somando tudo: custo total por km</h2>

<p>Juntando todos os componentes para um cenário típico:</p>

<ul>
  <li>Combustível: R$ 0,55/km</li>
  <li>Manutenção: R$ 0,12/km</li>
  <li>Depreciação: R$ 0,15/km</li>
  <li>Seguro: R$ 0,06/km</li>
  <li>IPVA: R$ 0,03/km</li>
  <li>Impostos: R$ 0,01/km</li>
</ul>

<p><strong>Total: R$ 0,92 por km rodado.</strong></p>

<p>Esse é o número que muitos motoristas não conhecem. Sem ele, é impossível saber se uma corrida é lucrativa.</p>

<h2>Calcule o seu agora</h2>

<p>Use a <a href="/calculadoras/custo-km">calculadora de custo por km do CustoKm</a> para calcular o valor exato do seu veículo. Basta informar os dados do seu carro e seus gastos mensais.</p>

<p>Com o seu custo por km em mãos, use o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> para analisar cada viagem antes de aceitar.</p>
`,
  },
  {
    slug: 'vale-a-pena-ser-motorista-uber-2026',
    title: 'Vale a pena ser motorista de Uber em 2026?',
    description:
      'Análise completa se vale a pena ser motorista de Uber em 2026. Veja prós, contras e números reais de renda e custos.',
    keywords: [
      'vale a pena ser uber',
      'vale a pena dirigir uber',
      'vale a pena uber 2026',
      'motorista uber compensa',
      'uber vale a pena',
    ],
    date: '2026-03-06',
    content: `
<p>Se você está pensando em começar a dirigir por aplicativo ou já é motorista e se pergunta se ainda compensa, este artigo traz uma <strong>análise honesta e completa sobre se vale a pena ser motorista de Uber em 2026</strong>.</p>

<h2>As vantagens de ser motorista de app</h2>

<h3>Flexibilidade de horário</h3>
<p>Essa é a maior vantagem e o principal motivo pelo qual as pessoas entram. Você escolhe quando trabalhar, sem chefe e sem horário fixo. Precisa levar o filho na escola? Quer folgar na quarta? Tudo bem.</p>

<h3>Entrada rápida</h3>
<p>Diferente de muitas profissões, você pode começar a ganhar dinheiro em poucos dias. Basta ter um carro dentro dos requisitos, CNH com EAR e passar pela verificação do app.</p>

<h3>Renda imediata</h3>
<p>O dinheiro cai na conta rapidamente — no Uber, por exemplo, você pode sacar diariamente. Para quem precisa de renda urgente, isso é um grande diferencial.</p>

<h3>Ganho proporcional ao esforço</h3>
<p>Quanto mais horas e mais estratégico você for, mais ganha. Não existe teto salarial.</p>

<h2>As desvantagens reais</h2>

<h3>Custos invisíveis</h3>
<p>Esse é o maior problema. A maioria dos motoristas olha apenas o faturamento bruto e acha que está ganhando bem. Na realidade, entre 40% e 60% vai embora em custos: combustível, manutenção, depreciação, seguro, IPVA e impostos.</p>

<h3>Sem benefícios trabalhistas</h3>
<p>Não há férias remuneradas, 13º salário, FGTS, plano de saúde ou seguro-desemprego. Se você ficar doente ou o carro quebrar, a renda para na hora.</p>

<h3>Desgaste físico e mental</h3>
<p>Dirigir 8 a 10 horas por dia no trânsito é cansativo. O sedentarismo, o estresse e a alimentação irregular cobram seu preço ao longo dos meses.</p>

<h3>Depreciação acelerada do veículo</h3>
<p>Um motorista de app roda 4.000 a 6.000 km por mês. Em um ano, são 50.000 a 70.000 km. Isso acelera drasticamente a perda de valor do carro e a necessidade de manutenção.</p>

<h2>Os números na prática</h2>

<p>Para um motorista em São Paulo que roda 10 horas por dia, 6 dias por semana:</p>

<ul>
  <li><strong>Faturamento bruto:</strong> ~R$ 8.000/mês</li>
  <li><strong>Comissão do app (25%):</strong> -R$ 2.000</li>
  <li><strong>Combustível:</strong> -R$ 2.500</li>
  <li><strong>Manutenção:</strong> -R$ 600</li>
  <li><strong>Depreciação + seguro + IPVA:</strong> -R$ 1.000</li>
  <li><strong>Lucro líquido:</strong> ~R$ 1.900/mês</li>
</ul>

<p>Dividindo por 240 horas trabalhadas, dá <strong>R$ 7,90 por hora líquida</strong>. Menos que o salário mínimo por hora.</p>

<p>Mas esse é o cenário do motorista que aceita todas as corridas sem filtrar. Motoristas estratégicos que <strong>recusam corridas ruins e otimizam seus custos</strong> conseguem entre R$ 4.000 e R$ 6.000 líquidos, o que muda completamente a conta.</p>

<h2>O segredo: filtrar corridas</h2>

<p>A diferença entre o motorista que ganha R$ 2.000 e o que ganha R$ 5.000 líquidos não é trabalhar mais horas — é <strong>saber quais corridas aceitar</strong>.</p>

<p>Para isso, você precisa conhecer dois números:</p>
<ol>
  <li>Seu <a href="/calculadoras/custo-km">custo real por km rodado</a></li>
  <li>O lucro real de cada corrida (use o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida do CustoKm</a>)</li>
</ol>

<h2>Conclusão: vale a pena?</h2>

<p>Vale a pena ser motorista de Uber em 2026 <strong>se você tratar como um negócio</strong> e não como um bico. Isso significa controlar seus custos, recusar corridas que não compensam, cuidar do carro e planejar seus horários. Sem esse controle, você corre o risco de trabalhar muito e lucrar pouco.</p>
`,
  },
  {
    slug: 'gasolina-ou-etanol-motorista-app',
    title: 'Gasolina ou etanol: qual compensa para motorista de app?',
    description:
      'Entenda quando abastecer com etanol ou gasolina compensa mais para motoristas de Uber e 99. Aprenda a regra dos 70%.',
    keywords: [
      'gasolina ou etanol',
      'etanol vale a pena',
      '70% gasolina',
      'etanol ou gasolina uber',
      'combustível motorista app',
    ],
    date: '2026-03-04',
    content: `
<p>Uma das maiores dúvidas de motoristas de aplicativo é: <strong>gasolina ou etanol, qual compensa mais?</strong> A resposta não é sempre a mesma — depende dos preços na sua região e do consumo do seu carro com cada combustível.</p>

<p>Neste artigo, você vai aprender a calcular na ponta do lápis qual é mais econômico.</p>

<h2>A regra dos 70%</h2>

<p>A regra mais conhecida é simples: <strong>se o preço do etanol for até 70% do preço da gasolina, abasteça com etanol</strong>. Caso contrário, gasolina compensa mais.</p>

<p>Exemplo prático:</p>
<ul>
  <li>Gasolina: R$ 6,00/litro</li>
  <li>70% de R$ 6,00 = R$ 4,20</li>
  <li>Se o etanol custar até R$ 4,20, vale a pena. Acima disso, fique na gasolina.</li>
</ul>

<h2>Por que 70%?</h2>

<p>O etanol tem menos energia por litro que a gasolina. Na maioria dos carros flex, o consumo com etanol é <strong>cerca de 30% maior</strong> que com gasolina. Ou seja, se seu carro faz 12 km/l com gasolina, vai fazer aproximadamente 8,4 km/l com etanol.</p>

<p>Esse rendimento menor precisa ser compensado por um preço proporcionalmente menor. Daí os 70%.</p>

<h2>Mas a regra nem sempre funciona</h2>

<p>A proporção de 70% é uma média. Cada carro tem uma proporção diferente. Alguns carros mais modernos têm uma diferença menor (próxima de 75%), enquanto carros mais antigos podem ter diferença maior (65%).</p>

<p>A forma mais precisa de calcular é:</p>

<ol>
  <li>Encha o tanque com gasolina e anote a quilometragem</li>
  <li>Rode até precisar abastecer e anote os km percorridos</li>
  <li>Divida os km pelos litros = consumo com gasolina</li>
  <li>Repita o processo com etanol</li>
  <li>Divida o consumo etanol pelo consumo gasolina = sua proporção real</li>
</ol>

<p>Se o resultado for 0,72, por exemplo, o etanol compensa quando custar até 72% do preço da gasolina.</p>

<h2>Calculando o custo por km de cada combustível</h2>

<p>Uma forma mais direta de comparar é calcular o <strong>custo por km</strong> de cada opção:</p>

<ul>
  <li><strong>Gasolina:</strong> R$ 6,00 ÷ 12 km/l = R$ 0,50/km</li>
  <li><strong>Etanol:</strong> R$ 4,00 ÷ 8,4 km/l = R$ 0,48/km</li>
</ul>

<p>Nesse exemplo, o etanol a R$ 4,00 é ligeiramente mais barato por km. A diferença parece pequena, mas para quem roda 5.000 km por mês, são R$ 100 de economia.</p>

<h2>E o GNV?</h2>

<p>Para motoristas que rodam muito, o GNV (Gás Natural Veicular) pode ser a opção mais econômica. O custo por km do GNV costuma ser 50% a 60% menor que o da gasolina. Mas a conversão custa entre R$ 4.000 e R$ 7.000 — falamos mais sobre isso no artigo <a href="/blog/gnv-uber-vale-a-pena-converter">GNV para Uber: vale a pena converter?</a></p>

<h2>Dicas para economizar combustível</h2>

<ul>
  <li><strong>Calibre os pneus semanalmente:</strong> Pneus murchos aumentam o consumo em até 5%.</li>
  <li><strong>Evite acelerações bruscas:</strong> Arrancar suavemente nos semáforos faz grande diferença.</li>
  <li><strong>Use o ar-condicionado com moderação:</strong> Ele pode aumentar o consumo em 10% a 20%.</li>
  <li><strong>Mantenha o filtro de ar limpo:</strong> Um filtro sujo pode aumentar o consumo em até 10%.</li>
  <li><strong>Abasteça nos postos mais baratos:</strong> Use apps como Waze e Google Maps para encontrar os melhores preços na região.</li>
</ul>

<h2>Calcule o custo real do seu veículo</h2>

<p>Combustível é só uma parte do custo. Use a <a href="/calculadoras/custo-km">calculadora de custo por km do CustoKm</a> para incluir manutenção, seguro, IPVA e depreciação. Assim você terá o número completo para tomar decisões melhores.</p>
`,
  },
  {
    slug: 'como-calcular-lucro-real-corrida-uber',
    title: 'Como calcular o lucro real por corrida no Uber',
    description:
      'Tutorial passo a passo para calcular o lucro real de cada corrida no Uber e 99 usando a calculadora gratuita CustoKm.',
    keywords: [
      'calcular corrida uber',
      'lucro por corrida',
      'lucro real uber',
      'calculadora corrida uber',
      'quanto lucro por corrida',
    ],
    date: '2026-03-02',
    content: `
<p>Você sabe quanto realmente lucra em cada corrida? A maioria dos motoristas de app olha o valor que aparece no painel do Uber ou 99 e acha que aquilo é o ganho. Na verdade, <strong>o lucro real é bem menor</strong> — e em muitas corridas, você pode estar tendo prejuízo sem saber.</p>

<h2>O que é lucro real?</h2>

<p>Lucro real é o que sobra depois de descontar <strong>todos</strong> os custos envolvidos na corrida:</p>

<ul>
  <li>Combustível gasto nos km rodados (incluindo deslocamento até o passageiro)</li>
  <li>Desgaste do veículo (manutenção proporcional)</li>
  <li>Depreciação do carro</li>
  <li>Parte proporcional do seguro, IPVA e impostos</li>
</ul>

<p>Se o Uber mostra R$ 18 por uma corrida de 14 km, e seu custo por km é R$ 0,90, você gastou R$ 12,60 — <strong>sobraram R$ 5,40 de lucro real</strong>. Mas se você rodou 5 km até chegar no passageiro, o custo total foi R$ 17,10, e o lucro caiu para R$ 0,90.</p>

<h2>Passo a passo: calculando o lucro real</h2>

<h3>Passo 1: Descubra seu custo por km</h3>
<p>Use a <a href="/calculadoras/custo-km">calculadora de custo por km</a> para descobrir o custo total do seu veículo. Esse número já inclui tudo: combustível, manutenção, depreciação, seguro e impostos.</p>

<h3>Passo 2: Some todos os km da corrida</h3>
<p>Não esqueça do deslocamento! Se você rodou 4 km até o passageiro e a corrida tem 12 km, o total é <strong>16 km</strong>.</p>

<h3>Passo 3: Calcule o custo total</h3>
<p>Multiplique o total de km pelo seu custo por km. Exemplo: 16 km × R$ 0,90 = R$ 14,40.</p>

<h3>Passo 4: Subtraia do valor da corrida</h3>
<p>Se a corrida pagou R$ 20, o lucro real é: R$ 20 - R$ 14,40 = <strong>R$ 5,60</strong>.</p>

<h3>Passo 5: Calcule o ganho por hora</h3>
<p>Divida o lucro pelo tempo total (deslocamento + corrida + espera). Se foram 35 minutos no total: R$ 5,60 ÷ 0,58h = <strong>R$ 9,66/hora</strong>.</p>

<h2>Quando a corrida NÃO vale a pena</h2>

<p>Com essa conta em mãos, fica fácil identificar corridas ruins:</p>

<ul>
  <li><strong>Corridas com deslocamento longo:</strong> Se você precisa rodar 8 km até o passageiro para uma corrida de 5 km, provavelmente não compensa.</li>
  <li><strong>Corridas muito baratas:</strong> Corridas mínimas de R$ 7 ou R$ 8 raramente dão lucro real.</li>
  <li><strong>Corridas em horário morto:</strong> Se depois da corrida você vai ficar parado esperando, o ganho por hora despenca.</li>
</ul>

<h2>O jeito mais fácil: use o simulador</h2>

<p>Fazer essa conta na cabeça entre uma corrida e outra é complicado. Por isso criamos o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida do CustoKm</a>.</p>

<p>Com ele, você:</p>
<ol>
  <li>Tira um print da tela do app quando a corrida aparece</li>
  <li>Envia a imagem no CustoKm</li>
  <li>O simulador preenche os dados automaticamente</li>
  <li>Em segundos, mostra o lucro real e se vale a pena aceitar</li>
</ol>

<p>Tudo roda no seu celular, sem enviar dados para nenhum servidor. É grátis e sem limites.</p>

<h2>Dica de ouro</h2>

<p>Anote seus resultados durante uma semana. Você vai perceber padrões: quais tipos de corrida dão mais lucro, quais horários rendem mais e quais regiões são mais lucrativas. Essa informação vale mais que qualquer dica genérica da internet.</p>
`,
  },
  {
    slug: 'ipva-motorista-app-como-funciona',
    title: 'IPVA para motorista de app: como funciona e calcular',
    description:
      'Entenda como funciona o IPVA para motoristas de Uber e 99. Saiba o valor, como calcular e as obrigações fiscais do MEI.',
    keywords: [
      'IPVA uber',
      'IPVA motorista app',
      'imposto motorista aplicativo',
      'MEI uber imposto',
      'IPVA 2026',
    ],
    date: '2026-02-28',
    updated: '2026-12-02',
    content: `
<p>O <strong>IPVA</strong> (Imposto sobre a Propriedade de Veículos Automotores) é um dos custos fixos que todo motorista de app precisa considerar. Mesmo que você pague em parcelas, ele pesa no orçamento anual e deve entrar no cálculo do custo por km.</p>

<h2>Como o IPVA é calculado</h2>

<p>O IPVA é calculado sobre o <strong>valor venal do veículo</strong> (valor de mercado segundo a tabela Fipe), multiplicado pela alíquota do seu estado:</p>

<ul>
  <li><strong>São Paulo:</strong> 4% do valor venal</li>
  <li><strong>Rio de Janeiro:</strong> 4%</li>
  <li><strong>Minas Gerais:</strong> 4%</li>
  <li><strong>Paraná:</strong> 3,5%</li>
  <li><strong>Rio Grande do Sul:</strong> 3%</li>
  <li><strong>Bahia:</strong> 2,5%</li>
</ul>

<p>Exemplo: um carro avaliado em R$ 65.000 em São Paulo terá IPVA de <strong>R$ 2.600 por ano</strong>, ou R$ 216,67 por mês.</p>

<h2>Impacto no custo por km</h2>

<p>Para um motorista que roda 5.000 km por mês, o IPVA de R$ 216,67 representa <strong>R$ 0,04 por km rodado</strong>. Parece pouco isoladamente, mas junto com licenciamento, seguro obrigatório e outros custos fixos, soma bastante.</p>

<p>Use a <a href="/calculadoras/custo-km">calculadora de custo por km</a> para incluir o IPVA no cálculo total do seu veículo.</p>

<h2>Obrigações fiscais do motorista de app</h2>

<h3>MEI (Microempreendedor Individual)</h3>
<p>A maioria dos motoristas de app se registra como MEI, com o CNAE 4923-0/01 (transporte rodoviário de passageiros). Como MEI, você paga:</p>

<ul>
  <li><strong>DAS mensal:</strong> R$ 82,05 a R$ 86,05/mês em 2026: R$ 81,05 de INSS (5% do salário mínimo de R$ 1.621) mais R$ 1 de ICMS ou R$ 5 de ISS</li>
  <li><strong>Limite de faturamento:</strong> R$ 81.000/ano em 2026 (R$ 6.750/mês). A Lei Complementar 238/2026 eleva o limite para R$ 110.000 em 2027 e R$ 140.000 a partir de 2028.</li>
  <li><strong>Declaração anual:</strong> DASN-SIMEI, que deve ser entregue até 31 de maio</li>
</ul>

<h3>E se eu faturar acima do limite do MEI?</h3>
<p>Se ultrapassar R$ 81.000/ano, você precisa migrar para ME (Microempresa) no Simples Nacional. Os impostos serão maiores, mas calculados sobre o faturamento real. Consulte um contador para entender o melhor enquadramento.</p>

<h3>Imposto de Renda</h3>
<p>Como MEI, você é isento de Imposto de Renda sobre o faturamento do CNPJ (dentro do limite). Mas a parcela considerada rendimento tributável precisa ser declarada na pessoa física. Na prática, para transporte de passageiros, a parcela isenta é de 16% do faturamento bruto; o que passar disso (descontadas as despesas comprovadas) pode ser tributável na declaração da pessoa física.</p>

<h2>Dicas para economizar com impostos</h2>

<ul>
  <li><strong>Pague o IPVA em cota única:</strong> A maioria dos estados oferece desconto de 3% a 5%.</li>
  <li><strong>Mantenha o MEI em dia:</strong> Atrasar o DAS gera multa e pode complicar sua situação fiscal.</li>
  <li><strong>Guarde notas de manutenção:</strong> Mesmo como MEI, ter comprovantes de gastos ajuda em eventuais fiscalizações.</li>
  <li><strong>Considere previdência privada:</strong> O INSS do MEI garante apenas um salário mínimo de aposentadoria. Se quiser mais, contribua por fora.</li>
</ul>

<h2>Inclua tudo no seu cálculo</h2>

<p>IPVA, seguro, licenciamento e impostos são custos que muitos motoristas esquecem de incluir. Para ter uma visão completa do quanto você realmente gasta por km, use a <a href="/calculadoras/custo-km">calculadora de custo por km do CustoKm</a>. Ela considera todos esses itens e mostra o custo real do seu veículo.</p>

<p>Com esse número em mãos, use o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> para saber se cada viagem compensa antes de aceitar.</p>
`,
  },
  {
    slug: 'manutencao-carro-uber-custos-cuidados',
    title: 'Manutenção do carro para Uber: custos e cuidados',
    description:
      'Guia completo de manutenção do carro para motoristas de Uber e 99. Veja custos, intervalos de troca e dicas para economizar.',
    keywords: [
      'manutenção carro uber',
      'revisão carro motorista app',
      'manutenção preventiva uber',
      'custo manutenção uber',
      'troca óleo uber',
    ],
    date: '2026-02-25',
    content: `
<p>Para quem roda 4.000 a 6.000 km por mês como motorista de app, a <strong>manutenção do carro</strong> não é opcional — é uma questão de segurança e economia. Ignorar revisões pode sair muito mais caro quando o problema se agrava.</p>

<h2>Calendário de manutenção para motorista de app</h2>

<p>Quem roda muito precisa de manutenção com mais frequência que o motorista comum. Veja os intervalos recomendados:</p>

<h3>A cada 5.000 km (mensal para quem roda bastante)</h3>
<ul>
  <li><strong>Troca de óleo e filtro:</strong> R$ 150 a R$ 250 (sintético) ou R$ 80 a R$ 150 (semi-sintético)</li>
  <li><strong>Verificação dos pneus:</strong> Calibragem e rodízio</li>
  <li><strong>Verificação dos freios:</strong> Espessura das pastilhas e estado dos discos</li>
</ul>

<h3>A cada 10.000 km (bimestral)</h3>
<ul>
  <li><strong>Filtro de ar:</strong> R$ 30 a R$ 60</li>
  <li><strong>Filtro de cabine:</strong> R$ 40 a R$ 80</li>
  <li><strong>Alinhamento e balanceamento:</strong> R$ 100 a R$ 180</li>
</ul>

<h3>A cada 30.000 km (semestral)</h3>
<ul>
  <li><strong>Troca de pneus:</strong> R$ 1.200 a R$ 2.000 (jogo de 4)</li>
  <li><strong>Pastilhas de freio:</strong> R$ 150 a R$ 350 (par dianteiro)</li>
  <li><strong>Fluido de freio:</strong> R$ 80 a R$ 120</li>
</ul>

<h3>A cada 60.000 km (anual)</h3>
<ul>
  <li><strong>Correia dentada/corrente:</strong> R$ 400 a R$ 1.200</li>
  <li><strong>Velas de ignição:</strong> R$ 80 a R$ 200</li>
  <li><strong>Amortecedores:</strong> R$ 800 a R$ 1.500 (jogo de 4 com mola)</li>
  <li><strong>Discos de freio:</strong> R$ 300 a R$ 600 (par dianteiro)</li>
</ul>

<h2>Custo mensal médio de manutenção</h2>

<p>Somando todos os itens e diluindo por mês, um motorista que roda 5.000 km/mês gasta em média:</p>

<ul>
  <li><strong>Manutenção preventiva:</strong> R$ 400 a R$ 600/mês</li>
  <li><strong>Manutenção corretiva (imprevistos):</strong> R$ 100 a R$ 300/mês (média anual)</li>
  <li><strong>Total:</strong> R$ 500 a R$ 900/mês</li>
</ul>

<p>Isso representa entre <strong>R$ 0,10 e R$ 0,18 por km rodado</strong>. Um valor significativo que muitos motoristas ignoram no cálculo de custos.</p>

<h2>Dicas para economizar na manutenção</h2>

<h3>1. Nunca pule a manutenção preventiva</h3>
<p>Trocar o óleo no tempo certo custa R$ 200. Deixar o motor fundir por falta de óleo custa R$ 5.000 ou mais. A preventiva é sempre mais barata que a corretiva.</p>

<h3>2. Compare preços entre mecânicos</h3>
<p>Concessionária costuma ser 30% a 50% mais cara que uma oficina mecânica de confiança. Peça orçamento em pelo menos 3 lugares.</p>

<h3>3. Compre peças por conta</h3>
<p>Em muitos casos, você economiza comprando as peças em autopeças e pagando só a mão de obra. Mas atenção: certifique-se de comprar peças de qualidade.</p>

<h3>4. Aprenda manutenções básicas</h3>
<p>Trocar filtro de ar, verificar nível de óleo e calibrar pneus são coisas simples que você pode fazer sozinho e economizar tempo e dinheiro.</p>

<h3>5. Mantenha um fundo de emergência</h3>
<p>Separe pelo menos R$ 500/mês para manutenção. Quando vier um gasto grande (pneus, amortecedores), você já terá reserva.</p>

<h2>Inclua manutenção no seu custo por km</h2>

<p>A manutenção é uma das maiores despesas do motorista de app e precisa estar no cálculo do custo por km. Use a <a href="/calculadoras/custo-km">calculadora de custo por km do CustoKm</a> para incluir esse e outros gastos.</p>

<p>Quanto mais preciso for seu custo por km, melhores serão suas decisões sobre quais corridas aceitar. Use o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> para analisar cada viagem.</p>
`,
  },
  {
    slug: 'corrida-curta-uber-vale-a-pena',
    title: 'Corrida curta no Uber vale a pena? Como decidir',
    description:
      'Descubra quando aceitar ou recusar corridas curtas no Uber e 99. Veja a matemática por trás e quando elas compensam.',
    keywords: [
      'corrida curta uber',
      'aceitar corrida curta',
      'corrida mínima uber',
      'corrida curta vale a pena',
      'recusar corrida uber',
    ],
    date: '2026-02-22',
    content: `
<p>Todo motorista de app já se deparou com aquela corrida de 2 km por R$ 7 ou R$ 8. A tentação é aceitar — afinal, é rápido, né? Mas será que <strong>corridas curtas realmente valem a pena?</strong></p>

<h2>A matemática das corridas curtas</h2>

<p>Vamos analisar uma corrida típica curta:</p>

<ul>
  <li><strong>Valor da corrida:</strong> R$ 8,00</li>
  <li><strong>Distância da corrida:</strong> 2 km</li>
  <li><strong>Deslocamento até o passageiro:</strong> 3 km</li>
  <li><strong>Total de km rodados:</strong> 5 km</li>
  <li><strong>Custo por km (médio):</strong> R$ 0,90</li>
  <li><strong>Custo total:</strong> R$ 4,50</li>
  <li><strong>Lucro real:</strong> R$ 3,50</li>
</ul>

<p>Parece ok — R$ 3,50 de lucro. Mas agora vamos incluir o tempo:</p>

<ul>
  <li><strong>Deslocamento até o passageiro:</strong> 8 minutos</li>
  <li><strong>Espera pelo passageiro:</strong> 3 minutos</li>
  <li><strong>Duração da corrida:</strong> 7 minutos</li>
  <li><strong>Tempo total:</strong> 18 minutos</li>
</ul>

<p><strong>Ganho por hora: R$ 3,50 ÷ 0,30h = R$ 11,67/hora.</strong></p>

<p>Não é terrível, mas está longe de ser bom. Em horário de pico, uma corrida mais longa poderia render R$ 20 a R$ 30 por hora.</p>

<h2>Quando a corrida curta NÃO vale a pena</h2>

<ul>
  <li><strong>Deslocamento longo:</strong> Se você precisa rodar 5 km ou mais até o passageiro para uma corrida de 2 km, recuse.</li>
  <li><strong>Fora do horário de pico:</strong> Em horários mortos, você pode ficar 15 a 20 minutos parado depois da corrida esperando outra. O ganho por hora despenca.</li>
  <li><strong>Sem preço dinâmico:</strong> Corrida curta sem multiplicador raramente compensa.</li>
  <li><strong>Em região distante:</strong> Se a corrida te leva para uma área sem demanda, você gastará mais tempo e combustível voltando.</li>
</ul>

<h2>Quando a corrida curta VALE a pena</h2>

<ul>
  <li><strong>O passageiro está muito perto:</strong> Se o deslocamento é de 1 km ou menos, o custo extra é mínimo.</li>
  <li><strong>Horário de pico em região movimentada:</strong> Você termina a corrida e já pega outra imediatamente.</li>
  <li><strong>Com preço dinâmico:</strong> Uma corrida curta de R$ 15 com multiplicador 2x muda completamente a conta.</li>
  <li><strong>Para manter a taxa de aceitação alta:</strong> Em algumas plataformas, recusar muitas corridas pode prejudicar seu ranqueamento.</li>
</ul>

<h2>A regra prática</h2>

<p>Uma boa regra para decidir rapidamente:</p>

<p><strong>O deslocamento até o passageiro deve ser menor que a distância da corrida.</strong></p>

<p>Se você precisa rodar mais para chegar no passageiro do que a corrida em si, geralmente não compensa. Exceção: quando o valor da corrida é alto por causa de preço dinâmico.</p>

<h2>Use o simulador para decidir na hora</h2>

<p>Em vez de fazer conta de cabeça, use o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida do CustoKm</a>. Tire um print da tela do app e em segundos você sabe se a corrida curta vale a pena ou não.</p>

<p>O simulador já considera seu <a href="/calculadoras/custo-km">custo por km personalizado</a>, o deslocamento e o tempo, mostrando o lucro real e o ganho por hora.</p>

<h2>Conclusão</h2>

<p>Corridas curtas não são automaticamente ruins — tudo depende do contexto. O segredo é <strong>analisar caso a caso</strong> e ter ferramentas para tomar a decisão certa em poucos segundos. Com o tempo, você desenvolve um instinto para identificar quais corridas aceitar e quais recusar.</p>
`,
  },
  {
    slug: 'gnv-uber-vale-a-pena-converter',
    title: 'GNV para Uber: vale a pena converter o carro?',
    description:
      'Análise completa sobre conversão para GNV para motoristas de Uber e 99. Veja custos, economia, prós e contras.',
    keywords: [
      'gnv uber',
      'conversão gnv vale a pena',
      'gnv motorista app',
      'gás natural uber',
      'converter carro gnv',
    ],
    date: '2026-02-19',
    content: `
<p>O <strong>GNV (Gás Natural Veicular)</strong> é o combustível mais barato por km para motoristas de app. Mas a conversão tem um custo alto e nem sempre é a melhor escolha. Neste artigo, vamos analisar se vale a pena converter seu carro para GNV.</p>

<h2>Custo da conversão</h2>

<p>A instalação do kit GNV custa entre <strong>R$ 4.500 e R$ 7.500</strong>, dependendo do tipo de kit e da geração:</p>

<ul>
  <li><strong>Kit 3ª geração:</strong> R$ 4.500 a R$ 5.500 — mais simples, indicado para carros com carburador ou injeção mais antiga</li>
  <li><strong>Kit 5ª geração:</strong> R$ 5.500 a R$ 7.500 — mais moderno, indicado para carros flex com injeção eletrônica. Melhor desempenho e consumo.</li>
</ul>

<p>Além da instalação, há custos de vistoria no Inmetro (R$ 200 a R$ 400) e mudança na categoria do veículo no Detran.</p>

<h2>Economia por km</h2>

<p>Vamos comparar os três combustíveis para um carro popular que roda na cidade:</p>

<ul>
  <li><strong>Gasolina:</strong> R$ 6,00/litro ÷ 10 km/l = <strong>R$ 0,60/km</strong></li>
  <li><strong>Etanol:</strong> R$ 4,20/litro ÷ 7 km/l = <strong>R$ 0,60/km</strong></li>
  <li><strong>GNV:</strong> R$ 4,50/m³ ÷ 14 km/m³ = <strong>R$ 0,32/km</strong></li>
</ul>

<p>A economia do GNV em relação à gasolina é de <strong>R$ 0,28 por km</strong>. Para um motorista que roda 5.000 km/mês, são <strong>R$ 1.400 de economia por mês</strong>.</p>

<h2>Em quanto tempo a conversão se paga?</h2>

<p>Com uma economia de R$ 1.400/mês e um investimento de R$ 6.000 na conversão:</p>

<p><strong>Retorno do investimento: ~4,3 meses.</strong></p>

<p>Depois disso, toda a economia é lucro. Em um ano, a economia total chega a <strong>R$ 16.800</strong> — um valor expressivo.</p>

<h2>Vantagens do GNV</h2>

<ul>
  <li><strong>Economia brutal:</strong> 45% a 55% mais barato que gasolina por km.</li>
  <li><strong>Motor mais limpo:</strong> O GNV gera menos resíduos, reduzindo o desgaste do motor e a frequência de troca de óleo.</li>
  <li><strong>Menor emissão de poluentes:</strong> Bom para o meio ambiente e para cidades com inspeção veicular.</li>
  <li><strong>Retorno rápido:</strong> O investimento se paga em 3 a 5 meses para quem roda bastante.</li>
</ul>

<h2>Desvantagens do GNV</h2>

<ul>
  <li><strong>Perda de porta-malas:</strong> O cilindro ocupa boa parte do espaço. Pode ser problema para corridas com muita bagagem.</li>
  <li><strong>Perda de potência:</strong> O carro perde de 10% a 15% de potência com GNV. Em ladeiras e ultrapassagens, a diferença é perceptível.</li>
  <li><strong>Rede de postos limitada:</strong> Nem toda cidade tem posto de GNV. Verifique a disponibilidade na sua região antes de converter.</li>
  <li><strong>Desvalorização do veículo:</strong> Carros com GNV tendem a valer menos na revenda, pois compradores desconfiam do desgaste.</li>
  <li><strong>Vistoria obrigatória:</strong> O cilindro precisa passar por vistoria no Inmetro a cada 5 anos (ou conforme regulamentação estadual).</li>
</ul>

<h2>Para quem vale a pena?</h2>

<p>A conversão para GNV <strong>vale a pena se:</strong></p>

<ul>
  <li>Você roda mais de 3.000 km/mês</li>
  <li>Há postos de GNV na sua rota habitual</li>
  <li>Você pretende continuar como motorista de app por pelo menos 1 ano</li>
  <li>Você não depende muito do porta-malas</li>
</ul>

<p>Se você roda pouco (menos de 2.000 km/mês), a economia não justifica o investimento, e pode ser melhor focar em otimizar o uso de gasolina ou etanol.</p>

<h2>Calcule a economia para o seu caso</h2>

<p>Use a <a href="/calculadoras/custo-km">calculadora de custo por km do CustoKm</a> para simular o custo do seu veículo com gasolina e depois com GNV. Compare os dois cenários e veja em quantos meses o investimento se paga na sua situação.</p>
`,
  },
  {
    slug: 'depreciacao-carro-uber-quanto-perde',
    title: 'Depreciação do carro no Uber: quanto você perde?',
    description:
      'Entenda como calcular a depreciação do carro como motorista de Uber e 99. Veja quanto seu veículo perde de valor por mês.',
    keywords: [
      'depreciação carro uber',
      'desvalorização carro app',
      'quanto carro desvaloriza uber',
      'depreciação veículo motorista',
      'perda valor carro uber',
    ],
    date: '2026-02-16',
    content: `
<p>Quando um motorista de Uber calcula seus custos, geralmente pensa em combustível, manutenção e talvez seguro. Mas existe um custo silencioso que poucos consideram: a <strong>depreciação do veículo</strong>. A cada km rodado, seu carro perde valor — e como motorista de app, essa perda é acelerada.</p>

<h2>O que é depreciação?</h2>

<p>Depreciação é a perda de valor do seu carro ao longo do tempo e do uso. Um carro zero km perde cerca de <strong>10% a 20% do valor no primeiro ano</strong> e continua desvalorizando nos anos seguintes, embora em ritmo menor.</p>

<p>Para motoristas de app, a quilometragem alta acelera essa perda. Um carro com 30.000 km vale significativamente mais que o mesmo carro com 100.000 km.</p>

<h2>Como calcular a depreciação</h2>

<h3>Método simples: valor de mercado</h3>
<p>A forma mais direta é comparar o valor do carro hoje com o valor estimado daqui a um ano:</p>

<ol>
  <li>Consulte o valor atual na Tabela Fipe</li>
  <li>Estime o valor daqui a 12 meses (carros de 1 a 5 anos perdem cerca de 8% a 15% ao ano)</li>
  <li>A diferença é a depreciação anual</li>
</ol>

<p>Exemplo: carro avaliado em R$ 65.000 hoje, estimado em R$ 57.000 daqui a 1 ano. Depreciação anual: <strong>R$ 8.000</strong>, ou R$ 667 por mês.</p>

<h3>Método por km</h3>
<p>Divida a depreciação anual pelos km que você roda por ano:</p>

<p>R$ 8.000 ÷ 60.000 km/ano = <strong>R$ 0,13 por km rodado</strong>.</p>

<p>Esse é o valor que seu carro perde a cada quilômetro. Para 5.000 km/mês, são R$ 650/mês só de depreciação.</p>

<h2>Fatores que influenciam a depreciação</h2>

<ul>
  <li><strong>Idade do carro:</strong> Carros novos depreciam mais rápido. A partir de 5 anos, a curva desacelera.</li>
  <li><strong>Quilometragem:</strong> Quanto mais km, menor o valor. Motoristas de app aceleram muito isso.</li>
  <li><strong>Marca e modelo:</strong> Alguns carros seguram melhor o valor (ex: Toyota Corolla, Honda Civic). Outros desvalorizam rápido.</li>
  <li><strong>Conservação:</strong> Carro bem cuidado, com revisões em dia, perde menos valor.</li>
  <li><strong>Cor:</strong> Cores básicas (prata, preto, branco) vendem mais fácil e mantêm melhor o valor.</li>
</ul>

<h2>Carros que depreciam menos para Uber</h2>

<p>Se você está escolhendo um carro para rodar de app, considere modelos que seguram bem o valor:</p>

<ul>
  <li><strong>Toyota Corolla:</strong> Conhecido por segurar o valor e ter manutenção barata</li>
  <li><strong>Hyundai HB20:</strong> Popular, fácil de revender e peças acessíveis</li>
  <li><strong>Chevrolet Onix:</strong> Boa relação custo-benefício e alta demanda no mercado de usados</li>
  <li><strong>Fiat Argo:</strong> Manutenção em conta e boa retenção de valor</li>
</ul>

<h2>Estratégias para minimizar a depreciação</h2>

<ul>
  <li><strong>Compre carro seminovo (2-3 anos):</strong> A maior queda de valor já aconteceu. Você paga menos e perde menos proporcionalmente.</li>
  <li><strong>Mantenha o carro impecável:</strong> Revisões em dia, sem batidas, interior limpo.</li>
  <li><strong>Documente tudo:</strong> Guardar notas de revisão valoriza o carro na revenda.</li>
  <li><strong>Troque antes de 100.000 km:</strong> Carros com mais de 100 mil km caem muito de valor no mercado.</li>
</ul>

<h2>Inclua depreciação no seu cálculo</h2>

<p>A depreciação é um dos custos mais subestimados por motoristas de app. Se você não inclui esse valor no cálculo, está superestimando seu lucro.</p>

<p>Use a <a href="/calculadoras/custo-km">calculadora de custo por km do CustoKm</a> para incluir a depreciação e todos os outros custos do veículo. Só assim você terá o <strong>custo real por km</strong> e poderá tomar decisões inteligentes sobre quais corridas aceitar.</p>

<p>Depois, use o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> para analisar cada viagem com base no seu custo real.</p>
`,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
