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
    caption: string;
  }
> = {
  hero: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-premium)',
    ringTilt: 0,
    activeNodes: [0, 1, 2, 3, 4, 5],
    caption: 'Interconnected Enterprise Intelligence',
  },
  ai: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-secondary)',
    ringTilt: 18,
    activeNodes: [0, 1, 4],
    caption: 'Applied AI Architecture',
  },
  predictive: {
    accentVar: 'var(--accent-secondary)',
    secondaryVar: 'var(--accent-premium)',
    ringTilt: 32,
    activeNodes: [1, 2, 5],
    caption: 'Predictive Signal Systems',
  },
  products: {
    accentVar: 'var(--accent-premium)',
    secondaryVar: 'var(--accent-primary)',
    ringTilt: 45,
    activeNodes: [0, 2, 3, 5],
    caption: 'Unified Digital Product Suite',
  },
  automation: {
    accentVar: 'var(--accent-secondary)',
    secondaryVar: 'var(--accent-primary)',
    ringTilt: -24,
    activeNodes: [0, 3, 4],
    caption: 'Deterministic Workflow Control',
  },
  infrastructure: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-premium)',
    ringTilt: -42,
    activeNodes: [2, 3, 4],
    caption: 'Resilient Cloud Foundation',
  },
  engineering: {
    accentVar: 'var(--accent-primary)',
    secondaryVar: 'var(--accent-secondary)',
    ringTilt: 60,
    activeNodes: [1, 3, 5],
    caption: 'Modular Software Systems',
  },
  global: {
    accentVar: 'var(--accent-secondary)',
    secondaryVar: 'var(--accent-premium)',
    ringTilt: 12,
    activeNodes: [0, 1, 2, 3, 4, 5],
    caption: 'Accra · Port Louis · Monrovia',
  },
};

const PERIPHERAL_NODES = [
  { cx: 240, cy: 56, label: 'AI' },
  { cx: 399, cy: 148, label: 'ML' },
  { cx: 399, cy: 332, label: 'APP' },
  { cx: 240, cy: 424, label: 'SYS' },
  { cx: 81, cy: 332, label: 'OPS' },
  { cx: 81, cy: 148, label: 'NET' },
];

