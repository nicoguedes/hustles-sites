'use client';

import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISPENSA_KEY = 'ck_install_dispensado';
const DISPENSA_DIAS = 14;

/** Registra o service worker (PWA). Colocado no layout: vale para o site todo. */
export function PwaRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return null;
}

function ShareIcon() {
  // Ícone de compartilhar do iOS (quadrado com seta para cima)
  return (
    <svg viewBox="0 0 24 24" className="inline h-5 w-5 -mt-1 text-blue-400" fill="none" stroke="currentColor" strokeWidth={2} aria-label="Compartilhar">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  );
}

/**
 * CTA "instale o app": botão nativo no Android/Chrome (beforeinstallprompt) e
 * passo a passo no iPhone (Compartilhar → Adicionar à Tela de Início).
 * Não aparece se o app já estiver instalado ou se a pessoa dispensou há menos de 14 dias.
 */
export function InstallApp() {
  const [evento, setEvento] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const [instalado, setInstalado] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) return;
    const dispensado = Number(localStorage.getItem(DISPENSA_KEY) || 0);
    if (Date.now() - dispensado < DISPENSA_DIAS * 864e5) return;

    const ua = navigator.userAgent;
    const isIos = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && 'ontouchend' in document);
    if (isIos) {
      setIos(true);
      setVisivel(true);
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvento(e as BeforeInstallPromptEvent);
      setVisivel(true);
    };
    const onInstalled = () => {
      setInstalado(true);
      setVisivel(false);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const dispensar = () => {
    localStorage.setItem(DISPENSA_KEY, String(Date.now()));
    setVisivel(false);
  };

  const instalar = async () => {
    if (!evento) return;
    await evento.prompt();
    const { outcome } = await evento.userChoice;
    setEvento(null);
    if (outcome === 'accepted') setVisivel(false);
  };

  if (instalado) return <p className="mb-4 text-sm text-green-400">App instalado! Procure o ícone do CustoKm na tela inicial.</p>;
  if (!visivel) return null;

  return (
    <div className="mb-6 flex items-start gap-4 rounded-2xl border border-green-500/30 bg-green-500/10 p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon-192.png" alt="" className="h-12 w-12 shrink-0 rounded-xl" />
      <div className="flex-1">
        <p className="font-semibold text-white">Instale o CustoKm no celular</p>
        {ios ? (
          <p className="mt-1 text-sm text-gray-300">
            Toque em <ShareIcon /> <strong>Compartilhar</strong> e depois em{' '}
            <strong>“Adicionar à Tela de Início”</strong>. O diário abre direto, como um app.
          </p>
        ) : (
          <>
            <p className="mt-1 text-sm text-gray-300">Abra o diário com um toque, direto da tela inicial, como um app.</p>
            <button onClick={instalar} className="mt-3 rounded-xl bg-green-500 px-4 py-2 text-sm font-bold text-gray-950 hover:bg-green-400">
              Instalar app
            </button>
          </>
        )}
      </div>
      <button onClick={dispensar} className="text-gray-500 hover:text-white" aria-label="Agora não">
        ×
      </button>
    </div>
  );
}
