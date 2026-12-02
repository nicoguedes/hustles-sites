'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';
import { secureRandomInt } from '../../lib/random';

const CHARS = {
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numbers: '0123456789',
  special: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

function generatePassword(
  length: number,
  options: { lowercase: boolean; uppercase: boolean; numbers: boolean; special: boolean }
): string {
  let charset = '';
  if (options.lowercase) charset += CHARS.lowercase;
  if (options.uppercase) charset += CHARS.uppercase;
  if (options.numbers) charset += CHARS.numbers;
  if (options.special) charset += CHARS.special;

  if (!charset) charset = CHARS.lowercase;

  let password = '';

  // Ensure at least one char from each selected set
  const required: string[] = [];
  if (options.lowercase) required.push(CHARS.lowercase[secureRandomInt(CHARS.lowercase.length)]);
  if (options.uppercase) required.push(CHARS.uppercase[secureRandomInt(CHARS.uppercase.length)]);
  if (options.numbers) required.push(CHARS.numbers[secureRandomInt(CHARS.numbers.length)]);
  if (options.special) required.push(CHARS.special[secureRandomInt(CHARS.special.length)]);

  // Fill remaining with random chars
  for (let i = required.length; i < length; i++) {
    password += charset[secureRandomInt(charset.length)];
  }

  // Insert required chars at random positions
  const chars = password.split('');
  for (const req of required) {
    const pos = secureRandomInt(chars.length + 1);
    chars.splice(pos, 0, req);
  }

  return chars.slice(0, length).join('');
}

function getStrength(password: string): { label: string; color: string; width: string; score: number } {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 2) return { label: 'Fraca', color: 'bg-red-500', width: 'w-1/4', score };
  if (score <= 4) return { label: 'Média', color: 'bg-yellow-500', width: 'w-2/4', score };
  if (score <= 5) return { label: 'Forte', color: 'bg-emerald-500', width: 'w-3/4', score };
  return { label: 'Muito Forte', color: 'bg-emerald-600', width: 'w-full', score };
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'Quantos caracteres deve ter uma senha segura?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Especialistas em segurança recomendam senhas com pelo menos 12 caracteres, combinando letras maiúsculas, minúsculas, números e caracteres especiais. Senhas com 16 caracteres ou mais são consideradas muito fortes e extremamente difíceis de quebrar por força bruta.',
      },
    },
    {
      '@type': 'Question',
      name: 'É seguro usar um gerador de senhas online?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que o gerador funcione localmente no seu navegador, como o nosso. A senha é gerada no seu dispositivo usando JavaScript e nunca é enviada para nenhum servidor. Nenhum dado sai do seu navegador.',
      },
    },
    {
      '@type': 'Question',
      name: 'Por que não devo reutilizar senhas em sites diferentes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Se um site sofrer um vazamento de dados e sua senha for exposta, hackers tentarão usar essa mesma senha em outros serviços. Usar senhas únicas para cada conta garante que um vazamento não comprometa todas as suas contas.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como guardar tantas senhas diferentes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A melhor solução é usar um gerenciador de senhas como Bitwarden, 1Password ou KeePass. Esses aplicativos armazenam todas as suas senhas de forma criptografada e você precisa lembrar apenas de uma senha mestra.',
      },
    },
];

