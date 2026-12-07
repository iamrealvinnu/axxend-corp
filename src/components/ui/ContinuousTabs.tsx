import { LayoutGroup, motion } from 'motion/react';
import { useId } from 'react';
import { cn } from '@/lib/utils';

export interface TabOption {
  id: string;
  label: string;
  count?: number;
}

interface ContinuousTabsProps {
  options: TabOption[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Architectural segmented tab strip adapted from Watermelon UI Continuous Tabs
 * for Axxend's precision filter and stage controls.
 */
export function ContinuousTabs({
  options,
  value,
  onChange,
  ariaLabel,
  reducedMotion = false,
  className,
}: ContinuousTabsProps) {
  const groupId = useId();

  return (
    <LayoutGroup id={groupId}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          'inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 p-1.5 sm:rounded-full',
          className,
        )}
      >
        {options.map((option) => {
          const isActive = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(option.id)}
              className={cn(
                'relative inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium tracking-tight transition-colors sm:text-sm',
                isActive
                  ? 'text-[var(--bg-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={`tab-pill-${groupId}`}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 390, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-[var(--text-primary)] shadow-[var(--shadow-sm)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{option.label}</span>
              {typeof option.count === 'number' && (
                <span
                  className={cn(
                    'relative z-10 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                    isActive
                      ? 'bg-[var(--bg-primary)]/18 text-[var(--bg-primary)]'
                      : 'bg-[var(--surface-inset)] text-[var(--text-muted)]',
                  )}
                >
                  {option.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
