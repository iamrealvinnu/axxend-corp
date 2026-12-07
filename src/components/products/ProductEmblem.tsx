import { cn } from '@/lib/utils';

export type ProductEmblemKind = 'healthneutron' | 'ivisit' | 'stratify' | 'enterprise';

interface ProductEmblemProps {
  kind: ProductEmblemKind;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  accentVar?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProductEmblemProps['size']>, string> = {
  xs: 'h-5 w-5',
  sm: 'h-7 w-7',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
};

const DEFAULT_ACCENT: Record<ProductEmblemKind, string> = {
  healthneutron: 'var(--product-healthneutron)',
  ivisit: 'var(--product-ivisit)',
  stratify: 'var(--product-stratify)',
  enterprise: 'var(--product-enterprise)',
};

/**
 * Shared geometric product emblem anchoring each flagship platform and the
 * modular Enterprise suite across both the Home showcase and the Products exhibition.
 */
export function ProductEmblem({ kind, size = 'md', accentVar, className }: ProductEmblemProps) {
  const strokeAccent = accentVar ?? DEFAULT_ACCENT[kind];

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn('axxend-product-emblem', SIZE_CLASSES[size], 'shrink-0', className)}
    >
      {kind === 'healthneutron' && (
        <>
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke={strokeAccent}
            strokeOpacity="0.28"
            strokeWidth="1.25"
            strokeDasharray="3 3"
          />
          <circle cx="24" cy="24" r="13.5" stroke={strokeAccent} strokeWidth="1.5" />
          <path
            d="M15.5 24.5h4.2l2.1-5 3.4 9.5 2.3-4.5h5"
            stroke={strokeAccent}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="38.5" cy="12" r="2.5" fill={strokeAccent} />
          <circle cx="10.5" cy="36" r="2" fill={strokeAccent} fillOpacity="0.6" />
        </>
      )}

      {kind === 'ivisit' && (
        <>
          <rect x="9" y="8" width="22" height="32" rx="4" stroke={strokeAccent} strokeWidth="1.5" />
          <path
            d="M25 14h11a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H25"
            stroke={strokeAccent}
            strokeOpacity="0.42"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="20" cy="20" r="3.5" stroke={strokeAccent} strokeWidth="1.5" />
          <path
            d="M14.5 31c1.2-2.8 3.1-4 5.5-4s4.3 1.2 5.5 4"
            stroke={strokeAccent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="33.5" cy="24" r="2.2" fill={strokeAccent} />
        </>
      )}

      {kind === 'stratify' && (
        <>
          <path
            d="M9 17.5 24 10l15 7.5L24 25 9 17.5Z"
            stroke={strokeAccent}
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill={strokeAccent}
            fillOpacity="0.1"
          />
          <path
            d="M11 25.5 24 32l13-6.5"
            stroke={strokeAccent}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 32.5 24 39l13-6.5"
            stroke={strokeAccent}
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="38" cy="17.5" r="2.2" fill={strokeAccent} />
        </>
      )}

      {kind === 'enterprise' && (
        <>
          <rect x="8" y="9" width="13" height="13" rx="3" stroke={strokeAccent} strokeWidth="1.5" />
          <rect
            x="27"
            y="8"
            width="13"
            height="13"
            rx="3"
            stroke={strokeAccent}
            strokeWidth="1.5"
            fill={strokeAccent}
            fillOpacity="0.14"
          />
          <rect
            x="8"
            y="27"
            width="13"
            height="13"
            rx="3"
            stroke={strokeAccent}
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <rect
            x="26"
            y="27"
            width="13"
            height="13"
            rx="3"
            stroke={strokeAccent}
            strokeWidth="1.5"
          />
          <path
            d="M21 15.5h6M14.5 22v5M32.5 21v6M21 33.5h5"
            stroke={strokeAccent}
            strokeOpacity="0.45"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
