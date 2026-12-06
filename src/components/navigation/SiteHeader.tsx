import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Lock, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { isNavItemCurrent } from '@/config/navigation';
import { SITE_DEFAULTS } from '@/config/site';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import type { NavItem } from '@/types/content';
import { cn } from '@/lib/utils';
import { ExperienceTierControl } from '@/components/ui/ExperienceTierControl';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface SiteHeaderProps {
  navItems: NavItem[];
  currentPathname: string;
}

export function SiteHeader({ navItems, currentPathname }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isLite, reducedMotion } = useAdaptiveTier();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const disableMotion = isLite || reducedMotion;

  return (
    <header
      data-scrolled={scrolled ? 'true' : 'false'}
      className={cn(
        'sticky top-0 z-[var(--z-header)] w-full border-b transition-all duration-300',
        scrolled
          ? 'axxend-backdrop-blur border-[var(--border-subtle)] bg-[var(--surface-glass)] py-2.5 backdrop-blur-md shadow-[var(--shadow-sm)]'
          : 'border-transparent bg-[var(--bg-primary)]/90 py-4',
      )}
    >
      <div className="axxend-container flex items-center justify-between gap-4">
        {/* Official Brand Logo (theme-aware via CSS without hydration flash) */}
        <a
          href="/"
          className="group inline-flex shrink-0 items-center gap-3 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
          aria-label="Axxend Corporation — Return to Home"
        >
          <img
            src={SITE_DEFAULTS.darkLogoPath}
            alt="Axxend Corporation"
            width={132}
            height={69}
            className="logo-for-dark h-8 w-auto transition-transform duration-200 group-hover:scale-[1.02] sm:h-9"
          />
          <img
            src={SITE_DEFAULTS.lightLogoPath}
            alt="Axxend Corporation"
            width={132}
            height={69}
            className="logo-for-light h-8 w-auto transition-transform duration-200 group-hover:scale-[1.02] sm:h-9"
          />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2 py-1">
            {navItems.map((item) => {
              const isCurrent = isNavItemCurrent(item, currentPathname);
              if (!item.active) {
                return (
                  <li key={item.id}>
                    <span
                      aria-disabled="true"
                      data-nav-inactive="true"
                      title={item.phaseNote ?? 'Planned for a future phase'}
                      className="nav-item-inactive inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--text-muted)]"
                    >
                      {item.label}
                    </span>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                      isCurrent
                        ? 'border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-xs'
                        : 'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                    )}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {isCurrent && (
                      <span
                        className="relative z-10 h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Controls & Mobile Trigger */}
        <div className="flex items-center gap-2">
          <ExperienceTierControl className="hidden md:inline-flex" />
          <ThemeToggle reducedMotion={disableMotion} />

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                data-testid="mobile-menu-trigger"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[var(--z-drawer)] bg-black/65 backdrop-blur-xs" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-[var(--z-modal)] flex w-full max-w-sm flex-col justify-between border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-[var(--shadow-lg)] focus:outline-none"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                    <Dialog.Title className="font-display text-base font-semibold text-[var(--text-primary)]">
                      Navigation
                    </Dialog.Title>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close navigation menu"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile Navigation" className="mt-6">
                    <ul className="space-y-2">
                      {navItems.map((item) => {
                        const isCurrent = isNavItemCurrent(item, currentPathname);
                        if (!item.active) {
                          return (
                            <li key={item.id}>
                              <div
                                aria-disabled="true"
                                data-nav-inactive="true"
                                className="nav-item-inactive flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-[var(--text-muted)]"
                              >
                                <span>{item.label}</span>
                                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] uppercase tracking-wider">
                                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                                  Phase 2
                                </span>
                              </div>
                            </li>
                          );
                        }

                        return (
                          <li key={item.id}>
                            <a
                              href={item.href}
                              aria-current={isCurrent ? 'page' : undefined}
                              onClick={() => setMobileOpen(false)}
                              className={cn(
                                'flex items-center justify-between rounded-xl border px-4 py-3 text-base font-medium transition-colors',
                                isCurrent
                                  ? 'border-[var(--accent-primary)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                              )}
                            >
                              <span>{item.label}</span>
                              <ArrowUpRight
                                className="h-4 w-4 text-[var(--accent-primary-text)]"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>

                <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      Appearance
                    </span>
                    <ThemeToggle reducedMotion={disableMotion} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      Performance Tier
                    </span>
                    <ExperienceTierControl />
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    Phase 1 focuses on Home and the Products Exhibition. Additional routes roll out
                    in Phase 2.
                  </p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
