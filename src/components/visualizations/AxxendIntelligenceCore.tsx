import { animate, createDrawable, createTimeline } from 'animejs';
import { useEffect, useId, useRef } from 'react';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { cn } from '@/lib/utils';

export type CoreMode =
  | 'hero'
  | 'ai'
  | 'predictive'
  | 'engineering'
  | 'automation'
  | 'products'
  | 'infrastructure'
  | 'global';

interface AxxendIntelligenceCoreProps {
  mode?: CoreMode;
  className?: string;
  compact?: boolean;
}

const MODE_META: Record<
  CoreMode,
  {
    accentVar: string;
    secondaryVar: string;
    ringTilt: number;
    activeNodes: number[];
    code: string;
  }
> = {
  hero: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-secondary)',
    ringTilt: 0,
    activeNodes: [0, 1, 2, 3, 4, 5],
    code: 'CORE // INTELLIGENCE IN MOTION',
  },
  ai: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-secondary)',
    ringTilt: 18,
    activeNodes: [0, 1, 4],
    code: 'NODE 01 // APPLIED AI MATRIX',
  },
  predictive: {
    accentVar: 'var(--accent-secondary)',
    secondaryVar: 'var(--accent-premium)',
    ringTilt: 32,
    activeNodes: [1, 2, 5],
    code: 'NODE 02 // PREDICTIVE TELEMETRY',
  },
  products: {
    accentVar: 'var(--accent-premium)',
    secondaryVar: 'var(--accent-primary)',
    ringTilt: 45,
    activeNodes: [0, 2, 3, 5],
    code: 'NODE 03 // PRODUCT MODULES',
  },
  automation: {
    accentVar: 'var(--accent-secondary)',
    secondaryVar: 'var(--accent-primary)',
    ringTilt: -24,
    activeNodes: [0, 3, 4],
    code: 'NODE 04 // WORKFLOW CONTROL',
  },
  infrastructure: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-premium)',
    ringTilt: -42,
    activeNodes: [2, 3, 4],
    code: 'NODE 05 // CLOUD FOUNDATION',
  },
  engineering: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-secondary)',
    ringTilt: 60,
    activeNodes: [1, 3, 5],
    code: 'NODE 06 // MODULAR SYSTEMS',
  },
  global: {
    accentVar: 'var(--accent-secondary)',
    secondaryVar: 'var(--accent-primary)',
    ringTilt: 12,
    activeNodes: [0, 1, 2, 3, 4, 5],
    code: 'MESH // ACCRA · PORT LOUIS · MONROVIA',
  },
};

const PERIPHERAL_NODES = [
  { cx: 240, cy: 52, label: 'AI' },
  { cx: 403, cy: 146, label: 'ML' },
  { cx: 403, cy: 334, label: 'APP' },
  { cx: 240, cy: 428, label: 'SYS' },
  { cx: 77, cy: 334, label: 'OPS' },
  { cx: 77, cy: 146, label: 'NET' },
];

/**
 * Axxend Intelligence Core — Signature Geometric X-Orbital Visual System.
 * Baseline SVG renders cleanly without JS. Anime.js v4 enhances path drawing,
 * orbital tracking, and signal pulses when device tier permits.
 */
