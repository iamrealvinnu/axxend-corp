export const FEATURE_FLAGS = {
  /**
   * Phase 1 scope restricts public routing strictly to `/` and `/products/`.
   * Secondary navigation labels remain visible and non-navigable.
   */
  phase1PublicRoutesOnly: true,
  enableOptionalWebGLCore: false, // Progressive SVG/Anime.js Intelligence Core delivers <150KB JS budget cleanly
  enableInteractiveDemos: true,
  enableCmsLocalPreviewNotice: true,
} as const;
