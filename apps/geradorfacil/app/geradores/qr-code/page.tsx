'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import QRCode from 'qrcode';
import { Breadcrumbs } from '../../components/Breadcrumbs';

export default function GeradorQRCodePage() {
  const [text, setText] = useState('https://geradorfacil.com');
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateQR = useCallback(async () => {
    if (!text.trim()) {
      setQrDataUrl('');
      return;
    }
    try {
      const dataUrl = await QRCode.toDataURL(text, {
        width: size,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
        errorCorrectionLevel: 'M',
      });
      setQrDataUrl(dataUrl);
    } catch {
      setQrDataUrl('');
    }
  }, [text, size, fgColor, bgColor]);

  useEffect(() => {
    const timeout = setTimeout(generateQR, 300);
    return () => clearTimeout(timeout);
  }, [generateQR]);

  const downloadQR = useCallback(() => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = qrDataUrl;
    link.click();
  }, [qrDataUrl]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de QR Code - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/qr-code',
            description: 'Crie QR Codes personalizados gratuitamente.',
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
                name: 'O que é um QR Code e como funciona?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'QR Code (Quick Response Code) é um código de barras bidimensional que armazena informações como URLs, textos e dados de contato. Ele pode ser lido instantaneamente pela câmera de qualquer smartphone, redirecionando o usuário para o conteúdo codificado.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como criar um QR Code para Pix?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Para criar um QR Code de pagamento Pix, você precisa da chave Pix ou do código copia-e-cola gerado pelo seu banco. Cole esse texto no gerador e o QR Code será criado automaticamente. Porém, para QR Codes Pix oficiais, recomendamos usar o aplicativo do seu banco.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o melhor tamanho para imprimir um QR Code?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Para impressão, recomenda-se um tamanho mínimo de 2x2 cm para leitura a curta distância. Para cartazes e banners, aumente proporcionalmente. Use nosso gerador com 512px para obter a melhor qualidade de imagem para impressão.',
                },
              },
              {
                '@type': 'Question',
                name: 'O QR Code gerado tem validade ou expira?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não, QR Codes estáticos como os gerados aqui não expiram. Eles simplesmente codificam um texto ou URL e funcionarão enquanto o conteúdo de destino estiver disponível. Apenas QR Codes dinâmicos (com redirecionamento) podem ser desativados.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como criar um QR Code","description":"Passo a passo para usar o Gerador de QR Code.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Digite o texto ou URL desejado"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Personalize as cores e o tamanho"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Aguarde a pré-visualização do QR Code"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Clique em \"Baixar PNG\" para salvar"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de QR Code", href: '/geradores/qr-code' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de QR Code
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Crie QR Codes personalizados gratuitamente. Insira texto ou URL e baixe em PNG.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Input panel */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Texto ou URL
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
                placeholder="Digite o texto ou URL..."
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tamanho: {size}px
              </label>
              <input
                type="range"
                min={128}
                max={512}
                step={32}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>128px</span>
                <span>512px</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cor do QR Code
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="w-10 h-10 shrink-0 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer p-0.5"
                  />
                  <input
                    type="text"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="w-full min-w-0 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cor de fundo
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-10 h-10 shrink-0 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer p-0.5"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-full min-w-0 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={downloadQR}
              disabled={!qrDataUrl}
              className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Baixar QR Code (PNG)
            </button>
          </div>

          {/* Preview panel */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 flex flex-col items-center justify-center min-h-[360px]">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              Pré-visualização
            </p>
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="QR Code gerado"
                width={size}
                height={size}
                className="max-w-full h-auto rounded-lg shadow-md"
              />
            ) : (
              <div className="w-64 h-64 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-400 text-sm">
                Digite algo para gerar o QR Code
              </div>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que é um QR Code?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            QR Code (Quick Response Code) é um tipo de código de barras bidimensional inventado em 1994 pela empresa japonesa Denso Wave. Diferente dos códigos de barras tradicionais que armazenam dados apenas na horizontal, o QR Code utiliza um padrão de pontos em duas dimensões, permitindo armazenar muito mais informação — até 4.296 caracteres alfanuméricos ou 7.089 dígitos numéricos.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O QR Code pode ser lido instantaneamente pela câmera de qualquer smartphone moderno, sem necessidade de aplicativos especiais. Ao escanear o código, o dispositivo decodifica a informação e executa a ação correspondente — seja abrir um site, salvar um contato, conectar ao Wi-Fi ou realizar um pagamento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como usar nosso Gerador de QR Code
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador permite criar QR Codes personalizados de forma rápida e gratuita. Basta digitar o conteúdo desejado (URL, texto, dados de contato) e personalizar as opções:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Tamanho:</strong> De 128px a 512px — escolha tamanhos maiores para impressão e menores para uso digital</li>
            <li><strong>Cor do QR Code:</strong> Personalize a cor dos módulos (pontos) para combinar com sua marca</li>
            <li><strong>Cor de fundo:</strong> Altere a cor de fundo para criar QR Codes com identidade visual única</li>
            <li><strong>Download em PNG:</strong> Baixe o QR Code em formato PNG de alta qualidade, pronto para uso</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            O QR Code é gerado em tempo real conforme você digita, permitindo visualizar o resultado antes de baixar. Todo o processamento acontece localmente no seu navegador — nenhum dado é enviado para servidores.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Usos Comuns do QR Code
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Marketing e publicidade:</strong> Direcione clientes para seu site, landing page ou perfil de rede social com um simples scan</li>
            <li><strong>Cardápios digitais:</strong> Restaurantes e bares podem oferecer cardápios atualizáveis sem necessidade de impressão</li>
            <li><strong>Cartões de visita:</strong> Adicione um QR Code ao seu cartão para que contatos salvem suas informações automaticamente</li>
            <li><strong>Pagamentos via Pix:</strong> Gere QR Codes para receber pagamentos instantâneos (para QR Codes Pix oficiais, use o app do seu banco)</li>
            <li><strong>Eventos e ingressos:</strong> Use QR Codes como tickets digitais para controle de acesso</li>
            <li><strong>Embalagens de produtos:</strong> Direcione consumidores para informações nutricionais, manuais ou vídeos explicativos</li>
            <li><strong>Educação:</strong> Professores podem criar QR Codes que direcionam alunos para materiais complementares</li>
            <li><strong>Wi-Fi:</strong> Compartilhe dados de conexão Wi-Fi para que visitantes se conectem automaticamente</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Dicas para QR Codes Eficientes
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Mantenha o conteúdo curto:</strong> URLs mais curtas geram QR Codes menos densos e mais fáceis de escanear. Use encurtadores de URL quando necessário</li>
            <li><strong>Contraste é essencial:</strong> Mantenha bom contraste entre a cor do QR Code e o fundo. Cores escuras sobre fundo claro funcionam melhor</li>
            <li><strong>Teste antes de imprimir:</strong> Sempre escaneie o QR Code com diferentes dispositivos antes de mandá-lo para impressão</li>
            <li><strong>Tamanho mínimo:</strong> Para impressão, o QR Code deve ter pelo menos 2×2 cm. Para outdoors e banners, aumente proporcionalmente à distância de leitura</li>
            <li><strong>Área de silêncio:</strong> Mantenha uma margem branca ao redor do QR Code para facilitar a leitura</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            QR Code Estático vs Dinâmico
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os QR Codes gerados pelo GeradorFacil são <strong>estáticos</strong>: a informação é codificada diretamente no padrão visual e não pode ser alterada depois da criação. Eles não expiram e funcionam para sempre, desde que o conteúdo de destino (como um site) continue disponível. QR Codes dinâmicos, por outro lado, utilizam um serviço de redirecionamento que permite alterar o destino após a criação, mas geralmente exigem assinatura paga.
          </p>
        </div>

      </div>
    </>
  );
}
