import { getFuelPrice, FUEL_PERIOD_LABEL, UF_NAMES, ufSlug } from './fuel';
import { DAS_MEI_MOTORISTA, MEI_LIMITE_ANUAL, MEI_LIMITE_ANUAL_2027, SALARIO_MINIMO } from './mei';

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

// ── Números dinâmicos usados nos textos ─────────────────────────────────────
// Os preços de combustível vêm de ./fuel-prices.json (ANP, atualizado mensalmente), então os
// exemplos dos posts acompanham a base automaticamente. Valores do MEI vêm de ./mei.ts.
// Tudo que não é dado oficial aparece no texto como exemplo/estimativa, com premissas explícitas.

/** Formata número no padrão brasileiro: 1234.5 → "1.234,50". */
function brl(n: number, digits = 2): string {
  return n.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Mês de referência da ANP, ex.: "outubro de 2026". */
const MES = FUEL_PERIOD_LABEL;
const GAS = getFuelPrice('BR', 'gasolina');
const ETA = getFuelPrice('BR', 'etanol');
const GNV = getFuelPrice('BR', 'gnv');
const GAS_SP = getFuelPrice('SP', 'gasolina');
const ETA_SP = getFuelPrice('SP', 'etanol');
const GAS_CE = getFuelPrice('CE', 'gasolina');
const ETA_CE = getFuelPrice('CE', 'etanol');
const GAS_RJ = getFuelPrice('RJ', 'gasolina');
const ETA_RJ = getFuelPrice('RJ', 'etanol');
const GNV_RJ = getFuelPrice('RJ', 'gnv');
const RATIO = ETA / GAS;
const DAS = DAS_MEI_MOTORISTA;

// Cenário-base dos exemplos: flex 1.0 de R$ 75.000, 5.000 km/mês, 250 h online/mês.
const KM_MES = 5000;
const HORAS_MES = 250;
const CONS_GAS = 11; // km/l na cidade, uso de app
const CONS_ETA = 7.7; // ~70% do consumo com gasolina
const CONS_GNV = 13; // km/m³
const KM_GAS = GAS / CONS_GAS;
const KM_ETA = ETA / CONS_ETA;
const KM_GNV = GNV / CONS_GNV;
const KM_FLEX = Math.min(KM_GAS, KM_ETA);
const FLEX_NOME = KM_ETA <= KM_GAS ? 'etanol' : 'gasolina';
const MANUT_MES = 400; // R$ 0,08/km
const DEPREC_MES = 775; // 10% a.a. de R$ 75.000 (R$ 625) + ~R$ 150 pela quilometragem alta
const SEGURO_MES = 450;
const IPVA_MES = 265; // 4% de R$ 75.000 ao ano (ex.: SP) + licenciamento
const OUTROS_MES = 200;
const FIXOS_MES = MANUT_MES + DEPREC_MES + SEGURO_MES + IPVA_MES + DAS + OUTROS_MES;
const COMB_MES = KM_FLEX * KM_MES;
const CUSTO_MES = COMB_MES + FIXOS_MES;
const CUSTO_KM = CUSTO_MES / KM_MES;

function lucroMes(fatPorKm: number): number {
  return fatPorKm * KM_MES - CUSTO_MES;
}

/** Lucro de uma corrida com o custo por km do cenário-base. */
function lucroCorrida(valor: number, kmTotal: number): number {
  return valor - kmTotal * CUSTO_KM;
}

/** Linhas de tabela gasolina × etanol por estado (preços ANP do mês de referência). */
function linhasEtanol(ufs: string[]): string {
  return ufs
    .map((uf) => {
      const g = getFuelPrice(uf, 'gasolina');
      const e = getFuelPrice(uf, 'etanol');
      const r = e / g;
      const nome = UF_NAMES[uf];
      const link = uf === 'BR' ? nome : '<a href="/preco-combustivel/' + ufSlug(uf) + '">' + nome + '</a>';
      return (
        '<tr><td>' + link + '</td><td>R$ ' + brl(g) + '</td><td>R$ ' + brl(e) + '</td><td>' + brl(r * 100, 0) +
        '%</td><td>' + (r <= 0.7 ? 'Etanol' : r <= 0.73 ? 'Empate técnico (teste no seu carro)' : 'Gasolina') + '</td></tr>'
      );
    })
    .join('\n    ');
}

const FONTE_ANP =
  '<li>ANP — Levantamento de Preços de Combustíveis: <a href="https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/precos" rel="nofollow noopener" target="_blank">gov.br/anp</a></li>';
const FONTE_MEI =
  '<li>Portal do Empreendedor (MEI): <a href="https://www.gov.br/empresas-e-negocios/pt-br/empreendedor" rel="nofollow noopener" target="_blank">gov.br/empreendedor</a></li>';
const FONTE_RFB =
  '<li>Receita Federal — Imposto de Renda: <a href="https://www.gov.br/receitafederal/pt-br" rel="nofollow noopener" target="_blank">gov.br/receitafederal</a></li>';
const FONTE_UBER =
  '<li>Blog da Uber: <a href="https://www.uber.com/pt-BR/blog/" rel="nofollow noopener" target="_blank">uber.com/pt-BR/blog</a></li>';
const FONTE_99 =
  '<li>Blog da 99: <a href="https://99app.com/blog/" rel="nofollow noopener" target="_blank">99app.com/blog</a></li>';
const FONTE_FIPE =
  '<li>Tabela Fipe — preço médio de veículos: <a href="https://veiculos.fipe.org.br/" rel="nofollow noopener" target="_blank">veiculos.fipe.org.br</a></li>';
const FONTE_INMETRO =
  '<li>Inmetro — inspeção de veículos com GNV: <a href="https://www.gov.br/inmetro/pt-br" rel="nofollow noopener" target="_blank">gov.br/inmetro</a></li>';

export const blogPosts: BlogPost[] = [
  {
    slug: 'quanto-ganha-motorista-uber',
    title: 'Quanto ganha um motorista de Uber? Custos, lucro real e se vale a pena',
    description:
      'Quanto ganha um motorista de Uber e 99: faturamento, custo real por km, lucro líquido por mês e por hora, MEI e IR. Simulações com dados da ANP e quando vale a pena.',
    keywords: [
      'quanto ganha motorista uber',
      'quanto ganha motorista de aplicativo',
      'ganho uber por mês',
      'vale a pena ser motorista uber',
      'motorista uber compensa',
      'lucro motorista uber',
    ],
    date: '2026-03-10',
    updated: '2026-12-03',
    content: `
<p>Quem pesquisa <strong>quanto ganha um motorista de Uber</strong> normalmente quer saber duas coisas: quanto dinheiro entra na conta no fim do mês e se, depois de pagar o carro, o combustível e os impostos, ainda vale a pena. Este guia responde as duas perguntas com contas abertas. Em vez de prometer um "salário", mostramos como o ganho é formado, quanto custa rodar com os preços atuais de combustível e três cenários de lucro que você pode adaptar à sua realidade.</p>

<p>Um aviso importante logo no começo: não existe um número oficial de quanto ganha um motorista de aplicativo. As plataformas não divulgam médias por cidade, e o resultado muda muito conforme horário, região, carro e disciplina na escolha das corridas. Por isso, todos os valores de faturamento abaixo são <strong>simulações com premissas explícitas</strong>. Os custos, por outro lado, usam dados públicos (ANP, Receita Federal, gov.br).</p>

<h2>Faturamento: o que aparece no app não é lucro</h2>

<p>O valor exibido no painel do Uber ou da 99 já é o que você recebe depois da taxa da plataforma. É o seu faturamento, não o seu lucro. Dele ainda saem combustível, manutenção, seguro, IPVA, a desvalorização do carro e o DAS do MEI. Por isso, comparar "quanto ganha" só pelo faturamento leva a conclusões erradas.</p>

<p>A forma mais útil de medir o faturamento é por <strong>km rodado total</strong>, incluindo o deslocamento até o passageiro e os trechos vazios. Se num dia você faturou R$ 340 e o hodômetro marcou 200 km, seu ganho foi de R$ 1,70 por km rodado. Esse número, comparado com o seu custo por km, diz quase tudo sobre a saúde do seu negócio. Para entender de onde vem o valor de cada corrida, veja nosso guia <a href="/blog/quanto-uber-paga-por-km">quanto a Uber e a 99 pagam por km</a>.</p>

<h2>Quanto custa rodar: a conta completa</h2>

<p>Para as simulações, usamos um cenário-base comum entre motoristas de app: carro flex 1.0 de R$ 75.000, rodando 200 km por dia, 25 dias por mês (${brl(KM_MES, 0)} km/mês), abastecido com o combustível que sai mais barato por km. Os preços são as médias nacionais da ANP de ${MES}: gasolina a R$ ${brl(GAS)} e etanol a R$ ${brl(ETA)}. Os preços do seu estado estão na página de <a href="/preco-combustivel">preço do combustível hoje</a>, atualizada todo mês.</p>

<table>
  <thead>
    <tr><th>Custo</th><th>Premissa</th><th>Por mês</th><th>Por km</th></tr>
  </thead>
  <tbody>
    <tr><td>Combustível (${FLEX_NOME})</td><td>Gasolina ${CONS_GAS} km/l ou etanol ${brl(CONS_ETA, 1)} km/l</td><td>R$ ${brl(COMB_MES, 0)}</td><td>R$ ${brl(KM_FLEX)}</td></tr>
    <tr><td>Manutenção</td><td>R$ 0,08/km (óleo, pneus, freios, imprevistos)</td><td>R$ ${brl(MANUT_MES, 0)}</td><td>R$ 0,08</td></tr>
    <tr><td>Depreciação</td><td>10% ao ano + desconto pela quilometragem alta</td><td>R$ ${brl(DEPREC_MES, 0)}</td><td>R$ ${brl(DEPREC_MES / KM_MES, 3)}</td></tr>
    <tr><td>Seguro para uso em app</td><td>Faixa típica de R$ 350 a R$ 700/mês</td><td>R$ ${brl(SEGURO_MES, 0)}</td><td>R$ ${brl(SEGURO_MES / KM_MES)}</td></tr>
    <tr><td>IPVA + licenciamento</td><td>4% de R$ 75.000 (ex.: SP) + taxa anual</td><td>R$ ${brl(IPVA_MES, 0)}</td><td>R$ ${brl(IPVA_MES / KM_MES, 3)}</td></tr>
    <tr><td>DAS do MEI</td><td>Valor de 2026</td><td>R$ ${brl(DAS)}</td><td>R$ ${brl(DAS / KM_MES, 3)}</td></tr>
    <tr><td>Outros</td><td>Lavagem, internet, água para passageiros</td><td>R$ ${brl(OUTROS_MES, 0)}</td><td>R$ ${brl(OUTROS_MES / KM_MES)}</td></tr>
    <tr><td><strong>Total</strong></td><td></td><td><strong>R$ ${brl(CUSTO_MES, 0)}</strong></td><td><strong>R$ ${brl(CUSTO_KM)}</strong></td></tr>
  </tbody>
</table>

<p>Um custo total de cerca de R$ ${brl(CUSTO_KM)} por km está dentro da faixa que costumamos ver em simulações de carros populares, de R$ 0,85 a R$ 1,25 por km. Carro financiado, seguro caro ou consumo ruim empurram para cima; carro quitado, GNV ou seguro mais barato puxam para baixo. O detalhamento de cada item está no guia de <a href="/blog/custo-por-km-rodado-uber-99">custo por km rodado</a>, e o seu número exato sai em dois minutos na <a href="/calculadoras/custo-km">calculadora de custo por km</a>.</p>

<h2>Quanto sobra: três cenários de lucro</h2>

<p>Com o custo fixado em cerca de R$ ${brl(CUSTO_MES, 0)} por mês, o lucro depende de quanto você fatura por km rodado. Abaixo, três hipóteses para os mesmos ${brl(KM_MES, 0)} km e ${HORAS_MES} horas online (10 horas por dia, 25 dias):</p>

<table>
  <thead>
    <tr><th>Cenário</th><th>Faturamento por km rodado</th><th>Faturamento no mês</th><th>Lucro no mês</th><th>Lucro por hora</th></tr>
  </thead>
  <tbody>
    <tr><td>Aceita quase tudo</td><td>R$ 1,40</td><td>R$ ${brl(1.4 * KM_MES, 0)}</td><td>R$ ${brl(lucroMes(1.4), 0)}</td><td>R$ ${brl(lucroMes(1.4) / HORAS_MES)}</td></tr>
    <tr><td>Filtra corridas ruins</td><td>R$ 1,70</td><td>R$ ${brl(1.7 * KM_MES, 0)}</td><td>R$ ${brl(lucroMes(1.7), 0)}</td><td>R$ ${brl(lucroMes(1.7) / HORAS_MES)}</td></tr>
    <tr><td>Estratégico (picos e dinâmico)</td><td>R$ 2,00</td><td>R$ ${brl(2 * KM_MES, 0)}</td><td>R$ ${brl(lucroMes(2), 0)}</td><td>R$ ${brl(lucroMes(2) / HORAS_MES)}</td></tr>
  </tbody>
</table>

<p>Repare que o carro, os km e as horas são idênticos nos três cenários. O que muda é <strong>quais corridas o motorista aceita</strong>. Um aumento de R$ 0,30 por km no faturamento vira R$ ${brl(0.3 * KM_MES, 0)} a mais de lucro por mês, porque o custo não muda. É por isso que motoristas com a mesma jornada relatam resultados tão diferentes.</p>

<p>Para comparação, o salário mínimo de 2026 é de R$ ${brl(SALARIO_MINIMO, 0)}, o que equivale a cerca de R$ ${brl(SALARIO_MINIMO / 220)} por hora numa jornada de 220 horas mensais, e o empregado ainda recebe férias, 13º e FGTS. Se o seu lucro por hora fica perto desse valor, o app está pagando menos que um emprego formal.</p>

<h2>Impostos: MEI, limite de faturamento e Imposto de Renda</h2>

<h3>MEI: DAS e limite de faturamento</h3>
<p>A maioria dos motoristas formaliza a atividade como MEI, no CNAE 4923-0/01 (transporte de passageiros). Pelos valores de 2026, o DAS do motorista é de <strong>R$ ${brl(DAS)} por mês</strong>: R$ 81,05 de INSS (5% do salário mínimo) mais R$ 5 de ISS. Com isso você tem direito a aposentadoria por idade, auxílio-doença e salário-maternidade, desde que cumpra as carências.</p>

<p>O ponto de atenção é o limite: <strong>R$ ${brl(MEI_LIMITE_ANUAL, 0)} por ano em 2026</strong>, ou R$ ${brl(MEI_LIMITE_ANUAL / 12, 0)} por mês em média. Nos cenários acima, um faturamento de R$ ${brl(1.7 * KM_MES, 0)} ou R$ ${brl(2 * KM_MES, 0)} por mês passaria desse limite em um ano completo. A Lei Complementar 238/2026 eleva o teto para R$ ${brl(MEI_LIMITE_ANUAL_2027, 0)} em 2027, o que acomoda boa parte dos motoristas em tempo integral. Como existe discussão sobre qual valor conta como receita do MEI (o repassado pela plataforma ou o pago pelo passageiro), vale confirmar com um contador antes de tomar decisões.</p>

<h3>Imposto de Renda</h3>
<p>Para o MEI de transporte de passageiros, a parte do lucro que pode ser recebida como isenta na pessoa física é de <strong>16% da receita bruta</strong> (percentual de presunção). O lucro que passar disso, descontadas as despesas comprovadas, entra como rendimento tributável. Quem trabalha como autônomo sem MEI declara pelo carnê-leão, e a base tributável do transporte de passageiros é de <strong>60% do valor bruto recebido</strong>.</p>

<p>A Lei 15.270/2025 criou, a partir de 2026, uma redução que zera o imposto para rendimentos tributáveis de até R$ 5.000 por mês. Na prática, muitos motoristas com lucro moderado deixam de pagar IR, mas continuam obrigados a declarar se se enquadrarem nas regras de obrigatoriedade. Detalhamos isso no guia de <a href="/blog/ipva-motorista-app-como-funciona">IPVA, MEI e impostos do motorista de app</a>.</p>

<h2>Vale a pena ser motorista de Uber?</h2>

<h3>O que pesa a favor</h3>
<ul>
  <li><strong>Flexibilidade:</strong> você escolhe dias e horários, o que é valioso para quem estuda, cuida de filhos ou complementa outra renda.</li>
  <li><strong>Entrada rápida:</strong> com CNH com observação EAR, carro dentro dos requisitos e cadastro aprovado, dá para começar em poucos dias.</li>
  <li><strong>Dinheiro rápido:</strong> as plataformas permitem saques frequentes, útil para quem precisa de caixa imediato.</li>
  <li><strong>Resultado proporcional à estratégia:</strong> como mostram os cenários, escolher bem as corridas muda a renda mais do que rodar mais horas.</li>
</ul>

<h3>O que pesa contra</h3>
<ul>
  <li><strong>Custos invisíveis:</strong> depreciação e manutenção não saem do bolso todo dia, mas chegam, e normalmente de uma vez (pneus, embreagem, troca de carro).</li>
  <li><strong>Sem rede de proteção trabalhista:</strong> não há férias remuneradas, 13º ou FGTS. Se o carro quebra, a renda para.</li>
  <li><strong>Desgaste físico:</strong> 10 horas diárias ao volante cobram em sono, coluna e alimentação.</li>
  <li><strong>Regras que mudam:</strong> taxas, modelos de cobrança e incentivos mudam com frequência. Em 2026, por exemplo, a Uber testou o "Passe para Motoristas" (taxa fixa no lugar da porcentagem), que foi suspenso pelo TRT da Bahia e depois restabelecido por decisão do STJ em novembro. A 99 oferece passes "Taxa Zero". Comparamos os modelos em <a href="/blog/uber-ou-99-qual-paga-mais">Uber ou 99: qual paga mais</a>.</li>
</ul>

<h3>Para quem costuma compensar</h3>
<p>Pelas contas acima, a atividade tende a compensar para quem: (1) tem carro quitado ou com custo baixo, (2) roda em cidade com demanda nos horários em que pode trabalhar, (3) conhece o próprio custo por km e recusa corridas abaixo dele e (4) separa todo mês uma reserva para manutenção e troca do carro. Para quem financia um carro caro só para rodar e aceita qualquer corrida, o lucro por hora pode ficar abaixo do que se ganharia num emprego formal.</p>

<h2>Cinco formas de ganhar mais sem rodar mais</h2>
<ol>
  <li><strong>Defina um piso por km:</strong> com custo de R$ ${brl(CUSTO_KM)}/km, aceitar corridas que pagam menos de R$ 1,50 por km total (incluindo o deslocamento) deixa pouca margem para o seu tempo. Veja <a href="/blog/como-calcular-lucro-real-corrida-uber">como saber se uma corrida dá lucro</a>.</li>
  <li><strong>Cuidado com corridas curtas longe:</strong> 4 km de deslocamento para 2 km de corrida raramente fecham a conta. Analisamos isso em <a href="/blog/corrida-curta-uber-vale-a-pena">corrida curta vale a pena?</a></li>
  <li><strong>Escolha o combustível pelo custo por km:</strong> na média nacional da ANP de ${MES}, o etanol custa ${brl(RATIO * 100, 0)}% do preço da gasolina, mas a relação muda bastante de estado para estado. Veja <a href="/blog/gasolina-ou-etanol-motorista-app">gasolina ou etanol para app</a>.</li>
  <li><strong>Trabalhe nos picos:</strong> manhã cedo, fim de tarde e noites de sexta e sábado concentram dinâmico e menos tempo parado.</li>
  <li><strong>Registre tudo:</strong> anote faturamento, km e horas de cada dia. Sem esse registro, os cenários acima são só hipóteses.</li>
</ol>

<h2>Como descobrir o seu ganho real</h2>
<p>O caminho mais curto é: calcule seu custo por km na <a href="/calculadoras/custo-km">calculadora de custo por km</a>, avalie as ofertas no <a href="/calculadoras/vale-a-pena-corrida">simulador que mostra se a corrida vale a pena</a> e registre o fechamento de cada dia no <a href="/diario">diário do motorista</a>, que é gratuito e calcula lucro, ganho por hora e progresso da meta diária. Em duas semanas você terá o seu próprio "quanto ganha", que vale mais que qualquer média.</p>

<h2>Perguntas frequentes</h2>

<h3>Quanto ganha um motorista de Uber por mês?</h3>
<p>Não há média oficial. Na nossa simulação com ${brl(KM_MES, 0)} km e ${HORAS_MES} horas por mês, o faturamento vai de R$ ${brl(1.4 * KM_MES, 0)} a R$ ${brl(2 * KM_MES, 0)}, e o lucro, de cerca de R$ ${brl(lucroMes(1.4), 0)} a R$ ${brl(lucroMes(2), 0)}, dependendo de quanto o motorista fatura por km rodado. Seu resultado pode ser bem diferente conforme cidade e carro.</p>

<h3>Quanto ganha um motorista de Uber por hora?</h3>
<p>No cenário-base, o lucro líquido por hora vai de R$ ${brl(lucroMes(1.4) / HORAS_MES)} a R$ ${brl(lucroMes(2) / HORAS_MES)}. Conte todas as horas online, inclusive o tempo parado esperando chamadas, senão o número fica inflado.</p>

<h3>Preciso ser MEI para rodar de Uber?</h3>
<p>Não é obrigatório, mas o MEI dá cobertura do INSS por R$ ${brl(DAS)} por mês (valor de 2026). Fique atento ao limite anual de R$ ${brl(MEI_LIMITE_ANUAL, 0)} em 2026 (R$ ${brl(MEI_LIMITE_ANUAL_2027, 0)} a partir de 2027).</p>

<h3>Vale a pena alugar carro para rodar de app?</h3>
<p>Depende do valor do aluguel. Some o aluguel semanal ao combustível e divida pelos km da semana: se o custo por km passar de R$ 1,30 e você faturar R$ 1,70, a margem fica estreita. Faça a conta antes de assinar.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_ANP}
  ${FONTE_MEI}
  ${FONTE_RFB}
  ${FONTE_UBER}
</ul>
`,
  },
  {
    slug: 'custo-por-km-rodado-uber-99',
    title: 'Custo por km rodado: como calcular para Uber e 99 (com exemplo completo)',
    description:
      'Fórmula do custo por km rodado para motorista de Uber e 99: combustível, manutenção, depreciação, seguro, IPVA e MEI. Exemplo completo, tabela e erros comuns.',
    keywords: [
      'custo por km',
      'custo por km rodado',
      'calcular custo km',
      'custo km uber',
      'custo quilômetro rodado',
    ],
    date: '2026-03-08',
    updated: '2026-12-03',
    content: `
<p>O <strong>custo por km rodado</strong> é o número mais importante para quem dirige por aplicativo. Ele responde, em centavos, quanto o seu carro consome de dinheiro a cada quilômetro, contando não só o combustível, mas também o desgaste, a desvalorização e os custos fixos que chegam uma vez por ano. Sem ele, não dá para saber se uma corrida de R$ 15 por 12 km é lucro ou prejuízo.</p>

<p>Neste guia você vai ver a fórmula, cada componente com exemplos numéricos, três perfis de carro lado a lado e os erros que mais distorcem a conta. No final, mostramos como usar o número no dia a dia.</p>

<h2>A fórmula do custo por km</h2>

<p>A conta é simples quando separada em duas partes:</p>

<p><strong>Custo por km = custo variável por km + (custos fixos do mês ÷ km rodados no mês)</strong></p>

<ul>
  <li><strong>Custo variável</strong> é o que cresce a cada km: combustível e manutenção (pneus, óleo, freios).</li>
  <li><strong>Custo fixo</strong> é o que você paga rodando ou não: seguro, IPVA, licenciamento, DAS do MEI, parcela do financiamento ou aluguel. A depreciação fica no meio: parte é tempo, parte é quilometragem.</li>
</ul>

<p>A consequência prática é importante: <strong>quanto mais você roda, menor fica o peso dos custos fixos por km</strong>. Um seguro de R$ 450 por mês pesa R$ 0,09/km para quem roda 5.000 km, mas R$ 0,22/km para quem roda 2.000 km. Por isso, quem dirige meio período precisa de um piso por km mais alto que quem roda em tempo integral.</p>

<h2>Os componentes, um a um</h2>

<h3>1. Combustível</h3>
<p>Divida o preço do litro pelo consumo real do carro em uso de aplicativo (que costuma ser pior que o do manual, por causa do trânsito e do ar-condicionado). Com a média nacional da ANP de ${MES}, um carro que faz ${CONS_GAS} km/l com gasolina a R$ ${brl(GAS)} gasta <strong>R$ ${brl(KM_GAS)} por km</strong>. Com etanol a R$ ${brl(ETA)} e ${brl(CONS_ETA, 1)} km/l, o custo é de <strong>R$ ${brl(KM_ETA)} por km</strong>. Para preços da sua cidade, consulte o <a href="/preco-combustivel">preço médio do combustível por estado</a>.</p>

<h3>2. Manutenção</h3>
<p>Some o que você gasta por ano com óleo, filtros, pneus, pastilhas, alinhamento, suspensão e imprevistos, e divida pelos km do ano. Para carros populares em uso intenso, a faixa realista fica em torno de <strong>R$ 0,06 a R$ 0,10 por km</strong>. O guia de <a href="/blog/manutencao-carro-uber-custos-cuidados">manutenção do carro para Uber</a> traz o calendário de trocas e a conta item por item.</p>

<h3>3. Depreciação</h3>
<p>Um ponto de partida razoável é estimar perda de 10% do valor do carro por ano, mais um desconto extra pela quilometragem alta, já que um carro de app chega a rodar 60.000 km por ano, quatro vezes o uso de um carro particular. Para um carro de R$ 75.000, isso dá algo como R$ 775 por mês, ou cerca de <strong>R$ 0,15 por km</strong> a 5.000 km/mês. Detalhes em <a href="/blog/depreciacao-carro-uber-quanto-perde">depreciação do carro no Uber</a>.</p>

<h3>4. Seguro</h3>
<p>Apólices que cobrem uso em aplicativo custam mais que o seguro comum. Uma faixa típica é de R$ 350 a R$ 700 por mês, dependendo do perfil, da cidade e do carro. Dividido por 5.000 km, fica entre <strong>R$ 0,07 e R$ 0,14 por km</strong>. Confira se a sua apólice realmente cobre o uso comercial: muitas recusam sinistro se o uso em app não foi declarado.</p>

<h3>5. IPVA e licenciamento</h3>
<p>A alíquota varia de 1% a 4% do valor venal, conforme o estado e o combustível. Em São Paulo, carros flex pagam 4%: R$ 3.000 por ano para um carro de R$ 75.000, ou R$ 250 por mês. Somando o licenciamento, cerca de <strong>R$ 0,05 por km</strong>. O post sobre <a href="/blog/ipva-motorista-app-como-funciona">IPVA para motorista de app</a> mostra o cálculo por estado.</p>

<h3>6. MEI e outros</h3>
<p>O DAS do MEI motorista custa R$ ${brl(DAS)} por mês pelos valores de 2026, cerca de R$ 0,02 por km. Some também lavagens, plano de celular, suporte e água para passageiros: mais uns R$ 0,04 por km.</p>

<h2>Exemplo completo: três perfis de carro</h2>

<p>Para mostrar como o resultado muda, comparamos três motoristas que rodam ${brl(KM_MES, 0)} km por mês. Os preços de combustível são as médias ANP de ${MES}; os demais valores são estimativas típicas.</p>

<table>
  <thead>
    <tr><th>Item (R$/km)</th><th>Popular flex quitado</th><th>Sedã financiado</th><th>Popular com GNV</th></tr>
  </thead>
  <tbody>
    <tr><td>Combustível</td><td>${brl(KM_FLEX)} (${FLEX_NOME})</td><td>${brl(GAS / 10)} (gasolina, 10 km/l)</td><td>${brl(KM_GNV)} (GNV, ${CONS_GNV} km/m³)</td></tr>
    <tr><td>Manutenção</td><td>0,08</td><td>0,10</td><td>0,09</td></tr>
    <tr><td>Depreciação</td><td>0,15</td><td>0,22</td><td>0,15</td></tr>
    <tr><td>Seguro</td><td>0,09</td><td>0,13</td><td>0,09</td></tr>
    <tr><td>IPVA + licenciamento</td><td>0,05</td><td>0,08</td><td>0,04</td></tr>
    <tr><td>Financiamento</td><td>—</td><td>0,30 (parcela de R$ 1.500)</td><td>0,04 (kit de R$ 6.000 em 30 meses)</td></tr>
    <tr><td>MEI + outros</td><td>0,06</td><td>0,06</td><td>0,06</td></tr>
    <tr><td><strong>Total por km</strong></td><td><strong>${brl(KM_FLEX + 0.43)}</strong></td><td><strong>${brl(GAS / 10 + 0.89)}</strong></td><td><strong>${brl(KM_GNV + 0.47)}</strong></td></tr>
  </tbody>
</table>

<p>Observação: a parcela do financiamento não é, contabilmente, um custo do carro (é pagamento de dívida), mas para o fluxo de caixa do motorista ela sai do faturamento todo mês. Se você financia, inclua os juros e a parcela na conta, ou o lucro aparente será maior que o dinheiro que sobra de verdade.</p>

<p>A diferença entre o primeiro e o segundo perfil é de R$ ${brl(GAS / 10 + 0.89 - KM_FLEX - 0.43)} por km. Em 5.000 km, são R$ ${brl((GAS / 10 + 0.89 - KM_FLEX - 0.43) * KM_MES, 0)} por mês. Esse é o motivo pelo qual o mesmo valor de corrida é ótimo para um motorista e ruim para outro.</p>

<h2>Erros comuns que distorcem o custo por km</h2>
<ul>
  <li><strong>Usar o consumo do manual:</strong> na cidade, com ar-condicionado e trânsito, o consumo real costuma ser bem pior. Meça no tanque cheio.</li>
  <li><strong>Esquecer a depreciação:</strong> ela não sai do bolso todo mês, mas aparece quando você troca de carro.</li>
  <li><strong>Dividir pelos km pagos:</strong> o divisor é o km total do hodômetro, incluindo deslocamentos e trechos vazios.</li>
  <li><strong>Não atualizar:</strong> combustível muda todo mês. Refaça a conta quando o preço na bomba mudar de forma relevante.</li>
</ul>

<h2>Como usar o custo por km no dia a dia</h2>
<p>Com o número em mãos, multiplique-o pelos km totais de cada oferta (deslocamento + corrida) e compare com o valor oferecido. É o que faz o <a href="/calculadoras/vale-a-pena-corrida">simulador que avalia se a corrida vale a pena</a>. No fim do dia, registre faturamento, km e horas no <a href="/diario">diário do motorista</a> para acompanhar se o lucro real bate com a meta. Para ver o impacto disso na renda mensal, leia <a href="/blog/quanto-ganha-motorista-uber">quanto ganha um motorista de Uber</a>.</p>

<p>Calcule o seu número exato na <a href="/calculadoras/custo-km">calculadora de custo por km</a>: ela já traz os preços médios de combustível do seu estado e valores sugeridos para os demais itens.</p>

<h2>Perguntas frequentes</h2>

<h3>Qual é um custo por km normal para carro de aplicativo?</h3>
<p>Em simulações com carros populares, o custo total costuma ficar entre R$ 0,85 e R$ 1,25 por km. Abaixo disso, geralmente há algum item esquecido; acima, vale revisar seguro, consumo e financiamento.</p>

<h3>Devo incluir a parcela do carro no custo por km?</h3>
<p>Para decidir quais corridas aceitar, sim: é dinheiro que precisa sair do faturamento. Só não some parcela e depreciação integral como se fossem custos independentes sem pensar no valor que o carro terá ao fim do financiamento.</p>

<h3>Com que frequência devo recalcular?</h3>
<p>Pelo menos uma vez por mês, quando a ANP atualiza os preços médios, e sempre que mudar de carro, de seguro ou de jornada.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_ANP}
  ${FONTE_MEI}
  ${FONTE_FIPE}
</ul>
`,
  },
  {
    slug: 'gasolina-ou-etanol-motorista-app',
    title: 'Gasolina ou etanol: qual compensa para motorista de app? Regra dos 70% e conta por km',
    description:
      'Gasolina ou etanol para Uber e 99: regra dos 70%, como descobrir a sua proporção real, custo por km de cada combustível, tabela por estado com preços da ANP e economia no mês.',
    keywords: [
      'gasolina ou etanol',
      'etanol vale a pena',
      '70% gasolina',
      'etanol ou gasolina uber',
      'combustível motorista app',
    ],
    date: '2026-03-04',
    updated: '2026-12-03',
    content: `
<p>Para quem roda 4.000 ou 5.000 km por mês, escolher entre <strong>gasolina ou etanol</strong> não é detalhe: o combustível é o maior custo variável do motorista de app, e uma escolha errada pode custar algumas centenas de reais por mês. A boa notícia é que a decisão é pura matemática. Neste guia você aprende a regra dos 70%, por que ela nem sempre acerta, como calcular a proporção do seu carro e como fica a conta com os preços atuais em vários estados.</p>

<h2>A regra dos 70%</h2>

<p>A regra clássica diz: <strong>se o preço do etanol for até 70% do preço da gasolina, o etanol compensa</strong>. Acima disso, a gasolina sai mais barata por km.</p>

<p>Com as médias nacionais da ANP de ${MES}, a gasolina custa R$ ${brl(GAS)} e o etanol, R$ ${brl(ETA)}. A proporção é de <strong>${brl(RATIO * 100, 1)}%</strong>, ${RATIO <= 0.7 ? 'abaixo dos 70%: pela regra, o etanol compensa na média do país' : 'acima dos 70%: pela regra, a gasolina compensa na média do país'}. Mas média nacional não abastece carro de ninguém: o que importa é o preço no posto onde você abastece.</p>

<h2>Por que 70%?</h2>

<p>O etanol tem menos energia por litro que a gasolina vendida no Brasil (que já leva etanol anidro na mistura). Na prática, a maioria dos carros flex roda cerca de 30% menos com um litro de etanol. Se o carro faz 11 km/l com gasolina, deve fazer perto de 7,7 km/l com etanol. Para empatar no custo por km, o litro de etanol precisa custar proporcionalmente menos: 70% do preço da gasolina.</p>

<h2>A sua proporção real pode ser diferente</h2>

<p>Os 70% são uma média. Há carros com motores mais otimizados para etanol em que a proporção chega perto de 72% a 75%, e outros em que fica abaixo de 70%. O teste é simples e vale a pena para quem roda muito:</p>

<ol>
  <li>Encha o tanque com gasolina e zere o hodômetro parcial.</li>
  <li>Rode normalmente, com seu padrão de corridas, até perto da reserva.</li>
  <li>Encha de novo e divida os km rodados pelos litros colocados: esse é o consumo com gasolina.</li>
  <li>Esvazie o tanque rodando e repita o processo com etanol (o primeiro tanque após a troca ainda tem mistura; descarte essa medição).</li>
  <li>Divida o consumo com etanol pelo consumo com gasolina. Se der 0,72, o etanol compensa sempre que custar até 72% da gasolina.</li>
</ol>

<h2>Compare pelo custo por km</h2>

<p>A forma mais direta de decidir é calcular quanto cada combustível custa por km, usando o consumo real do seu carro:</p>

<p><strong>Custo por km = preço do litro ÷ km por litro</strong></p>

<table>
  <thead>
    <tr><th>Combustível</th><th>Preço (média ANP, ${MES})</th><th>Consumo</th><th>Custo por km</th><th>Em ${brl(KM_MES, 0)} km/mês</th></tr>
  </thead>
  <tbody>
    <tr><td>Gasolina</td><td>R$ ${brl(GAS)}</td><td>${CONS_GAS} km/l</td><td>R$ ${brl(KM_GAS)}</td><td>R$ ${brl(KM_GAS * KM_MES, 0)}</td></tr>
    <tr><td>Etanol</td><td>R$ ${brl(ETA)}</td><td>${brl(CONS_ETA, 1)} km/l</td><td>R$ ${brl(KM_ETA)}</td><td>R$ ${brl(KM_ETA * KM_MES, 0)}</td></tr>
    <tr><td>GNV</td><td>R$ ${brl(GNV)}/m³</td><td>${CONS_GNV} km/m³</td><td>R$ ${brl(KM_GNV)}</td><td>R$ ${brl(KM_GNV * KM_MES, 0)}</td></tr>
  </tbody>
</table>

<p>Nesse exemplo, a diferença entre gasolina e etanol é de R$ ${brl(Math.abs(KM_GAS - KM_ETA), 3)} por km, ou cerca de <strong>R$ ${brl(Math.abs(KM_GAS - KM_ETA) * KM_MES, 0)} por mês</strong> a favor ${KM_ETA <= KM_GAS ? 'do etanol' : 'da gasolina'}. Parece pouco por km, mas em um ano soma R$ ${brl(Math.abs(KM_GAS - KM_ETA) * KM_MES * 12, 0)}.</p>

<h2>Gasolina ou etanol em cada estado</h2>

<p>A relação entre os preços muda muito pelo país. Estados produtores de cana costumam ter etanol mais barato; no Norte e em parte do Nordeste, a gasolina às vezes vence. A tabela usa as médias estaduais da ANP de ${MES} e a regra dos 70% (entre 70% e 73% consideramos empate técnico, porque depende do carro):</p>

<table>
  <thead>
    <tr><th>Estado</th><th>Gasolina</th><th>Etanol</th><th>Etanol ÷ gasolina</th><th>Tende a compensar</th></tr>
  </thead>
  <tbody>
    ${linhasEtanol(['BR', 'SP', 'MG', 'GO', 'PR', 'RJ', 'BA', 'RS', 'PE', 'CE'])}
  </tbody>
</table>

<p>Clique no seu estado para ver todos os preços e a variação em relação ao mês anterior, ou veja a lista completa na página de <a href="/preco-combustivel">preço do combustível hoje</a>.</p>

<h2>Exemplo prático: dois motoristas, duas decisões</h2>

<p><strong>Motorista em São Paulo:</strong> gasolina a R$ ${brl(GAS_SP)} e etanol a R$ ${brl(ETA_SP)} (médias de ${MES}). Proporção de ${brl((ETA_SP / GAS_SP) * 100, 0)}%. Com 11 km/l e 7,7 km/l, o custo é de R$ ${brl(GAS_SP / CONS_GAS)} por km na gasolina contra R$ ${brl(ETA_SP / CONS_ETA)} no etanol. Em 5.000 km, a diferença é de R$ ${brl(Math.abs(GAS_SP / CONS_GAS - ETA_SP / CONS_ETA) * KM_MES, 0)} por mês.</p>

<p><strong>Motorista no Ceará:</strong> gasolina a R$ ${brl(GAS_CE)} e etanol a R$ ${brl(ETA_CE)}. Proporção de ${brl((ETA_CE / GAS_CE) * 100, 0)}%. Com os mesmos consumos, o custo é de R$ ${brl(GAS_CE / CONS_GAS)} por km na gasolina e R$ ${brl(ETA_CE / CONS_ETA)} no etanol: ${GAS_CE / CONS_GAS <= ETA_CE / CONS_ETA ? 'a gasolina sai mais barata' : 'o etanol sai mais barato'}, por R$ ${brl(Math.abs(GAS_CE / CONS_GAS - ETA_CE / CONS_ETA) * KM_MES, 0)} por mês.</p>

<p>Mesma regra, conclusões opostas. É por isso que a decisão deve ser revista sempre que os preços mudam.</p>

<h2>Outros fatores além do preço</h2>
<ul>
  <li><strong>Partida a frio:</strong> carros flex modernos não têm problema, mas em regiões frias o etanol pode exigir alguns segundos a mais de aquecimento.</li>
  <li><strong>Autonomia:</strong> com etanol você abastece com mais frequência. Para quem roda 200 km por dia, isso pode significar uma parada a mais por dia.</li>
  <li><strong>Desempenho:</strong> muitos carros rendem um pouco mais de potência com etanol, o que ajuda em subidas com o carro cheio.</li>
  <li><strong>Qualidade:</strong> abasteça em postos de confiança. Combustível adulterado aumenta o consumo e pode danificar bicos e bomba.</li>
</ul>

<h2>E o GNV?</h2>

<p>Na tabela acima, o GNV aparece com o menor custo por km, mas exige um kit que custa alguns milhares de reais, ocupa o porta-malas e depende de postos na sua região. Fizemos a conta de retorno no guia <a href="/blog/gnv-uber-vale-a-pena-converter">GNV para Uber: vale a pena converter?</a></p>

<h2>Dicas para gastar menos combustível</h2>
<ul>
  <li><strong>Calibre os pneus toda semana:</strong> pneu murcho aumenta o consumo e o desgaste.</li>
  <li><strong>Evite arrancadas fortes:</strong> acelerar suave nos semáforos faz diferença no fim do mês.</li>
  <li><strong>Reduza o tempo parado com motor ligado:</strong> espere chamadas em pontos estratégicos em vez de circular sem destino.</li>
  <li><strong>Faça a manutenção em dia:</strong> filtro de ar sujo e velas gastas aumentam o consumo.</li>
</ul>

<h2>Coloque o combustível na conta completa</h2>
<p>Combustível é só metade do custo de rodar. Some manutenção, depreciação, seguro e IPVA na <a href="/calculadoras/custo-km">calculadora de custo por km</a>, que já usa os preços médios do seu estado. Com o custo total, o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> mostra se cada oferta dá lucro, e o <a href="/diario">diário do motorista</a> registra o gasto com combustível de cada dia para você comparar os meses. Veja também o guia de <a href="/blog/custo-por-km-rodado-uber-99">custo por km rodado</a>.</p>

<h2>Perguntas frequentes</h2>

<h3>Etanol estraga o motor do carro flex?</h3>
<p>Não. Carros flex são projetados para rodar com qualquer proporção de gasolina e etanol. O cuidado é seguir o plano de manutenção do fabricante.</p>

<h3>Posso misturar gasolina e etanol no tanque?</h3>
<p>Pode. O custo por km da mistura fica entre os dois. O que não faz sentido é misturar achando que melhora o rendimento: o consumo será proporcional à mistura.</p>

<h3>Com que frequência devo refazer a conta?</h3>
<p>Sempre que o preço no seu posto mudar de forma relevante. A ANP publica médias semanais e mensais; nossa página de preços é atualizada com os dados mensais.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_ANP}
</ul>
`,
  },
  {
    slug: 'como-calcular-lucro-real-corrida-uber',
    title: 'Como saber se uma corrida dá lucro: passo a passo com exemplos',
    description:
      'Passo a passo para saber se uma corrida de Uber ou 99 dá lucro de verdade: custo dos km de deslocamento, lucro por km, lucro por hora e retorno vazio, com três exemplos resolvidos.',
    keywords: [
      'como saber se a corrida dá lucro',
      'lucro por corrida',
      'lucro real corrida',
      'exemplo lucro corrida uber',
      'lucro por hora motorista app',
    ],
    date: '2026-03-02',
    updated: '2026-12-03',
    content: `
<p>O valor que aparece na oferta do Uber ou da 99 não diz se a corrida dá lucro. Ele diz quanto você vai receber. Para saber o que sobra, é preciso descontar o custo de todos os km que você vai rodar, inclusive os que ninguém paga, e olhar quanto tempo a corrida vai tomar. Este tutorial mostra a conta em cinco passos e resolve três exemplos reais de oferta, do jeito que você faria na cabeça entre uma chamada e outra.</p>

<h2>O que você precisa saber antes de começar</h2>

<p>Só um número: o seu <strong>custo por km rodado</strong>, que soma combustível, manutenção, depreciação, seguro, IPVA e impostos. Se você ainda não sabe o seu, calcule na <a href="/calculadoras/custo-km">calculadora de custo por km</a> ou leia o guia <a href="/blog/custo-por-km-rodado-uber-99">como calcular o custo por km rodado</a>. Nos exemplos abaixo usamos o custo do nosso cenário-base, de <strong>R$ ${brl(CUSTO_KM)} por km</strong> (carro popular flex com preços de combustível da ANP de ${MES}).</p>

<h2>Os cinco passos</h2>

<h3>Passo 1: some todos os km</h3>
<p>Km total = deslocamento até o passageiro + distância da corrida. Se a corrida termina num lugar sem demanda, some também a volta vazia que você provavelmente fará. Esse é o passo que mais muda o resultado e o que mais gente esquece.</p>

<h3>Passo 2: calcule o custo da corrida</h3>
<p>Custo = km total × custo por km. Com 12 km e R$ ${brl(CUSTO_KM)}/km, o custo é de R$ ${brl(12 * CUSTO_KM)}.</p>

<h3>Passo 3: tire o lucro</h3>
<p>Lucro = valor que você recebe − custo. Atenção: use o valor que aparece para você (o seu ganho), não o preço pago pelo passageiro.</p>

<h3>Passo 4: veja o lucro por km</h3>
<p>Divida o valor recebido pelos km totais. Esse indicador permite comparar ofertas de tamanhos diferentes. Uma regra prática: se o valor por km total ficar abaixo de 1,5 vez o seu custo por km, a margem para pagar o seu tempo é pequena.</p>

<h3>Passo 5: calcule o lucro por hora</h3>
<p>Some o tempo de deslocamento, espera e corrida, e divida o lucro por esse tempo em horas. É o número que diz se a corrida paga o seu trabalho, não só o carro.</p>

<h2>Três exemplos resolvidos</h2>

<table>
  <thead>
    <tr><th></th><th>A: corrida média</th><th>B: curta e longe</th><th>C: aeroporto</th></tr>
  </thead>
  <tbody>
    <tr><td>Valor recebido</td><td>R$ 18,00</td><td>R$ 9,50</td><td>R$ 42,00</td></tr>
    <tr><td>Deslocamento + corrida</td><td>2 + 10 km</td><td>4 + 3 km</td><td>3 + 28 km (+ 15 km de volta vazia)</td></tr>
    <tr><td>Km total</td><td>12 km</td><td>7 km</td><td>46 km</td></tr>
    <tr><td>Custo (R$ ${brl(CUSTO_KM)}/km)</td><td>R$ ${brl(12 * CUSTO_KM)}</td><td>R$ ${brl(7 * CUSTO_KM)}</td><td>R$ ${brl(46 * CUSTO_KM)}</td></tr>
    <tr><td><strong>Lucro</strong></td><td><strong>R$ ${brl(lucroCorrida(18, 12))}</strong></td><td><strong>R$ ${brl(lucroCorrida(9.5, 7))}</strong></td><td><strong>R$ ${brl(lucroCorrida(42, 46))}</strong></td></tr>
    <tr><td>Valor por km total</td><td>R$ ${brl(18 / 12)}</td><td>R$ ${brl(9.5 / 7)}</td><td>R$ ${brl(42 / 46)}</td></tr>
    <tr><td>Tempo total</td><td>30 min</td><td>22 min</td><td>75 min</td></tr>
    <tr><td><strong>Lucro por hora</strong></td><td><strong>R$ ${brl(lucroCorrida(18, 12) * 2)}</strong></td><td><strong>R$ ${brl((lucroCorrida(9.5, 7) * 60) / 22)}</strong></td><td><strong>R$ ${brl((lucroCorrida(42, 46) * 60) / 75)}</strong></td></tr>
  </tbody>
</table>

<h3>Exemplo A: a corrida "normal"</h3>
<p>R$ 18 por 12 km totais dá R$ ${brl(18 / 12)} por km, cerca de ${brl(18 / 12 / CUSTO_KM, 1)} vezes o custo. Sobram R$ ${brl(lucroCorrida(18, 12))} em meia hora. É uma corrida aceitável, que paga o carro e uma parte razoável do seu tempo.</p>

<h3>Exemplo B: a curta que parece boa</h3>
<p>R$ 9,50 parece razoável para 3 km. Mas o deslocamento de 4 km é maior que a própria corrida. O lucro é de R$ ${brl(lucroCorrida(9.5, 7))}, e o lucro por hora fica em R$ ${brl((lucroCorrida(9.5, 7) * 60) / 22)}. Vale só se você estiver parado há muito tempo ou se o destino tiver alta demanda. Discutimos esse caso em detalhe em <a href="/blog/corrida-curta-uber-vale-a-pena">corrida curta no Uber vale a pena?</a></p>

<h3>Exemplo C: a longa que engana</h3>
<p>R$ 42 chama a atenção. Mas, se o aeroporto fica longe da sua região e não há fila de embarque compensando, a volta vazia de 15 km entra na conta. O valor por km total cai para R$ ${brl(42 / 46)}, ${42 / 46 < CUSTO_KM ? 'abaixo do custo: a corrida dá prejuízo' : 'muito perto do custo'}. Sem a volta vazia (31 km), o lucro seria de R$ ${brl(lucroCorrida(42, 31))}. A decisão depende de você conseguir uma corrida de volta.</p>

<h2>Atalho para decidir em segundos</h2>
<p>Ninguém tem tempo de fazer cinco contas com a oferta piscando na tela. Com a prática, dá para resumir tudo em uma pergunta: <strong>o valor dividido pelos km totais passa do meu piso?</strong> Defina o piso como 1,5 vez o seu custo por km (no cenário-base, cerca de R$ ${brl(1.5 * CUSTO_KM)}) e ajuste conforme o horário: em horários de muita demanda, seja mais exigente; em horário morto, um pouco mais flexível.</p>

<p>Se quiser a conta pronta, o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida do CustoKm</a> faz os cinco passos: você digita (ou envia o print da oferta) e ele mostra lucro, valor por km e lucro por hora. Tudo roda no seu celular, sem enviar dados para servidores.</p>

<h2>Erros que fazem a corrida parecer melhor do que é</h2>
<ul>
  <li><strong>Considerar só o combustível:</strong> o custo de combustível é pouco mais da metade do custo por km. Ignorar depreciação e manutenção infla o lucro.</li>
  <li><strong>Ignorar o deslocamento:</strong> 3 ou 4 km até o passageiro custam o mesmo que 3 ou 4 km com ele.</li>
  <li><strong>Olhar o preço do passageiro:</strong> o que importa é o que chega para você depois da taxa da plataforma. Entenda a diferença em <a href="/blog/quanto-uber-paga-por-km">quanto a Uber e a 99 pagam por km</a>.</li>
  <li><strong>Esquecer o tempo de espera:</strong> espera no embarque e trânsito pesado derrubam o lucro por hora.</li>
</ul>

<h2>Da corrida ao dia: some tudo</h2>
<p>Uma corrida ruim no meio de um dia bom não é o fim do mundo. O que importa é o fechamento. Registre faturamento, km e horas de cada dia no <a href="/diario">diário do motorista</a>, que calcula o lucro real e mostra se você bateu a meta. Se o preço do combustível mudar, atualize o seu custo por km; os valores médios do seu estado estão na página de <a href="/preco-combustivel">preço do combustível</a>.</p>

<h2>Perguntas frequentes</h2>

<h3>Qual o valor mínimo por km para aceitar uma corrida?</h3>
<p>Não existe valor universal: depende do seu custo por km. Uma referência prática é 1,5 vez o seu custo. Com custo de R$ ${brl(CUSTO_KM)}/km, seria cerca de R$ ${brl(1.5 * CUSTO_KM)} por km total.</p>

<h3>Devo contar o tempo parado entre corridas no lucro por hora?</h3>
<p>No fechamento do dia, sim. Na análise de uma corrida isolada, conte deslocamento, espera e viagem.</p>

<h3>Recusar muitas corridas prejudica?</h3>
<p>As plataformas acompanham a taxa de aceitação e podem atrelar benefícios a ela. Consulte as regras atuais no app e pese esse fator com o lucro de cada oferta.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_ANP}
  ${FONTE_UBER}
  ${FONTE_99}
</ul>
`,
  },
  {
    slug: 'ipva-motorista-app-como-funciona',
    title: 'IPVA, MEI e Imposto de Renda do motorista de app: como funciona e como calcular',
    description:
      'Como calcular o IPVA do carro de aplicativo e quanto ele pesa por km, mais DAS do MEI, limite de faturamento e Imposto de Renda do motorista de Uber e 99, com exemplos.',
    keywords: [
      'IPVA uber',
      'IPVA motorista app',
      'imposto motorista aplicativo',
      'MEI uber imposto',
      'imposto de renda motorista uber',
    ],
    date: '2026-02-28',
    updated: '2026-12-03',
    content: `
<p>Impostos são a parte menos visível da conta do motorista de aplicativo. O <strong>IPVA</strong> chega uma vez por ano, o DAS do MEI é pequeno e mensal, e o Imposto de Renda só aparece na declaração. Somados, porém, eles mudam o custo por km e, para quem fatura bem, podem gerar surpresas. Este guia explica como cada um funciona, com contas resolvidas, e mostra onde a regra exige a ajuda de um contador.</p>

<h2>Como o IPVA é calculado</h2>

<p>O IPVA é um imposto estadual. A fórmula é a mesma em todo o país:</p>

<p><strong>IPVA = valor venal do veículo × alíquota do estado</strong></p>

<p>O valor venal normalmente segue a Tabela Fipe do ano anterior, e a alíquota depende do estado e, em vários deles, do tipo de combustível. Carros a gasolina ou flex costumam ter as alíquotas mais altas; alguns estados cobram menos de carros a etanol, GNV ou elétricos.</p>

<h3>Exemplo: carro de R$ 75.000</h3>
<p>Em um estado com alíquota de 4% (caso de São Paulo para carros flex), o IPVA é de R$ 75.000 × 4% = <strong>R$ 3.000 por ano</strong>. Se o estado der desconto de 3% para pagamento em cota única, o valor cai para R$ 2.910. Dividido por 12, o custo mensal fica em torno de R$ 243 a R$ 250.</p>

<h2>Quanto o IPVA pesa no custo por km</h2>

<p>Para quem roda ${brl(KM_MES, 0)} km por mês (60.000 km por ano), o impacto por km de um carro de R$ 75.000 em diferentes alíquotas é:</p>

<table>
  <thead>
    <tr><th>Alíquota</th><th>IPVA anual</th><th>Por mês</th><th>Por km (60.000 km/ano)</th></tr>
  </thead>
  <tbody>
    <tr><td>1,9%</td><td>R$ 1.425</td><td>R$ 119</td><td>R$ 0,024</td></tr>
    <tr><td>2,5%</td><td>R$ 1.875</td><td>R$ 156</td><td>R$ 0,031</td></tr>
    <tr><td>3%</td><td>R$ 2.250</td><td>R$ 188</td><td>R$ 0,038</td></tr>
    <tr><td>3,5%</td><td>R$ 2.625</td><td>R$ 219</td><td>R$ 0,044</td></tr>
    <tr><td>4%</td><td>R$ 3.000</td><td>R$ 250</td><td>R$ 0,050</td></tr>
  </tbody>
</table>

<p>Isoladamente, são poucos centavos. Mas somados ao licenciamento anual, ao seguro e à depreciação, os custos fixos podem passar de R$ 0,30 por km. Quem roda meio período sente mais: com 2.000 km por mês, o mesmo IPVA de 4% pesa R$ 0,125 por km. A <a href="/calculadoras/custo-km">calculadora de custo por km</a> dilui esses valores automaticamente.</p>

<h3>As alíquotas variam: confira a do seu estado</h3>
<p>Estados como São Paulo, Rio de Janeiro e Minas Gerais aplicam 4% a automóveis flex ou a gasolina; outros, como Rio Grande do Sul e Bahia, usam alíquotas menores (3% e 2,5%, respectivamente), e o Paraná reduziu a sua para 1,9% a partir de 2026. As regras mudam por lei estadual e há exceções por combustível e tipo de veículo, então confirme sempre no site da Secretaria da Fazenda do seu estado antes de fechar a conta.</p>

<h3>Motorista de app tem isenção de IPVA?</h3>
<p>Taxistas têm isenção ou redução de IPVA em vários estados. Motoristas de aplicativo, em regra, não têm o mesmo benefício, embora existam projetos de lei sobre o tema em algumas assembleias. Se você ouvir falar de isenção, confira a regra na Sefaz do seu estado antes de deixar de pagar: IPVA atrasado gera multa e impede o licenciamento.</p>

<h2>MEI: o imposto mensal do motorista</h2>

<p>A maioria dos motoristas de app se formaliza como MEI, no CNAE 4923-0/01 (transporte de passageiros). Pelos valores de 2026:</p>

<ul>
  <li><strong>DAS mensal:</strong> R$ ${brl(DAS)} (R$ 81,05 de INSS, que corresponde a 5% do salário mínimo de R$ ${brl(SALARIO_MINIMO, 0)}, mais R$ 5 de ISS).</li>
  <li><strong>Limite de faturamento:</strong> R$ ${brl(MEI_LIMITE_ANUAL, 0)} por ano em 2026, ou R$ ${brl(MEI_LIMITE_ANUAL / 12, 0)} por mês em média. A Lei Complementar 238/2026 eleva o teto para R$ ${brl(MEI_LIMITE_ANUAL_2027, 0)} em 2027.</li>
  <li><strong>Declaração anual (DASN-SIMEI):</strong> entregue até 31 de maio, informando o faturamento do ano anterior.</li>
</ul>

<p>O DAS dá direito a aposentadoria por idade, auxílio por incapacidade e salário-maternidade, cumpridas as carências. Por km, ele pesa cerca de R$ 0,02 para quem roda 5.000 km por mês.</p>

<h3>E se eu passar do limite?</h3>
<p>Quem ultrapassa o limite em até 20% paga a diferença sobre o excesso e é desenquadrado no ano seguinte; acima de 20%, o desenquadramento é retroativo. Nos dois casos, a empresa passa para Microempresa (ME) no Simples Nacional, com alíquotas sobre o faturamento. Existe ainda uma dúvida prática sobre qual valor conta como receita do motorista MEI: o que a plataforma repassa ou o que o passageiro paga. Converse com um contador para entender o enquadramento correto no seu caso.</p>

<h2>Imposto de Renda do motorista de app</h2>

<h3>Se você é MEI</h3>
<p>O lucro do MEI pode ser transferido para a pessoa física com uma parte isenta de IR. Para transporte de passageiros, a parcela isenta presumida é de <strong>16% da receita bruta</strong>. O lucro que passar disso, apurado com receitas e despesas comprovadas, é rendimento tributável na declaração da pessoa física.</p>

<p><strong>Exemplo:</strong> receita anual de R$ 78.000 e despesas comprovadas de R$ 46.000 (combustível, manutenção, seguro). Lucro de R$ 32.000. Parcela isenta: 16% × R$ 78.000 = R$ 12.480. Rendimento tributável: R$ 32.000 − R$ 12.480 = R$ 19.520, cerca de R$ 1.627 por mês, faixa em que não há imposto a pagar. Guardar notas fiscais das despesas é o que permite comprovar esse lucro menor.</p>

<h3>Se você não é MEI (autônomo)</h3>
<p>O autônomo declara os ganhos mensalmente pelo carnê-leão. Para transporte de passageiros, a lei considera tributáveis <strong>60% do valor bruto recebido</strong>. Quem recebe R$ 6.000 em um mês teria base de R$ 3.600 nesse mês.</p>

<h3>A isenção de até R$ 5.000 por mês</h3>
<p>A Lei 15.270/2025 criou, a partir de 2026, uma redução do imposto que zera o IR para quem tem rendimentos tributáveis de até R$ 5.000 por mês, com desconto parcial até R$ 7.350. No exemplo do autônomo acima, a base de R$ 3.600 ficaria sem imposto, se não houver outras rendas. Atenção: estar isento de pagar não dispensa de declarar quando você se enquadra nas regras de obrigatoriedade da Receita.</p>

<h2>Dicas para pagar menos (legalmente)</h2>
<ul>
  <li><strong>IPVA em cota única:</strong> a maioria dos estados dá desconto para pagamento à vista.</li>
  <li><strong>DAS em dia:</strong> atraso gera multa e juros e pode suspender a contagem de tempo para o INSS.</li>
  <li><strong>Guarde comprovantes:</strong> notas de combustível, manutenção e seguro sustentam o lucro declarado.</li>
  <li><strong>Reserve todo mês:</strong> separe 1/12 do IPVA, do seguro e do licenciamento a cada mês para não ser pego de surpresa em janeiro.</li>
</ul>

<h2>Coloque os impostos na sua conta</h2>
<p>IPVA, licenciamento e DAS são custos fixos: eles pesam mais por km quando você roda menos. Inclua todos na <a href="/calculadoras/custo-km">calculadora de custo por km</a> e use o resultado no <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a>. Para acompanhar o faturamento e não estourar o limite do MEI sem perceber, registre os ganhos de cada dia no <a href="/diario">diário do motorista</a>. O combustível, que pesa mais que qualquer imposto, você acompanha na página de <a href="/preco-combustivel">preço do combustível por estado</a>. Para ver os impostos no contexto da renda mensal, leia <a href="/blog/quanto-ganha-motorista-uber">quanto ganha um motorista de Uber</a> e o guia de <a href="/blog/custo-por-km-rodado-uber-99">custo por km rodado</a>.</p>

<h2>Perguntas frequentes</h2>

<h3>Posso parcelar o IPVA?</h3>
<p>Sim, a maioria dos estados permite parcelar em três a cinco vezes, sem desconto. O calendário depende do final da placa.</p>

<h3>O MEI motorista paga ICMS?</h3>
<p>Transporte municipal de passageiros é serviço, sujeito ao ISS (R$ 5 no DAS). O ICMS (R$ 1) aplica-se a transporte intermunicipal ou interestadual.</p>

<h3>Preciso declarar Imposto de Renda se ganho pouco?</h3>
<p>Depende das regras de obrigatoriedade do ano, que consideram rendimentos tributáveis, bens e outras situações. Consulte as regras publicadas pela Receita Federal a cada ano.</p>

<p><em>Este conteúdo é informativo e não substitui a orientação de um contador.</em></p>

<h2>Fontes</h2>
<ul>
  ${FONTE_MEI}
  ${FONTE_RFB}
  ${FONTE_FIPE}
</ul>
`,
  },
  {
    slug: 'manutencao-carro-uber-custos-cuidados',
    title: 'Manutenção do carro para Uber: calendário, custo por km e como economizar',
    description:
      'Plano de manutenção para carro de Uber e 99 que roda 60.000 km por ano: intervalos de troca, custo anual estimado item a item, custo por km e dicas para gastar menos.',
    keywords: [
      'manutenção carro uber',
      'revisão carro motorista app',
      'manutenção preventiva uber',
      'custo manutenção uber',
      'troca óleo uber',
    ],
    date: '2026-02-25',
    updated: '2026-12-03',
    content: `
<p>Um carro particular roda, em média, algo entre 10.000 e 15.000 km por ano. Um carro de aplicativo em tempo integral pode rodar 60.000 km no mesmo período. Isso significa que trocas que o motorista comum faz a cada dois ou três anos acontecem várias vezes por ano para quem dirige no Uber ou na 99. A <strong>manutenção do carro</strong> deixa de ser um evento e vira um custo por km, que precisa entrar na conta de cada corrida.</p>

<p>Este guia traz um calendário de manutenção pensado para uso intenso, uma estimativa de custo anual item a item e as escolhas que mais reduzem esse gasto sem comprometer a segurança.</p>

<h2>Por que o uso em app é "uso severo"</h2>

<p>Os manuais dos fabricantes costumam ter dois planos de manutenção: normal e severo. O severo vale para quem roda muito em trânsito pesado, faz trajetos curtos com o motor ainda frio, fica muito tempo em marcha lenta ou circula em vias com poeira. É exatamente a rotina de um motorista de aplicativo. Na prática, isso encurta intervalos de troca de óleo e filtros e acelera o desgaste de freios, embreagem e suspensão. Sempre confira o plano severo do manual do seu carro: os intervalos abaixo são referências gerais.</p>

<h2>Calendário de manutenção para quem roda 5.000 km por mês</h2>

<table>
  <thead>
    <tr><th>Item</th><th>Intervalo de referência</th><th>Custo por troca (estimativa)</th><th>Vezes por ano (60.000 km)</th><th>Custo anual</th></tr>
  </thead>
  <tbody>
    <tr><td>Óleo e filtro de óleo</td><td>10.000 km (ou o do plano severo)</td><td>R$ 180</td><td>6</td><td>R$ 1.080</td></tr>
    <tr><td>Filtros de ar e de cabine</td><td>10.000 km</td><td>R$ 80</td><td>6</td><td>R$ 480</td></tr>
    <tr><td>Alinhamento e balanceamento</td><td>20.000 km</td><td>R$ 120</td><td>3</td><td>R$ 360</td></tr>
    <tr><td>Jogo de pneus</td><td>50.000 km</td><td>R$ 1.500</td><td>1,2</td><td>R$ 1.800</td></tr>
    <tr><td>Pastilhas de freio dianteiras</td><td>30.000 km</td><td>R$ 200</td><td>2</td><td>R$ 400</td></tr>
    <tr><td>Discos de freio dianteiros</td><td>60.000 km</td><td>R$ 400</td><td>1</td><td>R$ 400</td></tr>
    <tr><td>Fluido de freio</td><td>1 vez por ano</td><td>R$ 100</td><td>1</td><td>R$ 100</td></tr>
    <tr><td>Velas de ignição</td><td>50.000 km</td><td>R$ 120</td><td>1,2</td><td>R$ 144</td></tr>
    <tr><td>Correia dentada (se houver)</td><td>60.000 km</td><td>R$ 600</td><td>1</td><td>R$ 600</td></tr>
    <tr><td>Amortecedores</td><td>100.000 km</td><td>R$ 1.000</td><td>0,6</td><td>R$ 600</td></tr>
    <tr><td><strong>Total preventivo</strong></td><td></td><td></td><td></td><td><strong>R$ 5.964</strong></td></tr>
  </tbody>
</table>

<p>Os preços são estimativas para um carro popular em oficina independente e variam bastante por modelo e região. Use a tabela como modelo e substitua pelos orçamentos que você recebe.</p>

<h2>Quanto isso dá por km</h2>

<p>R$ 5.964 por ano divididos por 60.000 km dão <strong>cerca de R$ 0,10 por km</strong>, ou R$ 497 por mês. Para carros com peças baratas e corrente de comando (sem correia), a conta pode ficar perto de R$ 0,06 a R$ 0,08 por km. Uma faixa realista para o item manutenção, em carros populares, é de <strong>R$ 0,06 a R$ 0,10 por km</strong>.</p>

<p>Além do preventivo, vale reservar algo para o corretivo: embreagem (que dura bem menos no trânsito pesado), bateria, coxins, bieletas e imprevistos. Uma reserva de R$ 100 a R$ 150 por mês, cerca de R$ 0,02 a R$ 0,03 por km, evita que uma embreagem de R$ 1.200 pare o carro e a renda ao mesmo tempo.</p>

<h3>Exemplo: o impacto no lucro de uma corrida</h3>
<p>Numa corrida de 12 km totais (deslocamento + viagem), R$ 0,10 por km significam R$ 1,20 de manutenção. Parece pouco, mas, em 20 corridas por dia, são R$ 24, o que equivale ao lucro inteiro de uma ou duas corridas curtas. Por isso a manutenção precisa estar no seu <a href="/blog/custo-por-km-rodado-uber-99">custo por km rodado</a>, e não ser tratada como um gasto eventual.</p>

<h2>Sinais de que algo precisa de atenção</h2>
<ul>
  <li><strong>Chiado ao frear ou pedal "baixo":</strong> pastilhas no fim ou fluido velho.</li>
  <li><strong>Volante puxando para um lado:</strong> alinhamento ou pneu com pressão errada.</li>
  <li><strong>Pneu com desgaste irregular:</strong> suspensão ou alinhamento com problema, e pneu que vai durar menos.</li>
  <li><strong>Embreagem patinando ou pedal alto:</strong> troca chegando; comece a reservar.</li>
  <li><strong>Batidas secas em buracos:</strong> amortecedores, buchas ou bieletas.</li>
  <li><strong>Consumo subindo sem motivo:</strong> velas, filtro de ar, pneus murchos ou sensores.</li>
</ul>

<h2>Como gastar menos sem descuidar</h2>

<h3>1. Preventiva sempre</h3>
<p>Trocar o óleo no prazo custa algumas centenas de reais por ano. Um motor danificado por óleo vencido pode custar milhares e deixar o carro parado por dias, sem faturamento. A preventiva é sempre a opção mais barata.</p>

<h3>2. Peça três orçamentos</h3>
<p>Oficinas independentes de confiança costumam cobrar menos que concessionárias para os mesmos serviços, especialmente depois do fim da garantia. Compare preços de peça e de mão de obra separadamente.</p>

<h3>3. Pneus calibrados toda semana</h3>
<p>Pressão correta reduz consumo e prolonga a vida dos pneus, que são um dos maiores itens do custo anual. Faça rodízio conforme o manual.</p>

<h3>4. Dirija para o freio durar</h3>
<p>Antecipar frenagens e usar o freio-motor faz pastilhas e discos durarem muito mais. No trânsito urbano, essa é a economia mais fácil de conseguir.</p>

<h3>5. Tenha um fundo de manutenção</h3>
<p>Separe o valor por km todos os dias. Se você rodou 200 km, guarde R$ 20 (a R$ 0,10/km). Quando chegar a troca de pneus ou a correia, o dinheiro já estará lá.</p>

<h2>Manutenção, combustível e o lucro do dia</h2>
<p>Manutenção e combustível são os dois custos que crescem a cada km. Com o preço do combustível do seu estado (veja <a href="/preco-combustivel">preço do combustível hoje</a>) e a sua estimativa de manutenção, a <a href="/calculadoras/custo-km">calculadora de custo por km</a> mostra o custo total do seu carro. A partir daí, o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> diz se cada oferta cobre esses custos, e o <a href="/diario">diário do motorista</a> ajuda a separar a reserva de manutenção no fechamento de cada dia. A desvalorização causada pela quilometragem é outro custo silencioso; veja <a href="/blog/depreciacao-carro-uber-quanto-perde">depreciação do carro no Uber</a>. Se você usa ou pensa em usar GNV, o plano de manutenção muda um pouco: explicamos em <a href="/blog/gnv-uber-vale-a-pena-converter">GNV para Uber</a>.</p>

<h2>Perguntas frequentes</h2>

<h3>Qual óleo usar em carro de aplicativo?</h3>
<p>O especificado no manual do fabricante (viscosidade e norma). Óleos sintéticos costumam permitir intervalos maiores, mas siga o plano de uso severo se ele for mais curto.</p>

<h3>Vale a pena fazer revisão na concessionária?</h3>
<p>Durante a garantia, pode ser necessário para mantê-la. Depois, uma oficina independente de confiança geralmente oferece o mesmo serviço por menos.</p>

<h3>Quanto separar por mês para manutenção?</h3>
<p>Para quem roda 5.000 km por mês, algo entre R$ 300 e R$ 500 no preventivo, mais R$ 100 a R$ 150 de reserva para imprevistos, conforme as estimativas acima.</p>

<h2>Fontes</h2>
<ul>
  <li>Manual do proprietário do seu veículo (plano de manutenção para uso severo)</li>
  ${FONTE_ANP}
  ${FONTE_FIPE}
</ul>
`,
  },
  {
    slug: 'corrida-curta-uber-vale-a-pena',
    title: 'Corrida curta no Uber vale a pena? A matemática da tarifa mínima',
    description:
      'Quando aceitar corridas curtas no Uber e na 99: a conta da tarifa mínima, o peso do deslocamento, lucro por hora em cinco cenários e uma regra prática para decidir em segundos.',
    keywords: [
      'corrida curta uber',
      'aceitar corrida curta',
      'corrida mínima uber',
      'corrida curta vale a pena',
      'recusar corrida uber',
    ],
    date: '2026-02-22',
    updated: '2026-12-03',
    content: `
<p>Toda hora aparece uma: 2 km, valor mínimo, passageiro a alguns quarteirões, ou nem tão perto assim. Aceitar corridas curtas é uma das decisões que mais dividem motoristas de aplicativo. Uns dizem que "corrida curta é dinheiro rápido"; outros recusam todas. A verdade está nos números, e ela depende de três coisas: <strong>quanto você roda até o passageiro, quanto tempo a corrida toma e o que acontece depois que ela termina</strong>.</p>

<h2>Por que corrida curta é um caso especial</h2>

<p>O preço de uma corrida é formado por uma parte fixa (tarifa base) mais valores por km e por minuto, e existe uma <strong>tarifa mínima</strong>: abaixo de certa distância, o passageiro paga sempre o mesmo valor. Isso faz a corrida curta parecer bem paga por km, porque um valor fixo dividido por poucos km dá um número alto. Explicamos a fórmula em <a href="/blog/quanto-uber-paga-por-km">quanto a Uber e a 99 pagam por km</a>.</p>

<p>O problema é que boa parte do custo de uma corrida não depende da distância da viagem. O deslocamento até o passageiro, a espera no embarque e o tempo para conseguir a próxima chamada são praticamente os mesmos numa corrida de 2 km ou de 12 km. Na corrida curta, esses "custos fixos por corrida" pesam muito mais.</p>

<h2>Cinco cenários, lado a lado</h2>

<p>Usamos o custo por km do nosso cenário-base, R$ ${brl(CUSTO_KM)} (carro popular flex, combustível com preços ANP de ${MES}). O tempo inclui deslocamento, espera e viagem.</p>

<table>
  <thead>
    <tr><th>Cenário</th><th>Valor</th><th>Desloc. + corrida</th><th>Tempo</th><th>Lucro</th><th>Lucro por hora</th></tr>
  </thead>
  <tbody>
    <tr><td>1. Curta, passageiro a 3 km</td><td>R$ 8,00</td><td>3 + 2 km</td><td>18 min</td><td>R$ ${brl(lucroCorrida(8, 5))}</td><td>R$ ${brl((lucroCorrida(8, 5) * 60) / 18)}</td></tr>
    <tr><td>2. Curta, passageiro ao lado</td><td>R$ 8,00</td><td>0,5 + 2 km</td><td>10 min</td><td>R$ ${brl(lucroCorrida(8, 2.5))}</td><td>R$ ${brl((lucroCorrida(8, 2.5) * 60) / 10)}</td></tr>
    <tr><td>3. Curta, passageiro a 5 km</td><td>R$ 8,50</td><td>5 + 2,5 km</td><td>24 min</td><td>R$ ${brl(lucroCorrida(8.5, 7.5))}</td><td>R$ ${brl((lucroCorrida(8.5, 7.5) * 60) / 24)}</td></tr>
    <tr><td>4. Curta com dinâmico</td><td>R$ 14,00</td><td>1,5 + 3 km</td><td>14 min</td><td>R$ ${brl(lucroCorrida(14, 4.5))}</td><td>R$ ${brl((lucroCorrida(14, 4.5) * 60) / 14)}</td></tr>
    <tr><td>5. Média (comparação)</td><td>R$ 22,00</td><td>3 + 12 km</td><td>35 min</td><td>R$ ${brl(lucroCorrida(22, 15))}</td><td>R$ ${brl((lucroCorrida(22, 15) * 60) / 35)}</td></tr>
  </tbody>
</table>

<h2>O que os números mostram</h2>

<h3>O deslocamento decide tudo</h3>
<p>Os cenários 1, 2 e 3 têm praticamente o mesmo valor e a mesma distância de viagem. A diferença está no caminho até o passageiro. Com o passageiro ao lado (cenário 2), a corrida curta é uma das melhores da tabela em lucro por hora. Com o passageiro a 5 km (cenário 3), o lucro desaba para R$ ${brl(lucroCorrida(8.5, 7.5))} e a hora rende R$ ${brl((lucroCorrida(8.5, 7.5) * 60) / 24)}.</p>

<h3>O dinâmico muda o jogo</h3>
<p>No cenário 4, o multiplicador eleva o valor sem mudar os km. A corrida curta com dinâmico frequentemente é a melhor oferta do momento, porque você termina rápido e continua na região de alta demanda.</p>

<h3>O que acontece depois importa</h3>
<p>A tabela considera só o tempo da própria corrida. Se, ao terminar, você ficar 15 minutos parado esperando outra chamada, o lucro por hora do cenário 1 cai para cerca de R$ ${brl((lucroCorrida(8, 5) * 60) / 33)}. Já em horário de pico, numa região movimentada, a próxima chamada pode chegar antes de o passageiro fechar a porta.</p>

<h2>Quando a corrida curta não vale a pena</h2>
<ul>
  <li><strong>Deslocamento maior que a corrida:</strong> rodar 4 ou 5 km para levar alguém por 2 km quase sempre é ruim, a menos que o valor tenha dinâmico alto.</li>
  <li><strong>Destino sem demanda:</strong> se a corrida termina numa área residencial afastada, a volta vazia entra na conta.</li>
  <li><strong>Horário morto:</strong> com pouca demanda, o tempo parado depois da corrida derruba o ganho por hora.</li>
  <li><strong>Trânsito travado:</strong> 2 km em 20 minutos de congestionamento pagam pouco pelo seu tempo, mesmo com o componente por minuto.</li>
</ul>

<h2>Quando a corrida curta vale a pena</h2>
<ul>
  <li><strong>Passageiro muito perto:</strong> até 1 km de deslocamento, o custo extra é pequeno.</li>
  <li><strong>Pico em região movimentada:</strong> várias corridas curtas seguidas podem render mais por hora que uma longa.</li>
  <li><strong>Com dinâmico:</strong> o multiplicador incide sobre a corrida inteira, e os km continuam poucos.</li>
  <li><strong>Destino estratégico:</strong> se a corrida te leva para perto de um shopping, rodoviária ou região de alta demanda, ela funciona como um reposicionamento pago.</li>
  <li><strong>Taxa de aceitação:</strong> algumas plataformas vinculam benefícios à aceitação. Confira as regras atuais no app e pese esse fator.</li>
</ul>

<h2>A regra prática para decidir em segundos</h2>
<p>Duas perguntas resolvem a maioria dos casos:</p>
<ol>
  <li><strong>O deslocamento é menor que a corrida?</strong> Se não for, recuse, salvo dinâmico alto.</li>
  <li><strong>O valor dividido pelos km totais passa de 1,5 vez o meu custo por km?</strong> No cenário-base, o piso seria cerca de R$ ${brl(1.5 * CUSTO_KM)} por km total. O cenário 3 dá R$ ${brl(8.5 / 7.5)} por km; o cenário 2, R$ ${brl(8 / 2.5)}.</li>
</ol>

<p>Para ver a conta completa em cada oferta, sem fazer contas de cabeça, use o <a href="/calculadoras/vale-a-pena-corrida">simulador que mostra se a corrida vale a pena</a>: ele considera o deslocamento, o tempo e o seu custo personalizado. O passo a passo da conta está em <a href="/blog/como-calcular-lucro-real-corrida-uber">como saber se uma corrida dá lucro</a>.</p>

<h2>Teste a sua estratégia com dados</h2>
<p>A melhor forma de saber se corridas curtas funcionam na sua cidade é medir. Durante duas semanas, registre no <a href="/diario">diário do motorista</a> o faturamento, os km e as horas de cada dia, e compare dias em que você aceitou mais corridas curtas com dias em que filtrou. Mantenha o seu <a href="/calculadoras/custo-km">custo por km</a> atualizado com o <a href="/preco-combustivel">preço do combustível do seu estado</a>, porque o piso por km muda junto com ele.</p>

<h2>Perguntas frequentes</h2>

<h3>Qual é a tarifa mínima do Uber e da 99?</h3>
<p>Varia por cidade e por categoria, e as plataformas a ajustam periodicamente. Consulte o valor da sua cidade no próprio app ou na página de preços da plataforma.</p>

<h3>Recusar corrida curta prejudica o motorista?</h3>
<p>Recusar é um direito do motorista, mas algumas plataformas usam a taxa de aceitação para programas de benefícios. Leia as regras atuais no app.</p>

<h3>Várias corridas curtas rendem mais que uma longa?</h3>
<p>Podem render, desde que sejam seguidas, com deslocamento curto e pouco tempo parado entre elas, o que costuma acontecer em horários de pico e regiões centrais.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_ANP}
  ${FONTE_UBER}
  ${FONTE_99}
</ul>
`,
  },
  {
    slug: 'gnv-uber-vale-a-pena-converter',
    title: 'GNV para Uber: vale a pena converter o carro? Conta de retorno do kit',
    description:
      'Vale a pena converter o carro de Uber ou 99 para GNV? Custo do kit, economia por km com preços da ANP, tempo de retorno por quilometragem, custos extras e prós e contras.',
    keywords: [
      'gnv uber',
      'conversão gnv vale a pena',
      'gnv motorista app',
      'gás natural uber',
      'converter carro gnv',
    ],
    date: '2026-02-19',
    updated: '2026-12-03',
    content: `
<p>O <strong>GNV (gás natural veicular)</strong> costuma ter o menor custo por km entre os combustíveis disponíveis para carros a combustão. Para quem roda milhares de km por mês, essa diferença vira centenas de reais. Mas a conversão exige investimento inicial, tem custos recorrentes, ocupa o porta-malas e depende de postos na sua região. Este guia faz a conta completa de retorno, com preços da ANP e três níveis de quilometragem, para você decidir com números.</p>

<h2>Quanto custa converter</h2>

<p>O kit GNV instalado em oficina credenciada costuma custar algo entre <strong>R$ 4.500 e R$ 7.500</strong>, conforme a geração do kit, o tamanho do cilindro e o carro. Kits de 5ª geração, indicados para motores flex com injeção eletrônica moderna, ficam na parte de cima da faixa e preservam melhor o desempenho.</p>

<p>Além do kit, considere:</p>
<ul>
  <li><strong>Inspeção de segurança e regularização:</strong> após a instalação, o veículo passa por inspeção em organismo acreditado pelo Inmetro, e a alteração precisa constar no documento do carro (Detran). Muitos estados exigem nova inspeção periódica para o licenciamento.</li>
  <li><strong>Requalificação do cilindro:</strong> o cilindro tem prazo de requalificação periódica definido pela regulamentação.</li>
  <li><strong>Manutenção do kit:</strong> regulagem e troca de filtros do sistema de gás, estimada aqui em R$ 0,015 por km.</li>
</ul>

<p>Para as contas abaixo, consideramos um investimento total de <strong>R$ 6.500</strong> (kit + regularização).</p>

<h2>Economia por km</h2>

<p>Com as médias nacionais da ANP de ${MES} e consumos típicos de um carro popular na cidade:</p>

<table>
  <thead>
    <tr><th>Combustível</th><th>Preço médio</th><th>Consumo</th><th>Custo por km</th></tr>
  </thead>
  <tbody>
    <tr><td>Gasolina</td><td>R$ ${brl(GAS)}/l</td><td>${CONS_GAS} km/l</td><td>R$ ${brl(KM_GAS)}</td></tr>
    <tr><td>Etanol</td><td>R$ ${brl(ETA)}/l</td><td>${brl(CONS_ETA, 1)} km/l</td><td>R$ ${brl(KM_ETA)}</td></tr>
    <tr><td>GNV</td><td>R$ ${brl(GNV)}/m³</td><td>${CONS_GNV} km/m³</td><td>R$ ${brl(KM_GNV)}</td></tr>
  </tbody>
</table>

<p>Comparando com o combustível líquido mais barato do momento (${FLEX_NOME}), o GNV economiza <strong>R$ ${brl(KM_FLEX - KM_GNV)} por km</strong>. Descontando a manutenção extra do kit, a economia líquida fica em R$ ${brl(KM_FLEX - KM_GNV - 0.015)} por km.</p>

<p>Atenção: o GNV não está disponível em todos os estados, e o preço varia muito. No Rio de Janeiro, onde a rede é grande, a média da ANP em ${MES} foi de R$ ${brl(GNV_RJ)}/m³, contra R$ ${brl(GAS_RJ)} da gasolina e R$ ${brl(ETA_RJ)} do etanol. Veja os preços do seu estado na página de <a href="/preco-combustivel">preço do combustível hoje</a> ou direto em <a href="/preco-combustivel/rio-de-janeiro">preço do combustível no Rio de Janeiro</a>.</p>

<h2>Em quanto tempo a conversão se paga</h2>

<table>
  <thead>
    <tr><th>Km por mês</th><th>Economia líquida por mês</th><th>Retorno do investimento (R$ 6.500)</th><th>Economia em 24 meses</th></tr>
  </thead>
  <tbody>
    <tr><td>2.000 km</td><td>R$ ${brl((KM_FLEX - KM_GNV - 0.015) * 2000, 0)}</td><td>${brl(6500 / ((KM_FLEX - KM_GNV - 0.015) * 2000), 1)} meses</td><td>R$ ${brl((KM_FLEX - KM_GNV - 0.015) * 2000 * 24 - 6500, 0)}</td></tr>
    <tr><td>3.500 km</td><td>R$ ${brl((KM_FLEX - KM_GNV - 0.015) * 3500, 0)}</td><td>${brl(6500 / ((KM_FLEX - KM_GNV - 0.015) * 3500), 1)} meses</td><td>R$ ${brl((KM_FLEX - KM_GNV - 0.015) * 3500 * 24 - 6500, 0)}</td></tr>
    <tr><td>5.000 km</td><td>R$ ${brl((KM_FLEX - KM_GNV - 0.015) * 5000, 0)}</td><td>${brl(6500 / ((KM_FLEX - KM_GNV - 0.015) * 5000), 1)} meses</td><td>R$ ${brl((KM_FLEX - KM_GNV - 0.015) * 5000 * 24 - 6500, 0)}</td></tr>
  </tbody>
</table>

<p>A última coluna já desconta o investimento. Ela mostra por que o GNV é popular entre motoristas de tempo integral: com 5.000 km por mês, a conversão costuma se pagar em menos de um ano. Para quem roda pouco, o retorno demora e o risco de vender o carro antes de recuperar o investimento aumenta.</p>

<h3>Exemplo resolvido</h3>
<p>Um motorista roda 5.000 km por mês com ${FLEX_NOME} a R$ ${brl(KM_FLEX)}/km: gasta R$ ${brl(KM_FLEX * 5000, 0)} por mês. Com GNV a R$ ${brl(KM_GNV)}/km, gastaria R$ ${brl(KM_GNV * 5000, 0)}, mais R$ 75 de manutenção do kit. A sobra mensal é de R$ ${brl((KM_FLEX - KM_GNV - 0.015) * 5000, 0)}. Dividindo R$ 6.500 por esse valor, o kit se paga em cerca de ${brl(6500 / ((KM_FLEX - KM_GNV - 0.015) * 5000), 1)} meses. Na prática, some alguns dias de carro parado para instalação e inspeção.</p>

<h2>Vantagens do GNV</h2>
<ul>
  <li><strong>Menor custo por km:</strong> em estados com rede de postos e preço competitivo, a diferença para a gasolina e o etanol é grande.</li>
  <li><strong>Flexibilidade:</strong> o carro continua rodando com gasolina ou etanol quando o gás acaba ou não há posto por perto.</li>
  <li><strong>Previsibilidade:</strong> o preço do GNV costuma oscilar de forma diferente dos combustíveis líquidos, o que pode amortecer altas da gasolina.</li>
</ul>

<h2>Desvantagens e riscos</h2>
<ul>
  <li><strong>Porta-malas menor:</strong> o cilindro ocupa boa parte do espaço, o que pesa em corridas para aeroporto e rodoviária.</li>
  <li><strong>Perda de desempenho:</strong> o carro perde potência rodando no gás, mais perceptível em subidas e com o carro cheio.</li>
  <li><strong>Rede de postos:</strong> em boa parte do país não há GNV ou há poucos postos. Filas em horários de pico também consomem tempo.</li>
  <li><strong>Garantia e revenda:</strong> a instalação pode afetar a garantia de fábrica de alguns componentes, e parte dos compradores evita carros convertidos.</li>
  <li><strong>Instalação malfeita:</strong> use somente oficinas registradas e exija a documentação da inspeção. Kit irregular é risco de segurança e impede o licenciamento.</li>
</ul>

<h2>Para quem vale a pena</h2>
<p>A conversão tende a compensar quando você: roda mais de 3.000 km por mês; tem postos de GNV na sua rota habitual; pretende ficar com o carro e na atividade por pelo menos um a dois anos; e não depende tanto do porta-malas. Se você roda pouco, o melhor caminho costuma ser escolher bem entre gasolina e etanol, como mostramos em <a href="/blog/gasolina-ou-etanol-motorista-app">gasolina ou etanol para motorista de app</a>.</p>

<h2>Faça a conta com os seus números</h2>
<p>Simule o seu carro na <a href="/calculadoras/custo-km">calculadora de custo por km</a> duas vezes: uma com o combustível atual e outra com GNV. A diferença por km, multiplicada pelos seus km mensais, é a sua economia. Com o custo por km novo, o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> mostra quanto o lucro de cada viagem melhora. Para conferir se a economia aparece de verdade, registre os gastos com combustível no <a href="/diario">diário do motorista</a> antes e depois da conversão. E lembre que a conversão afeta outros custos: veja <a href="/blog/manutencao-carro-uber-custos-cuidados">manutenção do carro para Uber</a> e <a href="/blog/depreciacao-carro-uber-quanto-perde">depreciação do carro no Uber</a>.</p>

<h2>Perguntas frequentes</h2>

<h3>GNV estraga o motor?</h3>
<p>Com kit adequado, bem instalado e regulado, o motor funciona normalmente. Problemas costumam vir de instalação irregular ou falta de manutenção do sistema.</p>

<h3>Carro elétrico não seria melhor que GNV?</h3>
<p>O elétrico tem custo de energia por km baixo, principalmente com recarga em casa, mas o investimento é o carro inteiro, não um kit. A comparação depende do preço do carro, da depreciação e de onde você recarrega. Faça as duas simulações na calculadora.</p>

<h3>Posso converter carro financiado?</h3>
<p>Em geral é possível, mas a alteração precisa ser regularizada e pode exigir comunicação ao banco e à seguradora. Confira o contrato antes.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_ANP}
  ${FONTE_INMETRO}
</ul>
`,
  },
  {
    slug: 'depreciacao-carro-uber-quanto-perde',
    title: 'Depreciação do carro no Uber: quanto você perde por km e por mês',
    description:
      'Como calcular a depreciação do carro de Uber e 99: perda por idade e por quilometragem, simulação de 4 anos com 60.000 km por ano, custo por km e como montar um fundo de troca.',
    keywords: [
      'depreciação carro uber',
      'desvalorização carro app',
      'quanto carro desvaloriza uber',
      'depreciação veículo motorista',
      'perda valor carro uber',
    ],
    date: '2026-02-16',
    updated: '2026-12-03',
    content: `
<p>Combustível sai do bolso todo dia, e por isso ninguém esquece dele. A <strong>depreciação do carro</strong> funciona ao contrário: não aparece no extrato, mas está acontecendo a cada km. Ela só vira dinheiro de verdade no dia em que você vende ou troca o carro, e é aí que muitos motoristas de aplicativo descobrem que parte do "lucro" dos últimos anos ficou no veículo. Este guia mostra como estimar essa perda, quanto ela pesa por km e como se preparar para ela.</p>

<h2>Duas forças que derrubam o valor do carro</h2>

<h3>1. A idade</h3>
<p>Todo carro perde valor com o tempo, rodando ou não. A queda é maior nos primeiros anos e desacelera depois. Para seminovos de 1 a 5 anos, uma referência prudente é considerar perda em torno de <strong>10% ao ano</strong>, embora cada modelo tenha sua própria curva. A Tabela Fipe ajuda a ver como o seu modelo se comportou nos últimos anos.</p>

<h3>2. A quilometragem</h3>
<p>Dois carros iguais, do mesmo ano, valem preços diferentes se um tem 40.000 km e o outro, 160.000 km. A Fipe é um preço médio que não considera a quilometragem, mas o mercado considera: lojas e compradores dão desconto para carros muito rodados. Para um motorista de app, que pode rodar 60.000 km por ano, quatro a cinco vezes mais que um carro particular, esse desconto é a parte da depreciação que mais pesa.</p>

<h2>Simulação: o mesmo carro em uso particular e em aplicativo</h2>

<p>Premissas: carro de R$ 75.000; perda de 10% ao ano pela idade; e um desconto adicional estimado de R$ 0,04 por km rodado acima de 15.000 km por ano (uso particular típico). O carro de app roda 60.000 km por ano, ou seja, 45.000 km "extras". Os valores são estimativas para ilustrar o método, não cotações.</p>

<table>
  <thead>
    <tr><th>Ano</th><th>Uso particular (15.000 km/ano)</th><th>Uso em app (60.000 km/ano)</th><th>Perda no ano (app)</th><th>Perda por km (app)</th></tr>
  </thead>
  <tbody>
    <tr><td>Compra</td><td>R$ 75.000</td><td>R$ 75.000</td><td>—</td><td>—</td></tr>
    <tr><td>Fim do 1º ano</td><td>R$ 67.500</td><td>R$ 65.700</td><td>R$ 9.300</td><td>R$ 0,155</td></tr>
    <tr><td>Fim do 2º ano</td><td>R$ 60.750</td><td>R$ 57.150</td><td>R$ 8.550</td><td>R$ 0,143</td></tr>
    <tr><td>Fim do 3º ano</td><td>R$ 54.675</td><td>R$ 49.275</td><td>R$ 7.875</td><td>R$ 0,131</td></tr>
    <tr><td>Fim do 4º ano</td><td>R$ 49.208</td><td>R$ 42.008</td><td>R$ 7.267</td><td>R$ 0,121</td></tr>
  </tbody>
</table>

<p>Em quatro anos, o carro de aplicativo perde cerca de R$ 33.000, contra R$ 25.800 do carro particular. A diferença, de R$ 7.200, é o custo da quilometragem extra. No primeiro ano, a perda equivale a <strong>R$ 775 por mês</strong>, ou R$ 0,155 por km, valor que usamos no nosso <a href="/blog/custo-por-km-rodado-uber-99">cálculo de custo por km</a>.</p>

<h2>Como calcular a depreciação do seu carro</h2>

<h3>Método 1: preço de compra e preço de venda esperado</h3>
<ol>
  <li>Anote quanto o carro vale hoje (Fipe, ajustada pela quilometragem atual).</li>
  <li>Estime por quanto conseguiria vendê-lo quando planeja trocar, considerando a quilometragem que terá até lá. Pesquise anúncios do mesmo modelo, com idade e km parecidos.</li>
  <li>Divida a diferença pelos km que você vai rodar até a troca.</li>
</ol>
<p><strong>Exemplo:</strong> carro vale R$ 75.000 hoje; com 120.000 km daqui a dois anos, você estima vendê-lo por R$ 57.000. Perda de R$ 18.000 em 120.000 km = <strong>R$ 0,15 por km</strong>.</p>

<h3>Método 2: percentual anual mais desconto por km</h3>
<p>Se você não quer pesquisar anúncios, use a regra da simulação: 10% do valor ao ano, dividido pelos km anuais, mais alguns centavos por km pela quilometragem alta. É uma aproximação, mas muito melhor que ignorar a depreciação.</p>

<h2>O que faz o carro perder mais (ou menos) valor</h2>
<ul>
  <li><strong>Modelo e liquidez:</strong> carros populares, com peças baratas e muita procura no mercado de usados, costumam ser mais fáceis de revender.</li>
  <li><strong>Estado de conservação:</strong> pintura, interior e ausência de batidas pesam muito na avaliação.</li>
  <li><strong>Histórico de manutenção:</strong> notas e revisões registradas dão confiança ao comprador. Veja o calendário em <a href="/blog/manutencao-carro-uber-custos-cuidados">manutenção do carro para Uber</a>.</li>
  <li><strong>Modificações:</strong> kits como o GNV podem reduzir o interesse de parte dos compradores; considere isso na conta da <a href="/blog/gnv-uber-vale-a-pena-converter">conversão para GNV</a>.</li>
  <li><strong>Cor e versão:</strong> cores neutras e versões intermediárias costumam vender mais rápido.</li>
</ul>

<h2>Estratégias para reduzir a perda</h2>
<ul>
  <li><strong>Comprar seminovo:</strong> a queda mais forte de valor acontece nos primeiros anos. Um carro de 2 ou 3 anos já passou por parte dela.</li>
  <li><strong>Não pagar caro demais pelo carro:</strong> a depreciação é proporcional ao valor. Um carro de R$ 110.000 perde, em reais, muito mais que um de R$ 70.000, e a corrida paga o mesmo.</li>
  <li><strong>Planejar a troca:</strong> decida com antecedência em que quilometragem você vai vender, para não ser surpreendido por uma manutenção grande pouco antes.</li>
  <li><strong>Montar um fundo de troca:</strong> separe o valor da depreciação por km todos os dias. A R$ 0,15/km, 200 km por dia significam R$ 30 guardados por dia, ou cerca de R$ 750 por mês.</li>
</ul>

<h2>Depreciação no lucro do dia a dia</h2>
<p>Quem não conta a depreciação acha que lucra R$ 750 a mais por mês do que lucra de verdade, e descobre a diferença na hora de trocar de carro. Inclua o valor na <a href="/calculadoras/custo-km">calculadora de custo por km</a>, use o custo total no <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> e acompanhe no <a href="/diario">diário do motorista</a> se o lucro do mês cobre também o fundo de troca. Como o combustível é o outro grande custo por km, mantenha o preço atualizado com a página de <a href="/preco-combustivel">preço do combustível por estado</a>. Para ver o efeito de tudo isso na renda, leia <a href="/blog/quanto-ganha-motorista-uber">quanto ganha um motorista de Uber</a>.</p>

<h2>Perguntas frequentes</h2>

<h3>A Tabela Fipe considera a quilometragem?</h3>
<p>Não. A Fipe é um preço médio por modelo e ano. A quilometragem entra na negociação real, e carros muito rodados costumam ser vendidos abaixo da Fipe.</p>

<h3>Carro alugado tem depreciação?</h3>
<p>Não para você: a locadora embute a depreciação no aluguel. Por isso, no carro alugado, o custo por km é aluguel + combustível + o que o contrato não cobre.</p>

<h3>Vale a pena trocar de carro todo ano?</h3>
<p>Geralmente não, porque cada troca tem custos de negociação e a queda inicial de valor se repete. Para a maioria dos motoristas, trocar a cada dois a quatro anos, com planejamento, equilibra depreciação e manutenção.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_FIPE}
  ${FONTE_ANP}
</ul>
`,
  },
  {
    slug: 'quanto-uber-paga-por-km',
    title: 'Quanto a Uber e a 99 pagam por km? Valores e como calcular',
    description:
      'Quanto a Uber e a 99 cobram e pagam por km: fórmula da tarifa (base + km + minuto × dinâmico), taxa da plataforma, por que varia por cidade e quanto sobra por km depois do seu custo.',
    keywords: [
      'quanto a uber paga por km',
      'quanto o uber cobra por km',
      'preço 99 por km',
      'tabela de preço uber por km',
      'como calcular o valor do km uber',
    ],
    date: '2026-12-03',
    content: `
<p>"Quanto a Uber paga por km?" parece uma pergunta com resposta única, mas ela esconde duas perguntas diferentes. A primeira é <strong>quanto o passageiro paga por km</strong>, que depende da tarifa da cidade e do momento. A segunda, a que interessa ao motorista, é <strong>quanto chega para você por km</strong> depois da taxa da plataforma e, principalmente, quanto sobra depois do seu próprio custo por km. Este guia explica as três camadas, com a fórmula da tarifa, exemplos numéricos e o cálculo do ganho líquido por km.</p>

<h2>Como o preço da corrida é formado</h2>

<p>Uber e 99 usam, em linhas gerais, a mesma estrutura de preço para o passageiro:</p>

<p><strong>Preço = (tarifa base + preço por km × km + preço por minuto × minutos) × multiplicador dinâmico</strong></p>

<ul>
  <li><strong>Tarifa base:</strong> valor fixo cobrado em toda corrida.</li>
  <li><strong>Preço por km e por minuto:</strong> cobrem a distância e o tempo da viagem. O componente por minuto é o que remunera o trânsito parado.</li>
  <li><strong>Multiplicador dinâmico:</strong> sobe quando há mais pedidos que motoristas na região.</li>
  <li><strong>Tarifa mínima:</strong> se o resultado ficar abaixo de um piso, o passageiro paga o piso. É o que faz corridas curtas terem preço quase fixo.</li>
  <li><strong>Extras:</strong> pedágios e, em algumas cidades, taxas específicas são somados ao preço.</li>
</ul>

<p>Os valores de cada componente variam por cidade, por categoria (UberX, Comfort, 99Pop etc.) e mudam ao longo do tempo. As plataformas não publicam uma tabela nacional única: o caminho oficial é a estimativa de preço no app ou no site de cada empresa, para o trajeto específico.</p>

<h3>Exemplo com valores ilustrativos</h3>
<p>Para entender o efeito de cada componente, imagine uma cidade com tarifa base de R$ 2,50, R$ 1,30 por km, R$ 0,25 por minuto e tarifa mínima de R$ 8,00. <em>Esses números são hipotéticos, escolhidos só para demonstrar a conta.</em></p>

<table>
  <thead>
    <tr><th>Corrida</th><th>Cálculo</th><th>Preço ao passageiro</th><th>Preço por km</th></tr>
  </thead>
  <tbody>
    <tr><td>Curta: 3 km, 8 min</td><td>2,50 + 3,90 + 2,00</td><td>R$ 8,40</td><td>R$ 2,80</td></tr>
    <tr><td>Média: 10 km, 22 min</td><td>2,50 + 13,00 + 5,50</td><td>R$ 21,00</td><td>R$ 2,10</td></tr>
    <tr><td>Média com dinâmico 1,5×</td><td>21,00 × 1,5</td><td>R$ 31,50</td><td>R$ 3,15</td></tr>
    <tr><td>Longa: 25 km, 40 min</td><td>2,50 + 32,50 + 10,00</td><td>R$ 45,00</td><td>R$ 1,80</td></tr>
  </tbody>
</table>

<p>Repare que o <strong>preço por km cai conforme a corrida cresce</strong>, porque a tarifa base e a mínima se diluem. Por isso não existe "o" valor do km: uma corrida curta sempre parece mais cara por km que uma longa. Para simular o preço de um trajeto como passageiro, use o <a href="/simulador-preco-corrida-uber-99">simulador de preço de corrida Uber e 99</a>.</p>

<h2>Do preço do passageiro ao ganho do motorista</h2>

<p>Do valor pago pelo passageiro, a plataforma retém uma parte. Nos modelos tradicionais, essa parte é uma porcentagem variável por viagem. Hoje, nas duas plataformas, o valor pago ao motorista e o preço cobrado do passageiro são calculados de forma em parte independente, por isso a fatia retida muda de corrida para corrida. Reportagens e relatos de motoristas costumam citar fatias médias na faixa de 20% a 30%, com viagens isoladas acima disso; trate esses números como faixas relatadas, não como regra.</p>

<p>O dado confiável é o do seu próprio app: no detalhamento de cada viagem, as plataformas mostram quanto você recebeu e, em geral, quanto o passageiro pagou. Vale olhar algumas dezenas de corridas para saber a sua média real.</p>

<p>Existem também modelos sem porcentagem. Em 2026, a Uber testou o "Passe para Motoristas", em que o motorista paga um valor fixo e fica com o valor das corridas; o modelo foi suspenso pelo TRT da Bahia e depois restabelecido por decisão do STJ em novembro de 2026. A 99 oferece passes "Taxa Zero" com lógica parecida. Comparamos quando cada modelo compensa em <a href="/blog/uber-ou-99-qual-paga-mais">Uber ou 99: qual paga mais para o motorista</a>.</p>

<h2>Por que o valor do km muda tanto de cidade para cidade</h2>
<ul>
  <li><strong>Tabela local:</strong> cada cidade tem sua própria combinação de base, km, minuto e mínima.</li>
  <li><strong>Oferta e demanda:</strong> cidades com muitos motoristas por passageiro têm menos dinâmico.</li>
  <li><strong>Trânsito:</strong> onde o trânsito é lento, o componente por minuto pesa mais no preço final.</li>
  <li><strong>Perfil das corridas:</strong> em cidades menores, as corridas são mais curtas e caem com frequência na tarifa mínima.</li>
  <li><strong>Categoria:</strong> categorias de carro maior ou mais novo pagam mais por km.</li>
</ul>

<h2>O que importa de verdade: quanto sobra por km</h2>

<p>Saber quanto a Uber paga por km só é útil quando você compara com quanto o seu carro custa por km. A conta é:</p>

<p><strong>Ganho líquido por km = (valor recebido ÷ km totais) − custo por km</strong></p>

<p>Km totais incluem o deslocamento até o passageiro. Vamos aplicar às corridas do exemplo, supondo que o motorista receba 75% do preço (uma hipótese dentro das faixas relatadas) e usando o custo do nosso cenário-base, R$ ${brl(CUSTO_KM)} por km (carro popular, combustível com preços ANP de ${MES}):</p>

<table>
  <thead>
    <tr><th>Corrida</th><th>Motorista recebe</th><th>Km totais (com deslocamento)</th><th>Recebido por km</th><th>Ganho líquido por km</th><th>Lucro da corrida</th></tr>
  </thead>
  <tbody>
    <tr><td>Curta</td><td>R$ 6,30</td><td>2 + 3 = 5 km</td><td>R$ ${brl(6.3 / 5)}</td><td>R$ ${brl(6.3 / 5 - CUSTO_KM)}</td><td>R$ ${brl(lucroCorrida(6.3, 5))}</td></tr>
    <tr><td>Média</td><td>R$ 15,75</td><td>2 + 10 = 12 km</td><td>R$ ${brl(15.75 / 12)}</td><td>R$ ${brl(15.75 / 12 - CUSTO_KM)}</td><td>R$ ${brl(lucroCorrida(15.75, 12))}</td></tr>
    <tr><td>Média com dinâmico</td><td>R$ 23,63</td><td>2 + 10 = 12 km</td><td>R$ ${brl(23.63 / 12)}</td><td>R$ ${brl(23.63 / 12 - CUSTO_KM)}</td><td>R$ ${brl(lucroCorrida(23.63, 12))}</td></tr>
    <tr><td>Longa</td><td>R$ 33,75</td><td>3 + 25 = 28 km</td><td>R$ ${brl(33.75 / 28)}</td><td>R$ ${brl(33.75 / 28 - CUSTO_KM)}</td><td>R$ ${brl(lucroCorrida(33.75, 28))}</td></tr>
  </tbody>
</table>

<p>Três lições saem dessa tabela. Primeiro, o "preço por km" que o passageiro paga (R$ 1,80 a R$ 3,15 no exemplo) é bem maior que o que sobra para o motorista (alguns centavos a pouco mais de R$ 0,90). Segundo, o deslocamento corrói o valor por km, principalmente nas corridas curtas. Terceiro, o dinâmico é o que transforma uma corrida mediana em uma corrida boa, porque aumenta o valor sem aumentar os km.</p>

<h2>Como calcular o valor do km na prática</h2>
<ol>
  <li><strong>Descubra o seu custo por km</strong> na <a href="/calculadoras/custo-km">calculadora de custo por km</a>. Ela usa os preços médios de combustível do seu estado, que você também confere na página de <a href="/preco-combustivel">preço do combustível hoje</a>.</li>
  <li><strong>Em cada oferta</strong>, some deslocamento e distância da corrida e divida o valor oferecido por esse total.</li>
  <li><strong>Compare com um piso:</strong> uma referência prática é aceitar corridas que paguem pelo menos 1,5 vez o seu custo por km. No cenário-base, cerca de R$ ${brl(1.5 * CUSTO_KM)} por km total.</li>
  <li><strong>No fim do dia</strong>, divida o faturamento pelos km do hodômetro. Esse é o seu valor real por km, incluindo os trechos vazios. Registre no <a href="/diario">diário do motorista</a> para acompanhar a evolução.</li>
</ol>

<p>Se preferir que a conta seja feita para você, o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a> mostra o lucro, o valor por km e o lucro por hora de cada oferta. O passo a passo detalhado, com outros exemplos, está em <a href="/blog/como-calcular-lucro-real-corrida-uber">como saber se uma corrida dá lucro</a>, e o caso das corridas curtas, em <a href="/blog/corrida-curta-uber-vale-a-pena">corrida curta vale a pena?</a></p>

<h2>Perguntas frequentes</h2>

<h3>Existe uma tabela oficial de preço da Uber por km?</h3>
<p>Não há uma tabela nacional publicada com valores fixos. Os componentes variam por cidade e categoria e mudam ao longo do tempo. A referência oficial é a estimativa de preço do app ou do site da plataforma para o trajeto desejado.</p>

<h3>Quanto o Uber cobra por km do passageiro?</h3>
<p>Depende da cidade, da categoria, do tempo de viagem e do dinâmico. Como a tarifa base e a mínima se diluem, o preço por km é maior em corridas curtas e menor em corridas longas.</p>

<h3>A 99 paga mais por km que a Uber?</h3>
<p>Não há como afirmar de forma geral: depende da cidade, do momento e do modelo de taxa que você usa em cada app. Compare pelo valor recebido por km total em ofertas reais, como mostramos no guia <a href="/blog/uber-ou-99-qual-paga-mais">Uber ou 99</a>.</p>

<h3>Por que o valor que recebo não é uma porcentagem fixa do preço?</h3>
<p>Porque, nos modelos atuais, o ganho do motorista e o preço do passageiro são calculados de forma em parte independente. A fatia da plataforma varia de viagem para viagem; o detalhamento de cada corrida no app mostra os dois valores.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_UBER}
  ${FONTE_99}
  ${FONTE_ANP}
</ul>
`,
  },
  {
    slug: 'uber-ou-99-qual-paga-mais',
    title: 'Uber ou 99: qual paga mais para o motorista?',
    description:
      'Uber ou 99: qual paga mais ao motorista? Modelos de taxa (porcentagem, Passe para Motoristas, Taxa Zero), quando cada um compensa, tabela comparativa e a mesma corrida nos dois apps.',
    keywords: [
      'uber ou 99 qual paga mais',
      'uber ou 99 para motorista',
      'taxa uber e 99',
      '99 taxa zero',
      'passe para motoristas uber',
    ],
    date: '2026-12-03',
    content: `
<p>É uma das discussões mais comuns em grupos de motoristas: <strong>Uber ou 99, qual paga mais?</strong> A resposta honesta é que não existe um vencedor fixo. O que você recebe depende da cidade, do horário, do modelo de taxa que escolhe em cada app e, principalmente, de quais ofertas aceita. O que dá para fazer é entender como cada plataforma cobra, saber em que situação cada modelo leva vantagem e comparar ofertas reais com o mesmo critério. É isso que este guia mostra, sem torcida por nenhum dos lados.</p>

<h2>Como as plataformas cobram do motorista</h2>

<h3>Modelo por porcentagem</h3>
<p>É o modelo tradicional nas duas plataformas: a cada corrida, a empresa retém uma parte do valor pago pelo passageiro. Nos sistemas atuais, o ganho do motorista e o preço do passageiro são calculados de forma em parte independente, então a fatia retida varia de viagem para viagem. A vantagem é que você só paga quando roda; a desvantagem é não saber exatamente quanto a plataforma vai reter em cada corrida. No detalhamento das viagens, os apps mostram o valor recebido e, em geral, o valor pago pelo passageiro.</p>

<h3>Uber: Passe para Motoristas</h3>
<p>Em 2026, a Uber testou no Brasil o "Passe para Motoristas": o motorista paga um valor fixo por um período e, em troca, deixa de pagar a porcentagem nas corridas feitas com o passe. O modelo foi questionado na Justiça: o TRT da Bahia suspendeu o passe e, em novembro de 2026, uma decisão do STJ o restabeleceu. Disponibilidade, preços e regras podem mudar e variar por cidade; confira sempre as condições atuais no app e no <a href="https://www.uber.com/pt-BR/blog/" rel="nofollow noopener" target="_blank">blog oficial da Uber</a>.</p>

<h3>99: passes Taxa Zero</h3>
<p>A 99 oferece passes "Taxa Zero", também com a lógica de pagar um valor fixo para ficar com o valor das corridas durante a vigência. Assim como no caso da Uber, preços, duração e cidades participantes mudam com o tempo; a referência é o próprio app.</p>

<h2>Comparativo dos modelos</h2>

<table>
  <thead>
    <tr><th></th><th>Porcentagem por corrida</th><th>Passe (taxa fixa)</th></tr>
  </thead>
  <tbody>
    <tr><td>Como você paga</td><td>Parte de cada corrida</td><td>Valor fixo pelo período</td></tr>
    <tr><td>Melhor para</td><td>Dias curtos, pouca demanda, quem roda meio período</td><td>Dias longos e cheios, com muitas corridas</td></tr>
    <tr><td>Risco</td><td>Fatia variável e pouco previsível por corrida</td><td>Pagar o passe e ter um dia fraco</td></tr>
    <tr><td>Previsibilidade</td><td>Baixa por corrida</td><td>Alta: o custo é conhecido antes</td></tr>
    <tr><td>Ponto de virada</td><td colspan="2">Quando a soma das porcentagens do período passa do preço do passe</td></tr>
  </tbody>
</table>

<h2>Quando o passe compensa: a conta do ponto de virada</h2>

<p>A pergunta é simples: quanto eu pagaria de taxa no modelo por porcentagem nesse período? Se for mais que o preço do passe, o passe compensa.</p>

<p><strong>Faturamento de virada = preço do passe ÷ taxa média por porcentagem</strong></p>

<p>Exemplo com valores <em>hipotéticos</em>: um passe diário de R$ 40 e uma taxa média de 25% no modelo percentual. O ponto de virada é R$ 40 ÷ 0,25 = <strong>R$ 160 em preços pagos pelos passageiros no dia</strong>.</p>

<table>
  <thead>
    <tr><th>Total pago pelos passageiros no dia</th><th>Taxa no modelo de 25%</th><th>Passe de R$ 40</th><th>Melhor opção</th></tr>
  </thead>
  <tbody>
    <tr><td>R$ 120 (dia curto)</td><td>R$ 30</td><td>R$ 40</td><td>Porcentagem (R$ 10 a menos)</td></tr>
    <tr><td>R$ 160</td><td>R$ 40</td><td>R$ 40</td><td>Empate</td></tr>
    <tr><td>R$ 300 (dia normal)</td><td>R$ 75</td><td>R$ 40</td><td>Passe (R$ 35 a mais)</td></tr>
    <tr><td>R$ 480 (dia cheio)</td><td>R$ 120</td><td>R$ 40</td><td>Passe (R$ 80 a mais)</td></tr>
  </tbody>
</table>

<p>Use a sua taxa média real (calcule pelos detalhes de algumas dezenas de viagens) e o preço do passe que aparece para você. Um cuidado: se o passe tiver regras de elegibilidade, horário ou limite de corridas, a conta precisa considerá-las.</p>

<h2>A mesma corrida nos dois apps</h2>

<p>Na prática, a comparação mais útil não é entre empresas, mas entre ofertas. Imagine que, no mesmo momento, você receba a mesma viagem de 10 km (cerca de 25 minutos) nos dois aplicativos, com estas condições ilustrativas:</p>

<table>
  <thead>
    <tr><th></th><th>Oferta no app A</th><th>Oferta no app B</th></tr>
  </thead>
  <tbody>
    <tr><td>Valor que você recebe</td><td>R$ 21,50</td><td>R$ 19,80</td></tr>
    <tr><td>Deslocamento até o passageiro</td><td>3 km (9 min)</td><td>1 km (3 min)</td></tr>
    <tr><td>Km totais</td><td>13 km</td><td>11 km</td></tr>
    <tr><td>Recebido por km total</td><td>R$ ${brl(21.5 / 13)}</td><td>R$ ${brl(19.8 / 11)}</td></tr>
    <tr><td>Custo (R$ ${brl(CUSTO_KM)}/km)</td><td>R$ ${brl(13 * CUSTO_KM)}</td><td>R$ ${brl(11 * CUSTO_KM)}</td></tr>
    <tr><td><strong>Lucro</strong></td><td><strong>R$ ${brl(lucroCorrida(21.5, 13))}</strong></td><td><strong>R$ ${brl(lucroCorrida(19.8, 11))}</strong></td></tr>
    <tr><td>Tempo total</td><td>34 min</td><td>28 min</td></tr>
    <tr><td><strong>Lucro por hora</strong></td><td><strong>R$ ${brl((lucroCorrida(21.5, 13) * 60) / 34)}</strong></td><td><strong>R$ ${brl((lucroCorrida(19.8, 11) * 60) / 28)}</strong></td></tr>
  </tbody>
</table>

<p>O custo por km é o do nosso cenário-base (carro popular, combustível com preços ANP de ${MES}). A oferta de menor valor sai melhor, porque o deslocamento é menor. E, se o motorista estivesse com um passe ativo no app A, o valor recebido lá poderia ser maior, invertendo o resultado. Moral: <strong>compare pelo lucro por km total e por hora, nunca pelo valor bruto</strong>. Os conceitos estão detalhados em <a href="/blog/quanto-uber-paga-por-km">quanto a Uber e a 99 pagam por km</a>.</p>

<h2>Como descobrir a sua taxa média real em cada app</h2>
<p>As faixas de taxa que circulam em reportagens e grupos são um ponto de partida, mas a conta do passe só fica certa com o seu número. Para calculá-lo:</p>
<ol>
  <li>Abra o histórico de viagens de uma semana típica em cada aplicativo.</li>
  <li>Para cada corrida, anote o valor pago pelo passageiro e o valor que você recebeu, quando o detalhamento mostrar os dois.</li>
  <li>Some os dois totais da semana. Taxa média = 1 − (total recebido ÷ total pago pelos passageiros).</li>
  <li>Repita a conta separando horários (manhã, tarde, noite): a fatia retida pode variar conforme o momento e o tipo de corrida.</li>
</ol>
<p>Com a taxa média e o preço do passe, a fórmula do ponto de virada mostra quantos reais em corridas você precisa fazer para o passe valer a pena. Se o seu dia típico fica bem acima desse valor, o passe tende a compensar; se fica perto ou abaixo, a porcentagem costuma ser mais segura.</p>

<h3>Checklist antes de comprar um passe</h3>
<ul>
  <li>Qual é a duração exata e a partir de quando ele começa a contar?</li>
  <li>Há limite de corridas, de categorias ou de região?</li>
  <li>O passe pode ser cancelado ou reembolsado se você precisar parar?</li>
  <li>O seu histórico mostra que você costuma passar do ponto de virada nesse dia da semana?</li>
</ul>

<h2>Outros fatores além da taxa</h2>
<ul>
  <li><strong>Demanda na sua cidade:</strong> o app com mais chamadas na sua região reduz tempo parado, que pesa tanto quanto a taxa.</li>
  <li><strong>Incentivos e promoções:</strong> metas semanais e bônus mudam a conta, mas exigem volume; calcule se a meta vale o esforço extra.</li>
  <li><strong>Formas de pagamento e saque:</strong> corridas em dinheiro, prazos e custos de saque afetam o seu caixa.</li>
  <li><strong>Regras de aceitação:</strong> benefícios atrelados à taxa de aceitação podem limitar a sua liberdade de filtrar corridas.</li>
  <li><strong>Segurança e suporte:</strong> recursos de segurança e atendimento rápido têm valor difícil de medir, mas real.</li>
</ul>

<h2>Estratégia: usar os dois e medir</h2>
<p>Muitos motoristas ficam online nas duas plataformas e escolhem a melhor oferta do momento. Se você fizer isso, registre o resultado de cada dia no <a href="/diario">diário do motorista</a>, anotando qual app usou mais e se estava com passe ativo. Em poucas semanas, os seus números respondem à pergunta "Uber ou 99" para a sua cidade e a sua rotina, melhor que qualquer opinião de grupo.</p>

<p>Para avaliar cada oferta, use o <a href="/calculadoras/vale-a-pena-corrida">simulador de corrida</a>, que calcula o lucro com base no seu <a href="/calculadoras/custo-km">custo por km</a>. Mantenha esse custo atualizado com o <a href="/preco-combustivel">preço do combustível do seu estado</a>. E para ver como tudo isso se traduz em renda mensal, leia <a href="/blog/quanto-ganha-motorista-uber">quanto ganha um motorista de Uber</a> e o guia <a href="/blog/como-calcular-lucro-real-corrida-uber">como saber se uma corrida dá lucro</a>.</p>

<h2>Perguntas frequentes</h2>

<h3>Qual app cobra a menor taxa?</h3>
<p>Não dá para afirmar de forma geral. A fatia retida varia por viagem nas duas plataformas, e os passes mudam a conta. Compare a sua taxa média real em cada app pelos detalhes das viagens.</p>

<h3>O passe vale a pena para quem roda meio período?</h3>
<p>Só se, no período coberto, a soma das taxas que você pagaria passar do preço do passe. Em dias curtos, a porcentagem costuma sair mais barata.</p>

<h3>Posso rodar nos dois aplicativos ao mesmo tempo?</h3>
<p>Sim, é comum. O cuidado é não aceitar duas corridas ao mesmo tempo e respeitar as regras de cada plataforma.</p>

<h3>O Passe para Motoristas da Uber está valendo?</h3>
<p>Pelo que foi noticiado, uma decisão do STJ em novembro de 2026 restabeleceu o modelo após suspensão pelo TRT da Bahia. Como a disputa pode ter novos capítulos, confira a situação atual no app.</p>

<h2>Fontes</h2>
<ul>
  ${FONTE_UBER}
  ${FONTE_99}
  ${FONTE_ANP}
</ul>
`,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

const STOPWORDS = new Set(['para', 'motorista', 'uber', 'app', 'carro', 'como', 'vale', 'pena', 'quanto']);

function keywordTokens(post: BlogPost): Set<string> {
  return new Set(
    post.keywords
      .join(' ')
      .toLowerCase()
      .split(/[^a-zà-ú0-9]+/)
      .filter((w) => w.length > 2 && !STOPWORDS.has(w)),
  );
}

/** Posts relacionados: maior sobreposição de palavras-chave; empate → ordem da lista. */
export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const current = getBlogPost(slug);
  if (!current) return [];
  const tokens = keywordTokens(current);
  const idx = blogPosts.indexOf(current);
  return blogPosts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const overlap = Array.from(keywordTokens(p)).filter((t) => tokens.has(t)).length;
      // distância circular na lista, para desempatar com os posts "seguintes"
      const dist = (blogPosts.indexOf(p) - idx + blogPosts.length) % blogPosts.length;
      return { p, overlap, dist };
    })
    .sort((a, b) => b.overlap - a.overlap || a.dist - b.dist)
    .slice(0, count)
    .map((x) => x.p);
}