/**
 * Axxend Intelligence Core — Sculptural Kinetic X-Orbital Centerpiece.
 * Integrates directly onto the canvas without developer debug chrome.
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
          duration: isHigh ? 42000 : 54000,
          ease: 'linear',
          loop: true,
        }),
      );
    }

    if (pulseNodes.length > 0) {
      loopAnimations.push(
        animate(pulseNodes, {
          scale: [1, 1.28, 1],
          opacity: [0.6, 1, 0.6],
          duration: 3000,
          delay: (_el, index) => (index ?? 0) * 340,
          ease: 'inOutSine',
          loop: true,
        }),
      );
    }

    if (isHigh && signalDots.length > 0) {
      loopAnimations.push(
        animate(signalDots, {
          opacity: [0.2, 0.9, 0.2],
          r: [2.5, 4, 2.5],
          duration: 2400,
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
        for (const anim of loopAnimations) {
          if (entry.isIntersecting) {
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
        'relative flex select-none flex-col items-center justify-center',
        compact
          ? 'w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[320px]'
          : 'w-full max-w-[280px] sm:max-w-[360px] md:max-w-[400px] lg:max-w-[480px] xl:max-w-[500px]',
        className,
      )}
    >
      {/* Ambient Atmospheric Depth Aura */}
      {!isLite && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full opacity-75 blur-2xl"
          style={{
            background: `radial-gradient(circle at 42% 38%, ${meta.accentVar}26 0%, ${meta.secondaryVar}1e 48%, transparent 74%)`,
          }}
        />
      )}

      {/* Sculptural X-Orbital Vector System */}
      <svg
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="relative z-10 h-auto w-full"
      >
        <defs>
          <radialGradient id={`core-aura-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={meta.secondaryVar} stopOpacity="0.18" />
            <stop offset="62%" stopColor={meta.accentVar} stopOpacity="0.06" />
            <stop offset="100%" stopColor={meta.accentVar} stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id={`xgrad-a-${uid}`}
            x1="90"
            y1="90"
            x2="390"
            y2="390"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={meta.accentVar} />
            <stop offset="52%" stopColor={meta.secondaryVar} />
            <stop offset="100%" stopColor={meta.accentVar} />
          </linearGradient>
          <linearGradient
            id={`xgrad-b-${uid}`}
            x1="390"
            y1="90"
            x2="90"
            y2="390"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={meta.secondaryVar} />
            <stop offset="100%" stopColor="var(--accent-primary)" />
          </linearGradient>
        </defs>

        {/* Soft Sculptural Discs */}
        <circle cx="240" cy="240" r="196" fill={`url(#core-aura-${uid})`} />
        <circle cx="240" cy="240" r="184" stroke="var(--border-subtle)" strokeWidth="1" />
        <circle cx="240" cy="240" r="132" stroke="var(--border-subtle)" strokeWidth="1" />
        <circle
          cx="240"
          cy="240"
          r="76"
          fill="var(--bg-secondary)"
          fillOpacity="0.65"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />

        {/* Architectural Hexagonal Ring */}
        <polygon
          className="core-draw-path"
          points="240,56 399,148 399,332 240,424 81,332 81,148"
          stroke={meta.accentVar}
          strokeOpacity="0.32"
          strokeWidth="1.25"
        />

        {/* Calibrated Orbital Sweep */}
        <g className="core-orbit-rotator" style={{ transformOrigin: '240px 240px' }}>
          <circle
            cx="240"
            cy="240"
            r="158"
            stroke={meta.secondaryVar}
            strokeWidth="1.35"
            strokeOpacity="0.52"
            strokeDasharray="64 34 14 34"
          />
          <circle cx="240" cy="82" r="4.5" fill={meta.secondaryVar} />
          <circle cx="240" cy="398" r="3.5" fill={meta.accentVar} />
        </g>

        {/* Sculptural Ascending X Ribbons */}
        <path
          className="core-draw-path"
          d="M 108 108 L 240 240 L 372 372"
          stroke={`url(#xgrad-a-${uid})`}
          strokeWidth="4.25"
          strokeLinecap="round"
        />
        <path
          className="core-draw-path"
          d="M 372 108 L 240 240 L 108 372"
          stroke={`url(#xgrad-b-${uid})`}
          strokeWidth="4.25"
          strokeLinecap="round"
        />

        {/* Echoing Ascending Chevrons */}
        <path
          className="core-draw-path"
          d="M 148 88 L 240 194 L 332 88"
          stroke={meta.accentVar}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.7"
        />
        <path
          className="core-draw-path"
          d="M 148 392 L 240 286 L 332 392"
          stroke={meta.secondaryVar}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.65"
        />

        {mode === 'engineering' && (
          <rect
            x="176"
            y="176"
            width="128"
            height="128"
            rx="20"
            stroke={meta.accentVar}
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
        )}
        {mode === 'global' && (
          <>
            <ellipse
              cx="240"
              cy="240"
              rx="184"
              ry="70"
              stroke={meta.secondaryVar}
              strokeOpacity="0.4"
              strokeWidth="1.25"
            />
            <ellipse
              cx="240"
              cy="240"
              rx="70"
              ry="184"
              stroke={meta.accentVar}
              strokeOpacity="0.4"
              strokeWidth="1.25"
            />
          </>
        )}

        {/* Peripheral Domain Medallions */}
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
                strokeWidth={active ? '1.35' : '1'}
                strokeOpacity={active ? '0.45' : '0.35'}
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
                r={active ? '14' : '10'}
                fill="var(--bg-secondary)"
                stroke={active ? meta.secondaryVar : 'var(--border-strong)'}
                strokeWidth={active ? '1.75' : '1.25'}
                style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r={active ? '4' : '2.5'}
                fill={active ? meta.secondaryVar : 'var(--text-muted)'}
              />
            </g>
          );
        })}

        {/* Central Nexus Jewel */}
        <circle
          cx="240"
          cy="240"
          r="24"
          fill="var(--bg-primary)"
          stroke={meta.accentVar}
          strokeWidth="2.25"
        />
        <circle cx="240" cy="240" r="8.5" fill={meta.secondaryVar} />
      </svg>

      {!compact && (
        <p className="relative z-10 -mt-2 text-center text-xs font-medium tracking-[0.12em] uppercase text-[var(--text-muted)]">
          {meta.caption}
        </p>
      )}
    </div>
  );
}
