import { Gauge, Sparkles, ZapOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  TIER_CHANGE_EVENT,
  applyExperienceTier,
  getCurrentExperienceTier,
  getStoredTierPreference,
  type ExperienceTier,
  type TierPreference,
} from '@/lib/performance/tier';
import { cn } from '@/lib/utils';

const ORDER: TierPreference[] = ['auto', 'high', 'balanced', 'lite'];

export function ExperienceTierControl({ className }: { className?: string }) {
  const [preference, setPreference] = useState<TierPreference>('auto');
  const [tier, setTier] = useState<ExperienceTier>('balanced');

  useEffect(() => {
    setPreference(getStoredTierPreference());
    setTier(getCurrentExperienceTier());

    const onTierChange = (event: Event) => {
      const detail = (event as CustomEvent<{ tier?: ExperienceTier; preference?: TierPreference }>)
        .detail;
      if (detail?.tier) setTier(detail.tier);
      if (detail?.preference) setPreference(detail.preference);
    };

    window.addEventListener(TIER_CHANGE_EVENT, onTierChange);
    return () => window.removeEventListener(TIER_CHANGE_EVENT, onTierChange);
  }, []);

  const cycleTier = () => {
    const idx = ORDER.indexOf(preference);
    const next = ORDER[(idx + 1) % ORDER.length] ?? 'auto';
    const resolved = applyExperienceTier(next);
    setPreference(next);
    setTier(resolved);
  };

  const Icon = tier === 'lite' ? ZapOff : tier === 'high' ? Sparkles : Gauge;
  const label = preference === 'auto' ? `Auto (${tier})` : tier;

  return (
    <button
      type="button"
      onClick={cycleTier}
      data-testid="experience-tier-toggle"
      aria-label={`Experience quality mode: ${label}. Click to cycle between Auto, High, Balanced, and Lite data-saver mode.`}
      title="Adaptive Motion & Data-Saver Mode (Auto / High / Balanced / Lite)"
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 text-xs font-medium capitalize text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
        tier === 'lite' && 'border-[var(--accent-secondary)] text-[var(--accent-secondary-text)]',
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
