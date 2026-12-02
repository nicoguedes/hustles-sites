'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
}>({ theme: 'light', toggle: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  // Só sincroniza a classe/localStorage depois de ler a preferência salva. Sem isso, o
  // segundo efeito rodava com 'light' na montagem, removia a classe `dark` aplicada pelo
  // script inline (piscada clara) e gravava 'light' no localStorage.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial: Theme = 'light';
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') initial = stored;
      else if (window.matchMedia('(prefers-color-scheme: dark)').matches) initial = 'dark';
    } catch {
      initial = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    setTheme(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, ready]);

  // Grava a preferência apenas quando o usuário alterna (não persiste o tema do sistema).
  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // modo privado / storage bloqueado
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
