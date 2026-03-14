'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import QRCode from 'qrcode';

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            QR Code (Quick Response Code) é um tipo de código de barras bidimensional que pode ser lido por câmeras de smartphones. Ele pode armazenar URLs, textos, informações de contato e muito mais. Nosso gerador permite criar QR Codes personalizados com cores e tamanhos customizáveis.
          </p>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Usos comuns
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Links para sites e redes sociais</li>
            <li>Cardápios digitais para restaurantes</li>
            <li>Informações de contato (vCard)</li>
            <li>Links para download de aplicativos</li>
            <li>Pagamentos via Pix</li>
          </ul>
        </div>

      </div>
    </>
  );
}
