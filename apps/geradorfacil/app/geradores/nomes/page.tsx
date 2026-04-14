'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

const MALE_NAMES = [
  'João', 'Pedro', 'Lucas', 'Matheus', 'Gabriel', 'Rafael', 'Bruno', 'Felipe',
  'Gustavo', 'André', 'Carlos', 'Daniel', 'Eduardo', 'Fernando', 'Henrique',
  'Igor', 'José', 'Leonardo', 'Marcos', 'Nicolas', 'Paulo', 'Ricardo', 'Thiago',
  'Vinícius', 'Wagner', 'Alexandre', 'Antônio', 'Bernardo', 'Caio', 'Diego',
  'Enzo', 'Fábio', 'Guilherme', 'Heitor', 'Ícaro', 'Júlio', 'Leandro',
  'Miguel', 'Nathan', 'Otávio', 'Patrick', 'Renato', 'Samuel', 'Tomás',
  'Ulisses', 'Valentim', 'Wesley', 'Xavier', 'Yuri', 'Arthur', 'Davi',
  'Luan', 'Murilo', 'Rodrigo', 'Sérgio',
];

const FEMALE_NAMES = [
  'Ana', 'Maria', 'Juliana', 'Beatriz', 'Camila', 'Daniela', 'Eduarda',
  'Fernanda', 'Gabriela', 'Helena', 'Isabela', 'Jéssica', 'Karen', 'Larissa',
  'Mariana', 'Natália', 'Olivia', 'Patrícia', 'Rafaela', 'Sabrina', 'Tatiana',
  'Valentina', 'Amanda', 'Bianca', 'Carolina', 'Diana', 'Elisa', 'Flávia',
  'Giovana', 'Heloísa', 'Ingrid', 'Joana', 'Karina', 'Letícia', 'Manuela',
  'Nicole', 'Priscila', 'Renata', 'Sofia', 'Teresa', 'Vanessa', 'Yasmin',
  'Alice', 'Clara', 'Laura', 'Lívia', 'Lúcia', 'Raquel', 'Vitória',
  'Aline', 'Cecília', 'Débora', 'Érica', 'Isadora',
];

