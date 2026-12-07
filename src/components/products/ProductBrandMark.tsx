import { withBase } from '@/config/site';
import { ProductEmblem, type ProductEmblemKind } from '@/components/products/ProductEmblem';
import { cn } from '@/lib/utils';

interface ProductBrandMarkProps {
  name: string;
  accentToken: ProductEmblemKind;
  logo?: string;
  logoDark?: string;
  logoIcon?: string;
  mode?: 'wordmark' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  accentVar?: string;
  className?: string;
}

const WORDMARK_SIZE_CLASSES: Record<NonNullable<ProductBrandMarkProps['size']>, string> = {
  sm: 'h-6 w-auto max-w-[168px] sm:h-7',
  md: 'h-8 w-auto max-w-[220px] sm:h-10',
  lg: 'h-10 w-auto max-w-[260px] sm:h-12',
};

const ICON_SIZE_CLASSES: Record<NonNullable<ProductBrandMarkProps['size']>, string> = {
  sm: 'h-5 w-5',
  md: 'h-8 w-8 sm:h-9 sm:w-9',
  lg: 'h-10 w-10 sm:h-12 sm:w-12',
};

/**
 * Renders the official transparent brand logo when supplied (with zero container
 * plates or boxes) and falls back gracefully to the geometric ProductEmblem vector.
 */
export function ProductBrandMark({
  name,
  accentToken,
  logo,
  logoDark,
  logoIcon,
  mode = 'wordmark',
  size = 'md',
  accentVar,
  className,
}: ProductBrandMarkProps) {
  if (mode === 'icon') {
    if (logoIcon) {
      return (
        <img
          src={withBase(logoIcon)}
          alt={`${name} icon`}
          width={36}
          height={36}
          loading="lazy"
          decoding="async"
          className={cn(ICON_SIZE_CLASSES[size], 'shrink-0 object-contain', className)}
        />
      );
    }

    return (
      <ProductEmblem
        kind={accentToken}
        size={size === 'lg' ? 'md' : size === 'sm' ? 'xs' : 'sm'}
        accentVar={accentVar}
        className={className}
      />
    );
  }

  if (logo) {
    const imgClass = cn(WORDMARK_SIZE_CLASSES[size], 'object-contain');
    const resolvedDark = logoDark ?? logo;
    if (resolvedDark !== logo) {
      return (
        <span className={cn('inline-flex items-center', className)}>
          <img
            src={withBase(resolvedDark)}
            alt={`${name} official logo`}
            width={160}
            height={48}
            loading="lazy"
            decoding="async"
            className={cn('logo-for-dark', imgClass)}
          />
          <img
            src={withBase(logo)}
            alt={`${name} official logo`}
            width={160}
            height={48}
            loading="lazy"
            decoding="async"
            className={cn('logo-for-light', imgClass)}
          />
        </span>
      );
    }

    return (
      <img
        src={withBase(logo)}
        alt={`${name} official logo`}
        width={215}
        height={40}
        loading="lazy"
        decoding="async"
        className={cn(imgClass, className)}
      />
    );
  }

  return (
    <ProductEmblem
      kind={accentToken}
      size={size === 'lg' ? 'lg' : size === 'sm' ? 'sm' : 'md'}
      accentVar={accentVar}
      className={className}
    />
  );
}
