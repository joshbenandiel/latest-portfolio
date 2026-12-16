export const MEDIA = {
  /** Phones and visitors who prefer reduced motion get still images instead of live 3D. */
  live3D: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  /** The main way to point is a mouse or trackpad, not a finger. */
  mouse: "(hover: hover) and (pointer: fine)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;
