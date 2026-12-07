import { Maximize2 } from 'lucide-react';
import { dispatchOpenSpotlight } from '@/components/products/ProductSpotlightDialog';
import { cn } from '@/lib/utils';

interface SpotlightTriggerButtonProps {
  slug: string;
  productName: string;
  className?: string;
}

export function SpotlightTriggerButton({
  slug,
  productName,
  className,
}: SpotlightTriggerButtonProps) {
  return (
    <button
      type="button"
      onClick={(event) => dispatchOpenSpotlight(slug, event.currentTarget)}
      data-testid={`spotlight-trigger-${slug}`}
      className={cn(
        'inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)]',
        className,
      )}
    >
      <Maximize2 className="h-3.5 w-3.5 text-[var(--accent-secondary-text)]" aria-hidden="true" />
      <span>Open {productName} Spotlight</span>
    </button>
  );
}
