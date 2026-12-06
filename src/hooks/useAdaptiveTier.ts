import { useEffect, useState } from 'react';
import {
  TIER_CHANGE_EVENT,
  getCurrentExperienceTier,
  type ExperienceTier,
} from '@/lib/performance/tier';

export interface AdaptiveTierState {
  tier: ExperienceTier;
  isHigh: boolean;
  isBalanced: boolean;
  isLite: boolean;
  reducedMotion: boolean;
  pageHidden: boolean;
}

export function useAdaptiveTier(): AdaptiveTierState {
  const [tier, setTier] = useState<ExperienceTier>('balanced');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);

  useEffect(() => {
    const syncFromDom = () => {
      setTier(getCurrentExperienceTier());
      setReducedMotion(document.documentElement.getAttribute('data-reduced-motion') === 'true');
      setPageHidden(document.visibilityState === 'hidden');
    };

    syncFromDom();

    const onTierChange = (event: Event) => {
      const detail = (event as CustomEvent<{ tier?: ExperienceTier; reducedMotion?: boolean }>)
        .detail;
      if (detail?.tier) setTier(detail.tier);
      if (typeof detail?.reducedMotion === 'boolean') setReducedMotion(detail.reducedMotion);
    };

    const onVisibility = () => {
      setPageHidden(document.visibilityState === 'hidden');
    };

    window.addEventListener(TIER_CHANGE_EVENT, onTierChange);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener(TIER_CHANGE_EVENT, onTierChange);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return {
    tier,
    isHigh: tier === 'high',
    isBalanced: tier === 'balanced',
    isLite: tier === 'lite',
    reducedMotion,
    pageHidden,
  };
}
