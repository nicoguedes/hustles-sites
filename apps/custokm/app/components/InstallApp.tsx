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
    <svg viewBox="0 0 24 24" className="inline h-4 w-4 -mt-0.5 text-blue-400" fill="none" stroke="currentColor" strokeWidth={2} aria-label="Compartilhar">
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

  if (instalado) return <p className="text-xs text-green-400">App instalado! Procure o ícone do CustoKm na tela inicial.</p>;
  if (!visivel) return null;

  // Versão discreta: uma linha, mostrada só para quem já está logado no diário
  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2 text-xs text-gray-400">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon-192.png" alt="" className="h-6 w-6 shrink-0 rounded-md" />
      <p className="flex-1">
        {ios ? (
          <>
            Use como app: toque em <ShareIcon /> e em <strong className="text-gray-300">“Adicionar à Tela de Início”</strong>.
          </>
        ) : (
          <>Use o diário como app, direto da tela inicial.</>
        )}
      </p>
      {!ios && (
        <button onClick={instalar} className="shrink-0 rounded-lg bg-green-500/15 px-2.5 py-1 font-semibold text-green-400 hover:bg-green-500/25">
          Instalar
        </button>
      )}
      <button onClick={dispensar} className="shrink-0 px-1 text-gray-600 hover:text-white" aria-label="Agora não">
        ×
      </button>
    </div>
  );
}
