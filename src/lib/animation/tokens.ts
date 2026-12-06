import type { ExperienceTier } from '@/lib/performance/tier';

export const MOTION_EASING = {
  precision: [0.22, 1, 0.36, 1] as const,
  standard: [0.25, 0.1, 0.25, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
};

export const MOTION_DURATION = {
  micro: 0.16,
  standard: 0.32,
  entrance: 0.6,
  cinematic: 1.05,
} as const;

export const MOTION_SPRING = {
  snappy: { type: 'spring' as const, stiffness: 380, damping: 30, mass: 0.85 },
  gentle: { type: 'spring' as const, stiffness: 240, damping: 26, mass: 0.9 },
};

export interface TierMotionProfile {
  tier: ExperienceTier;
  animate: boolean;
  allowParticles: boolean;
  allowPointerGlow: boolean;
  durationScale: number;
}

export function getTierMotionProfile(tier: ExperienceTier): TierMotionProfile {
  if (tier === 'lite') {
    return {
      tier,
      animate: false,
      allowParticles: false,
      allowPointerGlow: false,
      durationScale: 0,
    };
  }
  if (tier === 'balanced') {
    return {
      tier,
      animate: true,
      allowParticles: false,
      allowPointerGlow: false,
      durationScale: 0.85,
    };
  }
  return {
    tier,
    animate: true,
    allowParticles: true,
    allowPointerGlow: true,
    durationScale: 1,
  };
}
