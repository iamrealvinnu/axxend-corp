import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  THEME_CHANGE_EVENT,
  applyThemePreference,
  getCurrentResolvedTheme,
  type ThemeMode,
} from '@/lib/theme/theme';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  reducedMotion?: boolean;
  className?: string;
}

export function ThemeToggle({ reducedMotion = false, className }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    setTheme(getCurrentResolvedTheme());
    const handleChange = (event: Event) => {
      const detail = (event as CustomEvent<{ theme?: ThemeMode }>).detail;
      if (detail?.theme) {
        setTheme(detail.theme);
      } else {
        setTheme(getCurrentResolvedTheme());
      }
    };
    window.addEventListener(THEME_CHANGE_EVENT, handleChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, handleChange);
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    const resolved = applyThemePreference(next);
    setTheme(resolved);
  };

  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      aria-pressed={isLight}
      data-testid="theme-toggle"
      className={cn(
        'relative inline-flex h-9 w-[66px] items-center justify-between rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]',
        className,
      )}
    >
      {/* Sliding GPU Pill */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-1 left-1 h-[26px] w-[26px] rounded-full bg-[var(--accent-primary-fill)] shadow-sm',
          !reducedMotion && 'transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isLight ? 'translate-x-[30px]' : 'translate-x-0',
        )}
      />

      <span
        className={cn(
          'relative z-10 inline-flex h-[26px] w-[26px] items-center justify-center rounded-full transition-colors',
          !isLight ? 'text-white' : 'text-[var(--text-muted)]',
        )}
        aria-hidden="true"
      >
        <Moon className="h-3.5 w-3.5" />
      </span>

      <span
        className={cn(
          'relative z-10 inline-flex h-[26px] w-[26px] items-center justify-center rounded-full transition-colors',
          isLight ? 'text-white' : 'text-[var(--text-muted)]',
        )}
        aria-hidden="true"
      >
        <Sun className="h-3.5 w-3.5" />
      </span>

      <span className="sr-only">
        Current theme: {theme}. Activate to switch to {isLight ? 'dark' : 'light'} mode.
      </span>
    </button>
  );
}
