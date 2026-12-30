import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type AccentName = 'neutral' | 'blue' | 'orange' | 'rose' | 'violet';

interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  setTheme: (mode: ThemeMode) => void;
  accent: AccentName;
  setAccent: (accent: AccentName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ACCENT_OPTIONS: { id: AccentName; label: string; swatch: string }[] = [
  { id: 'neutral', label: 'Neutral', swatch: '#18181b' },
  { id: 'blue', label: 'Blue', swatch: '#2563eb' },
  { id: 'orange', label: 'Orange', swatch: '#ea580c' },
  { id: 'rose', label: 'Rose', swatch: '#e11d48' },
  { id: 'violet', label: 'Violet', swatch: '#7c3aed' },
];

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('ac-theme');
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {}
    return 'light';
  });

  const [accent, setAccentState] = useState<AccentName>(() => {
    try {
      const saved = localStorage.getItem('ac-accent');
      if (
        saved === 'neutral' ||
        saved === 'blue' ||
        saved === 'orange' ||
        saved === 'rose' ||
        saved === 'violet'
      ) {
        return saved;
      }
    } catch {}
    return 'neutral';
  });

  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const next: 'light' | 'dark' =
        theme === 'system' ? (mq.matches ? 'dark' : 'light') : theme;
      setResolvedTheme(next);
      document.documentElement.classList.toggle('dark', next === 'dark');
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    try {
      localStorage.setItem('ac-accent', accent);
    } catch {}
  }, [accent]);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    try {
      localStorage.setItem('ac-theme', mode);
    } catch {}
  };

  const setAccent = (next: AccentName) => {
    setAccentState(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, accent, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
