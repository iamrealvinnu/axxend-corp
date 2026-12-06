import { describe, expect, it } from 'vitest';
import { resolveExperienceTier } from '@/lib/performance/tier';
import { resolveTheme } from '@/lib/theme/theme';

describe('Theme resolution', () => {
  it('respects explicit preferences over system default', () => {
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(resolveTheme('light', true)).toBe('light');
  });

  it('falls back to system preference when preference is system', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });
});

describe('Adaptive experience tier heuristic', () => {
  const capableDesktop = {
    prefersReducedMotion: false,
    saveData: false,
    effectiveType: '4g',
    hardwareConcurrency: 8,
    deviceMemory: 16,
    hasFinePointer: true,
  };

  it('selects HIGH for capable desktop hardware without constraints', () => {
    expect(resolveExperienceTier('auto', capableDesktop)).toBe('high');
  });

  it('selects LITE when reduced motion or Save-Data or slow network is active', () => {
    expect(resolveExperienceTier('auto', { ...capableDesktop, prefersReducedMotion: true })).toBe(
      'lite',
    );
    expect(resolveExperienceTier('auto', { ...capableDesktop, saveData: true })).toBe('lite');
    expect(resolveExperienceTier('auto', { ...capableDesktop, effectiveType: '3g' })).toBe('lite');
    expect(resolveExperienceTier('auto', { ...capableDesktop, deviceMemory: 2 })).toBe('lite');
    expect(resolveExperienceTier('auto', { ...capableDesktop, hardwareConcurrency: 2 })).toBe(
      'lite',
    );
  });

  it('selects BALANCED on coarse pointer or moderate hardware', () => {
    expect(resolveExperienceTier('auto', { ...capableDesktop, hasFinePointer: false })).toBe(
      'balanced',
    );
    expect(resolveExperienceTier('auto', { ...capableDesktop, hardwareConcurrency: 4 })).toBe(
      'balanced',
    );
  });

  it('honors explicit user tier overrides', () => {
    expect(resolveExperienceTier('lite', capableDesktop)).toBe('lite');
    expect(resolveExperienceTier('high', { ...capableDesktop, saveData: true })).toBe('high');
  });
});