export function AxxendIntelligenceCore({
  mode = 'hero',
  className,
  compact = false,
}: AxxendIntelligenceCoreProps) {
  const uid = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);
  const { isLite, isHigh, reducedMotion, pageHidden } = useAdaptiveTier();
  const meta = MODE_META[mode];
  const shouldAnimate = !isLite && !reducedMotion && !pageHidden;

  useEffect(() => {
    const rootEl = containerRef.current;
    if (!rootEl || !shouldAnimate) return;

    let isInViewport = true;
    const drawTargets = rootEl.querySelectorAll<SVGGeometryElement>('.core-draw-path');
    const pulseNodes = rootEl.querySelectorAll<SVGCircleElement>('.core-pulse-node');
    const orbitRing = rootEl.querySelector<SVGGElement>('.core-orbit-rotator');
    const signalDots = rootEl.querySelectorAll<SVGCircleElement>('.core-signal-dot');

    const tl = createTimeline({
      defaults: { ease: 'outExpo', duration: 900 },
      autoplay: true,
    });

    if (drawTargets.length > 0) {
      tl.add(createDrawable(drawTargets), {
        draw: ['0 0', '0 1'],
        delay: (_el, index) => (index ?? 0) * 90,
        duration: 950,
      });
    }

    const loopAnimations: Array<{ pause: () => void; play: () => void; revert?: () => void }> = [];

    if (orbitRing) {
      loopAnimations.push(
        animate(orbitRing, {
          rotate: [meta.ringTilt, meta.ringTilt + 360],
          duration: isHigh ? 36000 : 48000,
          ease: 'linear',
          loop: true,
        }),
      );
    }

    if (pulseNodes.length > 0) {
      loopAnimations.push(
        animate(pulseNodes, {
          scale: [1, 1.35, 1],
          opacity: [0.55, 1, 0.55],
          duration: 2600,
          delay: (_el, index) => (index ?? 0) * 320,
          ease: 'inOutSine',
          loop: true,
        }),
      );
    }

    if (isHigh && signalDots.length > 0) {
      loopAnimations.push(
        animate(signalDots, {
          opacity: [0.15, 0.95, 0.15],
          r: [2.5, 4.5, 2.5],
          duration: 2100,
          delay: (_el, index) => (index ?? 0) * 380,
          ease: 'inOutQuad',
          loop: true,
        }),
      );
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInViewport = entry.isIntersecting;
        for (const anim of loopAnimations) {
          if (isInViewport) {
            anim.play();
          } else {
            anim.pause();
          }
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(rootEl);

    return () => {
      observer.disconnect();
      tl.revert();
      for (const anim of loopAnimations) {
        anim.pause();
        anim.revert?.();
      }
    };
  }, [shouldAnimate, isHigh, mode, meta.ringTilt]);

  return (
    <div
      ref={containerRef}
      data-core-mode={mode}
      className={cn(
        'relative select-none overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:p-6',
        compact ? 'aspect-square max-w-[340px]' : 'aspect-square w-full max-w-[520px]',
        className,
      )}
    >
      {/* Subtle architectural radial field (disabled blur/glow overhead in Lite) */}
      {!isLite && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${meta.accentVar}22 0%, ${meta.secondaryVar}12 36%, transparent 70%)`,
          }}
        />
      )}

      {/* Telemetry Header Strip */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
        <span className="truncate font-mono">{meta.code}</span>
        <span className="inline-flex items-center gap-1.5 font-mono uppercase text-[var(--accent-secondary-text)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]"
            aria-hidden="true"
          />
          {isLite ? 'LITE' : isHigh ? 'HIGH' : 'BALANCED'}
        </span>
      </div>

      {/* Decorative Geometric X-Orbital SVG */}
      <svg
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="relative z-10 h-full w-full"
      >
        <defs>
          <linearGradient
            id={`xgrad-a-${uid}`}
            x1="70"
            y1="70"
            x2="410"
            y2="410"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={meta.accentVar} />
            <stop offset="50%" stopColor={meta.secondaryVar} />
            <stop offset="100%" stopColor={meta.accentVar} />
          </linearGradient>
          <linearGradient
            id={`xgrad-b-${uid}`}
            x1="410"
            y1="70"
            x2="70"
            y2="410"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={meta.secondaryVar} />
            <stop offset="100%" stopColor="var(--accent-premium)" />
          </linearGradient>
        </defs>

        {/* Static Architectural Blueprint Crosshairs */}
        <line
          x1="240"
          y1="22"
          x2="240"
          y2="458"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="22"
          y1="240"
          x2="458"
          y2="240"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="240" cy="240" r="188" stroke="var(--border-subtle)" strokeWidth="1" />
        <circle
          cx="240"
          cy="240"
          r="126"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="240" cy="240" r="68" stroke="var(--border-subtle)" strokeWidth="1" />

        {/* Hexagonal Infrastructure Frame */}
        <polygon
          className="core-draw-path"
          points="240,52 403,146 403,334 240,428 77,334 77,146"
          stroke={meta.accentVar}
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />

        {/* Rotating Calibrated Telemetry Ring */}
        <g className="core-orbit-rotator" style={{ transformOrigin: '240px 240px' }}>
          <circle
            cx="240"
            cy="240"
            r="158"
            stroke={meta.secondaryVar}
            strokeWidth="1.5"
            strokeOpacity="0.55"
            strokeDasharray="38 22 10 22"
          />
          <circle cx="240" cy="82" r="4" fill={meta.secondaryVar} />
          <circle cx="240" cy="398" r="3.5" fill="var(--accent-premium)" />
        </g>

        {/* Interlocking Signature X-Lattice Vectors */}
        <path
          className="core-draw-path"
          d="M 102 102 L 240 240 L 378 378"
          stroke={`url(#xgrad-a-${uid})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          className="core-draw-path"
          d="M 378 102 L 240 240 L 102 378"
          stroke={`url(#xgrad-b-${uid})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Secondary Precision Offset X Brackets (Echoing Dual Ascending Figures) */}
        <path
          className="core-draw-path"
          d="M 142 84 L 240 198 L 338 84"
          stroke={meta.accentVar}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.8"
        />
        <path
          className="core-draw-path"
          d="M 142 396 L 240 282 L 338 396"
          stroke={meta.secondaryVar}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.7"
        />

        {/* Mode-Specific Inner Geometry */}
        {mode === 'engineering' && (
          <rect
            x="176"
            y="176"
            width="128"
            height="128"
            rx="16"
            stroke="var(--accent-primary)"
            strokeWidth="1.75"
            strokeDasharray="8 4"
          />
        )}
        {mode === 'automation' && (
          <path
            d="M 136 240 H 344 M 322 222 L 344 240 L 322 258"
            stroke="var(--accent-secondary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {mode === 'global' && (
          <>
            <ellipse
              cx="240"
              cy="240"
              rx="188"
              ry="74"
              stroke="var(--accent-secondary)"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
            <ellipse
              cx="240"
              cy="240"
              rx="74"
              ry="188"
              stroke="var(--accent-primary)"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
          </>
        )}

        {/* Spokes & Peripheral Domain Nodes */}
        {PERIPHERAL_NODES.map((node, index) => {
          const active = meta.activeNodes.includes(index);
          const midX = (240 + node.cx) / 2;
          const midY = (240 + node.cy) / 2;
          return (
            <g key={node.label}>
              <line
                x1="240"
                y1="240"
                x2={node.cx}
                y2={node.cy}
                stroke={active ? meta.accentVar : 'var(--border-subtle)'}
                strokeWidth={active ? '1.5' : '1'}
                strokeOpacity={active ? '0.65' : '0.45'}
              />
              {active && (
                <circle
                  className="core-signal-dot"
                  cx={midX}
                  cy={midY}
                  r="3"
                  fill={meta.secondaryVar}
                />
              )}
              <circle
                className={active ? 'core-pulse-node' : undefined}
                cx={node.cx}
                cy={node.cy}
                r={active ? '16' : '12'}
                fill="var(--bg-secondary)"
                stroke={active ? meta.secondaryVar : 'var(--border-strong)'}
                strokeWidth={active ? '2' : '1.25'}
                style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r={active ? '4.5' : '3'}
                fill={active ? meta.secondaryVar : 'var(--text-muted)'}
              />
            </g>
          );
        })}

        {/* Central Nexus Core */}
        <circle
          cx="240"
          cy="240"
          r="24"
          fill="var(--bg-primary)"
          stroke={meta.accentVar}
          strokeWidth="2.5"
        />
        <circle cx="240" cy="240" r="9" fill={meta.secondaryVar} />
      </svg>
    </div>
  );
}