const SURNAMES = [
  'Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves',
  'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro', 'Martins', 'Carvalho',
  'Almeida', 'Lopes', 'Soares', 'Fernandes', 'Vieira', 'Barbosa', 'Rocha',
  'Dias', 'Nascimento', 'Andrade', 'Moreira', 'Nunes', 'Marques', 'Machado',
  'Mendes', 'Freitas', 'Cardoso', 'Ramos', 'Gonçalves', 'Santana', 'Teixeira',
  'Araújo', 'Correia', 'Pinto', 'Campos', 'Castro', 'Monteiro', 'Batista',
  'Moura', 'Cavalcanti', 'Cunha', 'Azevedo', 'Duarte', 'Melo', 'Rezende',
  'Fonseca',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateName(gender: 'male' | 'female' | 'random'): string {
  const g = gender === 'random' ? (Math.random() < 0.5 ? 'male' : 'female') : gender;
  const firstName = pick(g === 'male' ? MALE_NAMES : FEMALE_NAMES);
  const surname = pick(SURNAMES);
  // 40% chance of middle surname
  if (Math.random() < 0.4) {
    let middleSurname = pick(SURNAMES);
    while (middleSurname === surname) middleSurname = pick(SURNAMES);
    return `${firstName} ${middleSurname} ${surname}`;
  }
  return `${firstName} ${surname}`;
}

export default function GeradorNomesPage() {
  const [gender, setGender] = useState<'male' | 'female' | 'random'>('random');
  const [quantity, setQuantity] = useState(5);
  const [names, setNames] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    const result: string[] = [];
    for (let i = 0; i < quantity; i++) {
      result.push(generateName(gender));
    }
    setNames(result);
    setCopied(false);
  }, [gender, quantity]);

  useEffect(() => {
    setNames([generateName('random')]);
  }, []);

  const copyAll = () => {
    navigator.clipboard.writeText(names.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Nomes Brasileiros - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/nomes',
            description: 'Gere nomes brasileiros aleatórios para personagens, jogos e projetos.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Os nomes gerados são de pessoas reais?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não. Os nomes são gerados aleatoriamente combinando nomes e sobrenomes comuns brasileiros. Qualquer semelhança com pessoas reais é mera coincidência.',
                },
              },
              {
                '@type': 'Question',
                name: 'Para que serve um gerador de nomes?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Geradores de nomes são úteis para escritores criando personagens, desenvolvedores preenchendo bancos de dados de teste, jogadores de RPG, e qualquer situação que exija nomes fictícios realistas.',
                },
              },
              {
                '@type': 'Question',
                name: 'Os nomes possuem sobrenomes realistas?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim. Nosso gerador utiliza os sobrenomes mais comuns do Brasil segundo o IBGE, como Silva, Santos, Oliveira e Souza, garantindo nomes com aparência realista.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar nomes brasileiros aleatórios","description":"Passo a passo para usar o Gerador de Nomes.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha o gênero (masculino, feminino ou ambos)"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Nomes\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie os nomes completos gerados"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de Nomes", href: '/geradores/nomes' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Nomes Brasileiros
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere nomes brasileiros aleatórios completos com sobrenomes realistas. Ideal para personagens, jogos e testes.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Gênero
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'random')}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="random">Aleatório</option>
                <option value="male">Masculino</option>
                <option value="female">Feminino</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Quantidade
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={quantity}
                onChange={(e) => setQuantity(Math.min(10, Math.max(1, Number(e.target.value))))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={generate}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-colors"
              >
                Gerar Nomes
              </button>
            </div>
          </div>

          {names.length > 0 && (
            <div className="mt-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 space-y-2">
                {names.map((name, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2 px-3 bg-white dark:bg-gray-700 rounded-lg"
                  >
                    <span className="text-lg text-gray-900 dark:text-white font-medium">
                      {name}
                    </span>
                    <span className="text-xs text-gray-400">{i + 1}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={copyAll}
                className="mt-3 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                {copied ? 'Copiado!' : 'Copiar todos'}
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Gerador de Nomes Brasileiros Aleatórios Online
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador de nomes brasileiros cria combinações realistas de nomes e sobrenomes comuns no Brasil. A ferramenta utiliza um banco de dados com mais de 50 nomes masculinos, 50 nomes femininos e 50 sobrenomes baseados nos dados do IBGE, os mais frequentes na população brasileira. Cada nome gerado é uma combinação única e aleatória, com chance de incluir sobrenome composto para maior realismo.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A geração de nomes fictícios é uma necessidade em diversas áreas profissionais e criativas. Escritores e roteiristas precisam de nomes convincentes para seus personagens. Desenvolvedores de software necessitam de dados realistas para popular bancos de dados de teste. Jogadores de RPG e mestres de mesa buscam nomes autênticos para seus personagens e NPCs. Profissionais de marketing criam personas com nomes que soem naturais.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando Usar um Gerador de Nomes?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Existem inúmeras situações em que um gerador de nomes brasileiros pode ser útil:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Ficção e literatura:</strong> Crie nomes realistas para personagens de livros, contos, roteiros de filmes e séries</li>
            <li><strong>Desenvolvimento de software:</strong> Popule bancos de dados de teste com nomes fictícios mas realistas, respeitando a LGPD ao não usar dados reais</li>
            <li><strong>Jogos de RPG:</strong> Gere nomes para personagens jogáveis e NPCs em campanhas de RPG de mesa ou videogames</li>
            <li><strong>Marketing e design:</strong> Crie personas e mockups com nomes que soem naturais para apresentações e protótipos</li>
            <li><strong>Educação:</strong> Professores podem usar nomes fictícios em exemplos, exercícios e provas sem expor alunos reais</li>
            <li><strong>Privacidade:</strong> Quando precisar fornecer um nome em cadastros não obrigatórios ou testes de formulários</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Sobre os Nomes e Sobrenomes Utilizados
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os nomes em nosso banco de dados foram selecionados entre os mais populares do Brasil nas últimas décadas. Incluímos tanto nomes clássicos e tradicionais (como João, Maria, Pedro e Ana) quanto nomes mais modernos e populares entre as gerações recentes (como Enzo, Valentina, Arthur e Helena). Os sobrenomes são os mais comuns segundo o Censo do IBGE, como Silva (o mais comum no Brasil), Santos, Oliveira, Souza e Rodrigues.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso algoritmo gera nomes com estrutura realista: nome + sobrenome, com 40% de chance de incluir um sobrenome intermediário (nome + sobrenome do meio + sobrenome). Essa proporção reflete a estrutura real de nomes brasileiros, onde é comum ter dois ou mais sobrenomes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Os nomes gerados são de pessoas reais?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Os nomes são gerados por combinação aleatória de nomes e sobrenomes comuns. Qualquer semelhança com pessoas reais é mera coincidência. Não utilizamos nenhum banco de dados de pessoas reais.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso usar os nomes gerados em meus projetos?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim, os nomes gerados são completamente fictícios e podem ser usados livremente em qualquer projeto pessoal ou profissional, incluindo livros, jogos, softwares e apresentações.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O gerador funciona offline?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A geração acontece inteiramente no seu navegador. Após carregar a página, você pode gerar nomes mesmo sem conexão com a internet, pois todo o processamento é feito localmente no seu dispositivo.
          </p>
        </div>
      </div>
    </>
  );
}