export default function GeradorSenhaPage() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    lowercase: true,
    uppercase: true,
    numbers: true,
    special: true,
  });
  // Gerada só no cliente (após a montagem): evita divergência de hidratação e garante que
  // nenhuma senha fique gravada no HTML estático.
  const [passwords, setPasswords] = useState<string[]>([]);
  useEffect(() => {
    setPasswords([generatePassword(16, { lowercase: true, uppercase: true, numbers: true, special: true })]);
  }, []);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generate = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < quantity; i++) {
      results.push(generatePassword(length, options));
    }
    setPasswords(results);
    setCopiedIndex(null);
  }, [length, options, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Senha - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/senha',
            description: 'Gere senhas fortes e seguras com opções de personalização.',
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
            mainEntity: FAQ_LD,
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma senha forte","description":"Passo a passo para usar o Gerador de Senha.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha o tamanho da senha"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Selecione os tipos de caracteres (letras, números, símbolos)"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Senha\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie e use sua senha de forma segura"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de Senha", href: '/geradores/senha' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Senha
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Crie senhas fortes e seguras com opções de personalização completas.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Length slider */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Tamanho da senha
              </label>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                {length} caracteres
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={128}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>4</span>
              <span>128</span>
            </div>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { key: 'lowercase' as const, label: 'Minúsculas (a-z)' },
              { key: 'uppercase' as const, label: 'Maiúsculas (A-Z)' },
              { key: 'numbers' as const, label: 'Números (0-9)' },
              { key: 'special' as const, label: 'Especiais (!@#$)' },
            ].map(({ key, label }) => (
              <label
                key={key}
                className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-colors ${
                  options[key]
                    ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/20'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={options[key]}
                  onChange={(e) => setOptions({ ...options, [key]: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
              </label>
            ))}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-2 mb-6">
            <label className="text-sm text-gray-700 dark:text-gray-300">Quantidade:</label>
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500"
            >
              <option value={1}>1</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
            </select>
          </div>

          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar Senha
          </button>

          {/* Results */}
          {passwords.length > 0 && (
            <div className="mt-6 space-y-3">
              {passwords.map((pw, index) => {
                const strength = getStrength(pw);
                return (
                  <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-lg font-mono text-gray-900 dark:text-white break-all">
                        {pw}
                      </code>
                      <button
                        onClick={() => copyToClipboard(pw, index)}
                        className="ml-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-shrink-0"
                        title="Copiar"
                      >
                        {copiedIndex === index ? (
                          <svg className="w-5 h-5 text-emerald-500 animate-copy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {/* Strength meter */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${strength.color} rounded-full transition-all duration-300 ${strength.width}`}
                        />
                      </div>
                      <span className={`text-xs font-medium ${
                        strength.score <= 2 ? 'text-red-500' :
                        strength.score <= 4 ? 'text-yellow-500' :
                        'text-emerald-500'
                      }`}>
                        {strength.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Por que usar senhas fortes?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Senhas fracas são a principal causa de invasões de contas online. Segundo relatórios de segurança, senhas como &quot;123456&quot;, &quot;password&quot; e &quot;qwerty&quot; ainda estão entre as mais usadas no mundo, e podem ser quebradas em menos de um segundo por ferramentas automatizadas. Uma senha forte deve ter pelo menos 12 caracteres, combinando letras maiúsculas, minúsculas, números e caracteres especiais.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A força de uma senha está diretamente relacionada à sua entropia — a quantidade de aleatoriedade que ela contém. Uma senha de 8 caracteres com apenas letras minúsculas tem cerca de 26⁸ (≈ 209 bilhões) combinações possíveis. Já uma senha de 16 caracteres com todos os tipos de caracteres tem 94¹⁶ (≈ 3,7 × 10³¹) combinações, tornando um ataque de força bruta computacionalmente inviável.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como funciona nosso Gerador de Senhas?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador de senhas utiliza funções de aleatoriedade do JavaScript executadas localmente no seu navegador. A senha é gerada no seu dispositivo e nunca é transmitida pela internet. Você pode personalizar:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Comprimento:</strong> De 4 a 128 caracteres — recomendamos pelo menos 16 para máxima segurança</li>
            <li><strong>Tipos de caracteres:</strong> Letras minúsculas (a-z), maiúsculas (A-Z), números (0-9) e caracteres especiais (!@#$%)</li>
            <li><strong>Quantidade:</strong> Gere múltiplas senhas de uma vez para diferentes contas</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            O gerador garante que pelo menos um caractere de cada tipo selecionado esteja presente na senha final, evitando que a aleatoriedade produza senhas sem diversidade de caracteres.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Dicas de Segurança Digital
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Nunca reutilize senhas:</strong> Se um serviço sofrer um vazamento de dados, todas as suas contas que usam a mesma senha ficam vulneráveis. Esse tipo de ataque é chamado de &quot;credential stuffing&quot;</li>
            <li><strong>Use um gerenciador de senhas:</strong> Ferramentas como Bitwarden (gratuito e open-source), 1Password ou KeePass armazenam todas as suas senhas de forma criptografada. Você só precisa lembrar de uma senha mestra</li>
            <li><strong>Ative a autenticação em dois fatores (2FA):</strong> Sempre que disponível, habilite a verificação em duas etapas. Aplicativos como Google Authenticator ou Authy são mais seguros que SMS</li>
            <li><strong>Cuidado com phishing:</strong> Mesmo com senhas fortes, verifique sempre o endereço do site antes de digitar suas credenciais. Ataques de phishing são responsáveis por grande parte dos roubos de senha</li>
            <li><strong>Verifique vazamentos:</strong> Sites como Have I Been Pwned permitem verificar se seu e-mail já apareceu em vazamentos de dados conhecidos</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quanto tempo leva para quebrar uma senha?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O tempo necessário para quebrar uma senha por força bruta depende do seu comprimento e complexidade. Veja estimativas aproximadas considerando um ataque offline com hardware moderno:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>6 caracteres (só letras):</strong> Menos de 1 segundo</li>
            <li><strong>8 caracteres (letras + números):</strong> Algumas horas</li>
            <li><strong>12 caracteres (todos os tipos):</strong> Milhares de anos</li>
            <li><strong>16 caracteres (todos os tipos):</strong> Bilhões de anos</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Por isso, recomendamos senhas com pelo menos 12 a 16 caracteres usando todos os tipos de caracteres disponíveis. O indicador de força integrado ao nosso gerador ajuda você a avaliar a robustez da senha em tempo real.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">É seguro usar um gerador de senhas online?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim, desde que o gerador funcione localmente no navegador, como o nosso. A senha é gerada usando JavaScript no seu dispositivo e nunca é enviada para nenhum servidor. Nenhum dado sai do seu navegador — você pode até usar a ferramenta offline após o carregamento da página.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual o tamanho ideal para uma senha?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Especialistas em segurança da informação recomendam pelo menos 12 caracteres para uso geral e 16 ou mais para contas críticas (e-mail, banco, redes sociais). Senhas mais longas são exponencialmente mais seguras, mesmo que a diferença pareça pequena.
          </p>
        </div>

        <FaqList items={FAQ_LD} />

      </div>
    </>
  );
}
