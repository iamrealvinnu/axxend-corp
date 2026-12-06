export type ExperienceTier = 'high' | 'balanced' | 'lite';
export type TierPreference = 'auto' | ExperienceTier;

export const TIER_STORAGE_KEY = 'axxend-experience-tier';
export const TIER_CHANGE_EVENT = 'axxend:tier-change';

export interface CapabilitySignals {
  prefersReducedMotion: boolean;
  saveData: boolean;
  effectiveType?: string;
  hardwareConcurrency?: number;
  deviceMemory?: number;
  hasFinePointer: boolean;
}

/**
 * Pure, testable heuristic classifying the current environment into HIGH, BALANCED, or LITE.
 * Never infers device capability from screen width alone.
 */
export function resolveExperienceTier(
  preference: TierPreference,
  signals: CapabilitySignals,
): ExperienceTier {
  if (preference === 'lite' || preference === 'balanced' || preference === 'high') {
    return preference;
  }

  if (signals.prefersReducedMotion || signals.saveData) {
    return 'lite';
  }

  const net = signals.effectiveType?.toLowerCase();
  if (net === 'slow-2g' || net === '2g' || net === '3g') {
    return 'lite';
  }

  if (typeof signals.deviceMemory === 'number' && signals.deviceMemory <= 2) {
    return 'lite';
  }

  if (typeof signals.hardwareConcurrency === 'number' && signals.hardwareConcurrency <= 2) {
    return 'lite';
  }

  if (
    (typeof signals.hardwareConcurrency === 'number' && signals.hardwareConcurrency <= 4) ||
    (typeof signals.deviceMemory === 'number' && signals.deviceMemory <= 4) ||
    !signals.hasFinePointer
  ) {
    return 'balanced';
  }

  return 'high';
}

export function gatherCapabilitySignals(): CapabilitySignals {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      prefersReducedMotion: false,
      saveData: false,
      hasFinePointer: true,
    };
  }

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasFinePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  return {
    prefersReducedMotion,
    saveData: Boolean(nav.connection?.saveData),
    effectiveType: nav.connection?.effectiveType,
    hardwareConcurrency:
      typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : undefined,
    deviceMemory: typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined,
    hasFinePointer,
  };
}

export function isValidTierPreference(value: unknown): value is TierPreference {
  return value === 'auto' || value === 'high' || value === 'balanced' || value === 'lite';
}

export function getStoredTierPreference(): TierPreference {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(TIER_STORAGE_KEY);
    return isValidTierPreference(raw) ? raw : 'auto';
  } catch {
    return 'auto';
  }
}

export function getCurrentExperienceTier(): ExperienceTier {
  if (typeof document === 'undefined') return 'balanced';
  const attr = document.documentElement.getAttribute('data-tier');
  if (attr === 'high' || attr === 'balanced' || attr === 'lite') {
    return attr;
  }
  return 'balanced';
}

export function applyExperienceTier(preference: TierPreference): ExperienceTier {
  const signals = gatherCapabilitySignals();
  const tier = resolveExperienceTier(preference, signals);

  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.setAttribute('data-tier', tier);
    root.setAttribute('data-tier-preference', preference);
    root.setAttribute('data-reduced-motion', signals.prefersReducedMotion ? 'true' : 'false');
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(TIER_STORAGE_KEY, preference);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(
      new CustomEvent(TIER_CHANGE_EVENT, {
        detail: { tier, preference, reducedMotion: signals.prefersReducedMotion },
      }),
    );
  }

  return tier;
}
