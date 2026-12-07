import { ArrowRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState } from 'react';
import { ProductBrandMark } from '@/components/products/ProductBrandMark';
import { withBase } from '@/config/site';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import { cn } from '@/lib/utils';
import type { ProductRecord } from '@/types/content';

interface FeaturedProductsStageProps {
  flagshipProducts: ProductRecord[];
  enterpriseApps: ProductRecord[];
}

type PreviewKind = 'healthneutron' | 'ivisit' | 'stratify' | 'enterprise';

interface StageEntry {
  id: string;
  name: string;
  category: string;
  tagline: string;
  glimpse: string;
  highlights: [string, string, string];
  logo?: string;
  logoDark?: string;
  logoIcon?: string;
  href: string;
  ctaLabel: string;
  accentCssVar: string;
  previewKind: PreviewKind;
}

const AUTO_CYCLE_MS = 6200;

const PRODUCT_META: Record<string, { glimpse: string; highlights: [string, string, string] }> = {
  healthneutron: {
    glimpse: 'No queues, no confusion — doctors, lab diagnostics, records & e-pharmacy in one app.',
    highlights: ['Virtual Consultations', 'Integrated Diagnostics', 'E-Pharmacy & Vault'],
  },
  ivisit: {
    glimpse:
      'Digitize reception with fast sign-in, instant host SMS alerts & emergency roll calls.',
    highlights: ['Fast Digital Sign-In', 'Instant Host Alerts', 'Emergency Roll Call'],
  },
  stratify: {
    glimpse: 'Centralize sales pipelines, order precision, email sync & multi-format BI reporting.',
    highlights: ['360° Visibility', 'Operational Velocity', 'Data-Driven Decisions'],
  },
};

const SHORT_ENTERPRISE_NAMES: Record<string, string> = {
  'claims-app': 'Claims App',
  'mail-to-sms': 'Mail to SMS',
  'leave-management': 'Leave Mgmt',
  'memo-app': 'Memo App',
  'procurement-request': 'Procurement',
  'virtual-career-fair': 'Career Fair',
};

const HEX_COORDINATES: ReadonlyArray<{ x: number; y: number; align: 'center' | 'left' | 'right' }> =
  [
    { x: 260, y: 54, align: 'center' },
    { x: 382, y: 122, align: 'left' },
    { x: 382, y: 258, align: 'left' },
    { x: 260, y: 326, align: 'center' },
    { x: 138, y: 258, align: 'right' },
    { x: 138, y: 122, align: 'right' },
  ];

function SignalPacket({
  fromX,
  fromY,
  toX,
  toY,
  color,
  duration = 2.6,
  delay = 0,
  enabled,
}: {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color: string;
  duration?: number;
  delay?: number;
  enabled: boolean;
}) {
  if (!enabled) return null;

  return (
    <motion.g
      initial={false}
      animate={{
        x: [fromX, toX],
        y: [fromY, toY],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <circle cx="0" cy="0" r="6" fill={color} fillOpacity="0.22" />
      <circle cx="0" cy="0" r="2.6" fill={color} />
    </motion.g>
  );
}

function OrbitalHalos({
  color,
  animate,
  innerRadius = 112,
  outerRadius = 152,
}: {
  color: string;
  animate: boolean;
  innerRadius?: number;
  outerRadius?: number;
}) {
  return (
    <g aria-hidden="true">
      <line x1="260" y1="14" x2="260" y2="366" stroke="var(--border-subtle)" strokeWidth="0.75" />
      <line x1="36" y1="190" x2="484" y2="190" stroke="var(--border-subtle)" strokeWidth="0.75" />

      <motion.circle
        cx="260"
        cy="190"
        r={outerRadius}
        fill="none"
        stroke={color}
        strokeOpacity="0.26"
        strokeWidth="1.15"
        strokeDasharray="4 9"
        style={{ transformOrigin: '260px 190px' }}
        animate={animate ? { rotate: [0, 360] } : undefined}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      />

      <motion.circle
        cx="260"
        cy="190"
        r={innerRadius}
        fill="none"
        stroke={color}
        strokeOpacity="0.38"
        strokeWidth="1.25"
        strokeDasharray="16 12"
        style={{ transformOrigin: '260px 190px' }}
        animate={animate ? { rotate: [360, 0] } : undefined}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
      />
    </g>
  );
}

function HealthneutronSculpture({
  accentCssVar,
  animate,
}: {
  accentCssVar: string;
  animate: boolean;
}) {
  const gradId = useId().replace(/:/g, '');
  const ecgPath =
    'M38 196 L112 196 L132 196 L146 168 L162 232 L180 128 L198 242 L214 176 L228 196 L284 196 L300 174 L314 216 L332 146 L348 228 L364 186 L380 196 L482 196';
  const satellites = [
    { label: 'Virtual Consults', cx: 146, cy: 76, anchor: 'end' as const },
    { label: 'Digital Labs', cx: 368, cy: 96, anchor: 'start' as const },
    { label: 'E-Pharmacy & Vault', cx: 348, cy: 302, anchor: 'start' as const },
  ];

  return (
    <svg viewBox="0 0 520 380" className="w-full max-w-[540px] select-none">
      <defs>
        <linearGradient id={`hn-area-${gradId}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={accentCssVar} stopOpacity="0.22" />
          <stop offset="100%" stopColor={accentCssVar} stopOpacity="0" />
        </linearGradient>
      </defs>

      <OrbitalHalos color={accentCssVar} animate={animate} innerRadius={104} outerRadius={148} />

      <motion.circle
        cx="260"
        cy="190"
        r="52"
        fill={accentCssVar}
        fillOpacity="0.06"
        stroke={accentCssVar}
        strokeOpacity="0.32"
        strokeWidth="1"
        style={{ transformOrigin: '260px 190px' }}
        animate={animate ? { scale: [0.96, 1.07, 0.96], opacity: [0.45, 0.85, 0.45] } : undefined}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Base Waveform */}
      <path d={`${ecgPath} L482 276 L38 276 Z`} fill={`url(#hn-area-${gradId})`} opacity="0.55" />
      <path
        d={ecgPath}
        fill="none"
        stroke={accentCssVar}
        strokeOpacity={animate ? '0.28' : '0.85'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Continuous Sweeping Live Biometric Signal */}
      {animate && (
        <motion.path
          d={ecgPath}
          fill="none"
          stroke={accentCssVar}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="130 560"
          initial={false}
          animate={{ strokeDashoffset: [690, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Official HealthNeutron Mark Anchored in Orbit Core */}
      <image
        href={withBase('/images/products/healthneutron-icon.webp')}
        x="241"
        y="171"
        width="38"
        height="38"
        opacity="0.95"
      />

      {/* Care Continuum Spokes & Floating Satellites */}
      {satellites.map((sat, idx) => (
        <g key={sat.label}>
          <line
            x1="260"
            y1="190"
            x2={sat.cx}
            y2={sat.cy}
            stroke={accentCssVar}
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <SignalPacket
            fromX={sat.cx}
            fromY={sat.cy}
            toX={260}
            toY={190}
            color={accentCssVar}
            delay={idx * 0.85}
            enabled={animate}
          />
          <circle
            cx={sat.cx}
            cy={sat.cy}
            r="9"
            fill="var(--bg-secondary)"
            stroke={accentCssVar}
            strokeWidth="1.5"
          />
          <circle cx={sat.cx} cy={sat.cy} r="3.2" fill={accentCssVar} />
          <text
            x={sat.anchor === 'end' ? sat.cx - 16 : sat.cx + 16}
            y={sat.cy + 4.5}
            textAnchor={sat.anchor}
            className="fill-[var(--text-primary)] font-display text-[13px] font-medium"
          >
            {sat.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function IVisitSculpture({ accentCssVar, animate }: { accentCssVar: string; animate: boolean }) {
  const checkpoints = [
    { x: 86, y: 20, label: '01 · Tablet Sign-In', anchor: 'start' as const, labelDy: -14 },
    { x: 434, y: 20, label: '02 · Host SMS <2s', anchor: 'end' as const, labelDy: -14 },
    { x: 260, y: 368, label: '03 · Emergency Roll Call', anchor: 'middle' as const, labelDy: 24 },
  ];

  return (
    <div className="relative flex w-full max-w-[540px] items-center justify-center">
      {/* Open Orbital Security Aperture Behind Floating Pass */}
      <svg viewBox="0 -28 520 436" className="w-full select-none" aria-hidden="true">
        <OrbitalHalos color={accentCssVar} animate={animate} innerRadius={122} outerRadius={156} />

        {checkpoints.map((cp, idx) => (
          <g key={cp.label}>
            <line
              x1="260"
              y1="190"
              x2={cp.x}
              y2={cp.y}
              stroke={accentCssVar}
              strokeOpacity="0.28"
              strokeWidth="1.1"
              strokeDasharray="3 5"
            />
            <SignalPacket
              fromX={260}
              fromY={190}
              toX={cp.x}
              toY={cp.y}
              color={accentCssVar}
              duration={2.4}
              delay={idx * 0.75}
              enabled={animate}
            />
            <circle
              cx={cp.x}
              cy={cp.y}
              r="7"
              fill="var(--bg-secondary)"
              stroke={accentCssVar}
              strokeWidth="1.5"
            />
            <circle cx={cp.x} cy={cp.y} r="2.5" fill={accentCssVar} />
            <text
              x={cp.x}
              y={cp.y + cp.labelDy}
              textAnchor={cp.anchor}
              className="fill-[var(--text-secondary)] font-display text-[13px] font-semibold tracking-wide"
            >
              {cp.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Outer Floating Loop + Inner Perspective Crystal Pass — No Transform Clobbering */}
      <motion.div
        animate={animate ? { y: [-5, 5, -5] } : undefined}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute"
      >
        <div
          style={{
            transform: 'perspective(960px) rotateY(-9deg) rotateX(4deg)',
            borderColor: `color-mix(in srgb, ${accentCssVar} 42%, transparent)`,
          }}
          className="relative w-[198px] overflow-hidden rounded-2xl border bg-[var(--bg-primary)]/70 p-3 backdrop-blur-xl shadow-[var(--shadow-lg)] sm:w-[272px] sm:p-5"
        >
          {/* Continuous Vertical Laser Check-In Scanner */}
          {animate && (
            <motion.div
              aria-hidden="true"
              animate={{ y: [-16, 168, -16] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-x-0 top-0 h-10"
              style={{
                background: `linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${accentCssVar} 28%, transparent) 85%, ${accentCssVar} 100%)`,
              }}
            />
          )}

          <div className="relative z-10 space-y-2.5 sm:space-y-4">
            <div className="flex items-center justify-between">
              <span
                className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] sm:text-[10px] sm:tracking-[0.16em]"
                style={{ color: accentCssVar }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentCssVar }}
                />
                Verified Pass
              </span>
              <span className="font-display text-[10px] font-semibold tabular-nums text-[var(--text-secondary)] sm:text-[11px]">
                IV-0942
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border font-display text-xs font-semibold text-[var(--text-primary)] sm:h-11 sm:w-11 sm:text-sm"
                  style={{
                    borderColor: `color-mix(in srgb, ${accentCssVar} 45%, transparent)`,
                  }}
                >
                  KB
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                    Lobby Clearance
                  </p>
                  <p className="truncate text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                    Photo Verified · Host Alerted
                  </p>
                </div>
              </div>

              <ProductBrandMark
                name="iVisit"
                accentToken="ivisit"
                mode="icon"
                size="sm"
                accentVar={accentCssVar}
              />
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-[10px] font-medium text-[var(--text-secondary)] sm:pt-3 sm:text-[11px]">
              <span>Audit Encrypted</span>
              <span style={{ color: accentCssVar }}>Gate A · Active</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StratifySculpture({ accentCssVar, animate }: { accentCssVar: string; animate: boolean }) {
  const gradId = useId().replace(/:/g, '');
  const strataLayers = [
    { y: 268, label: '01 · 360° Visibility', fillOpacity: 0.08, delay: 0 },
    { y: 194, label: '02 · Operational Velocity', fillOpacity: 0.14, delay: 0.55 },
    { y: 118, label: '03 · Data-Driven Decisions', fillOpacity: 0.24, delay: 1.1 },
  ];

  return (
    <svg viewBox="0 0 520 380" className="w-full max-w-[540px] select-none">
      <defs>
        <linearGradient id={`st-glow-${gradId}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={accentCssVar} stopOpacity="0.34" />
          <stop offset="100%" stopColor={accentCssVar} stopOpacity="0.06" />
        </linearGradient>
      </defs>

      <OrbitalHalos color={accentCssVar} animate={animate} innerRadius={120} outerRadius={156} />

      <line
        x1="172"
        y1="296"
        x2="172"
        y2="64"
        stroke={accentCssVar}
        strokeOpacity="0.38"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />

      {strataLayers.map((layer) => {
        const d = `M 172 ${layer.y - 42} L 300 ${layer.y} L 172 ${layer.y + 42} L 44 ${layer.y} Z`;
        return (
          <motion.g
            key={layer.label}
            initial={false}
            animate={animate ? { y: [-4, 4, -4] } : undefined}
            transition={{
              duration: 4.4,
              delay: layer.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d={d}
              fill={`url(#st-glow-${gradId})`}
              fillOpacity={layer.fillOpacity + 0.55}
              stroke={accentCssVar}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line
              x1="300"
              y1={layer.y}
              x2="326"
              y2={layer.y}
              stroke={accentCssVar}
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <circle cx="326" cy={layer.y} r="2.8" fill={accentCssVar} />
            <text
              x="336"
              y={layer.y + 4.5}
              className="fill-[var(--text-primary)] font-display text-[13px] font-semibold"
            >
              {layer.label}
            </text>
          </motion.g>
        );
      })}

      <SignalPacket
        fromX={172}
        fromY={280}
        toX={172}
        toY={72}
        color={accentCssVar}
        duration={2.3}
        delay={0}
        enabled={animate}
      />
      <SignalPacket
        fromX={134}
        fromY={260}
        toX={134}
        toY={98}
        color={accentCssVar}
        duration={2.7}
        delay={0.9}
        enabled={animate}
      />
      <SignalPacket
        fromX={210}
        fromY={260}
        toX={210}
        toY={98}
        color={accentCssVar}
        duration={2.7}
        delay={1.5}
        enabled={animate}
      />
    </svg>
  );
}

function EnterpriseOrbitSculpture({
  accentCssVar,
  animate,
  enterpriseApps,
}: {
  accentCssVar: string;
  animate: boolean;
  enterpriseApps: ProductRecord[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const apps = enterpriseApps.slice(0, 6);

  useEffect(() => {
    if (!animate || apps.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % apps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [animate, apps.length]);

  return (
    <svg viewBox="0 0 520 380" className="w-full max-w-[540px] select-none">
      <OrbitalHalos color={accentCssVar} animate={animate} innerRadius={82} outerRadius={138} />

      <polygon
        points={HEX_COORDINATES.map((pt) => `${pt.x},${pt.y}`).join(' ')}
        fill="none"
        stroke={accentCssVar}
        strokeOpacity="0.22"
        strokeWidth="1.15"
      />

      {apps.map((app, idx) => {
        const pt = HEX_COORDINATES[idx] ?? HEX_COORDINATES[0];
        if (!pt) return null;
        const isHighlighted = idx === activeIndex;
        const label = SHORT_ENTERPRISE_NAMES[app.slug] ?? app.name;
        const labelX = pt.align === 'center' ? pt.x : pt.align === 'left' ? pt.x + 18 : pt.x - 18;
        const labelY = pt.align === 'center' ? (pt.y < 190 ? pt.y - 18 : pt.y + 24) : pt.y + 4;

        return (
          <g key={app.id}>
            <line
              x1="260"
              y1="190"
              x2={pt.x}
              y2={pt.y}
              stroke={accentCssVar}
              strokeOpacity={isHighlighted ? 0.8 : 0.22}
              strokeWidth={isHighlighted ? 1.8 : 1}
            />

            <SignalPacket
              fromX={260}
              fromY={190}
              toX={pt.x}
              toY={pt.y}
              color={accentCssVar}
              duration={2.2}
              delay={idx * 0.36}
              enabled={animate}
            />

            <motion.circle
              cx={pt.x}
              cy={pt.y}
              r={isHighlighted ? 11 : 8}
              fill="var(--bg-secondary)"
              stroke={accentCssVar}
              strokeWidth={isHighlighted ? 2.2 : 1.35}
              style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
              animate={animate && isHighlighted ? { scale: [1, 1.18, 1] } : { scale: 1 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx={pt.x} cy={pt.y} r={isHighlighted ? 4 : 2.6} fill={accentCssVar} />

            <text
              x={labelX}
              y={labelY}
              textAnchor={pt.align === 'center' ? 'middle' : pt.align === 'left' ? 'start' : 'end'}
              className={cn(
                'font-display text-[13px] transition-opacity duration-300',
                isHighlighted
                  ? 'fill-[var(--text-primary)] font-semibold'
                  : 'fill-[var(--text-secondary)] font-medium',
              )}
            >
              {label}
            </text>
          </g>
        );
      })}

      <g>
        <motion.circle
          cx="260"
          cy="190"
          r="46"
          fill="var(--bg-secondary)"
          stroke={accentCssVar}
          strokeWidth="1.6"
          style={{ transformOrigin: '260px 190px' }}
          animate={animate ? { scale: [1, 1.06, 1] } : undefined}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <text
          x="260"
          y="186"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-display text-[13px] font-bold"
        >
          {enterpriseApps.length} APPS
        </text>
        <text
          x="260"
          y="202"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-display text-[9px] uppercase tracking-[0.08em]"
        >
          Unified Core
        </text>
      </g>
    </svg>
  );
}

function StageSignatureVisual({
  kind,
  accentCssVar,
  animate,
  enterpriseApps,
}: {
  kind: PreviewKind;
  accentCssVar: string;
  animate: boolean;
  enterpriseApps: ProductRecord[];
}) {
  if (kind === 'healthneutron') {
    return <HealthneutronSculpture accentCssVar={accentCssVar} animate={animate} />;
  }
  if (kind === 'ivisit') {
    return <IVisitSculpture accentCssVar={accentCssVar} animate={animate} />;
  }
  if (kind === 'stratify') {
    return <StratifySculpture accentCssVar={accentCssVar} animate={animate} />;
  }
  return (
    <EnterpriseOrbitSculpture
      accentCssVar={accentCssVar}
      animate={animate}
      enterpriseApps={enterpriseApps}
    />
  );
}

export function FeaturedProductsStage({
  flagshipProducts,
  enterpriseApps,
}: FeaturedProductsStageProps) {
  const { isLite, reducedMotion, pageHidden } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion || pageHidden;

  const stages: StageEntry[] = [
    ...flagshipProducts.map((product) => {
      const meta = PRODUCT_META[product.slug];
      return {
        id: product.id,
        name: product.name,
        category: product.category,
        tagline: product.tagline,
        glimpse: meta?.glimpse ?? product.shortDescription,
        highlights: meta?.highlights ?? ['Modular Design', 'Enterprise Ready', 'Cloud Native'],
        logo: product.logo,
        logoDark: product.logoDark,
        logoIcon: product.logoIcon,
        href: withBase(`/products/#${product.anchorId}`),
        ctaLabel: `Explore ${product.name}`,
        accentCssVar: `var(--product-${product.accentToken})`,
        previewKind: product.accentToken,
      };
    }),
    {
      id: 'enterprise-applications',
      name: 'Enterprise Applications',
      category: `${enterpriseApps.length} Modular Operations Apps`,
      tagline: 'Operational velocity with audit-ready governance.',
      glimpse: `${enterpriseApps.length} purpose-built tools replacing manual claims, memos, leave sheets, procurement, SMS alerts, and hiring queues.`,
      highlights: ['Claims & Procurement', 'Leave & Memos', 'Mail-to-SMS & Hiring'],
      href: withBase('/products/#enterprise-applications'),
      ctaLabel: 'Explore Enterprise Suite',
      accentCssVar: 'var(--product-enterprise)',
      previewKind: 'enterprise',
    },
  ];

  const [selectedId, setSelectedId] = useState<string>(stages[0]?.id ?? 'healthneutron');
  const [autoCycle, setAutoCycle] = useState(true);
  const [hovered, setHovered] = useState(false);

  const stageIds = stages.map((s) => s.id);
  const activeIndex = Math.max(0, stageIds.indexOf(selectedId));
  const current = stages[activeIndex] ?? stages[0];

  useEffect(() => {
    if (disableMotion || !autoCycle || hovered || stageIds.length <= 1) return;
    const timer = window.setInterval(() => {
      setSelectedId((prevId) => {
        const curIdx = stageIds.indexOf(prevId);
        return stageIds[(curIdx + 1) % stageIds.length] ?? prevId;
      });
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [disableMotion, autoCycle, hovered, stageIds]);

  if (!current) return null;

  const isCyclingActive = !disableMotion && autoCycle && !hovered;
  const hasBrandLogo = Boolean(current.logo);

  return (
    <div
      className="relative overflow-x-clip"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top Open Borderless Architectural Index Rail */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:border-b lg:border-[var(--border-subtle)] lg:pb-1">
        <div
          role="tablist"
          aria-label="Featured Axxend product platforms"
          className="grid flex-1 grid-cols-2 gap-x-4 gap-y-1 lg:grid-cols-4 lg:gap-y-2"
        >
          {stages.map((stage, idx) => {
            const isActive = stage.id === current.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedId(stage.id);
                  setAutoCycle(false);
                }}
                className={cn(
                  'group relative flex flex-col items-start border-b border-[var(--border-subtle)] px-1 py-3.5 text-left transition-colors lg:border-b-0',
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                )}
              >
                <div className="flex w-full items-center gap-2">
                  <ProductBrandMark
                    name={stage.name}
                    accentToken={stage.previewKind}
                    logoIcon={stage.logoIcon}
                    mode="icon"
                    size="sm"
                    accentVar={isActive ? stage.accentCssVar : 'var(--text-muted)'}
                  />
                  <span className="font-display text-xs tabular-nums opacity-75">0{idx + 1}</span>
                </div>

                <span className="mt-2 font-display text-sm font-semibold tracking-tight sm:text-lg">
                  {stage.name}
                </span>
                <span className="text-[11px] opacity-75 sm:text-xs">{stage.category}</span>

                {isActive && (
                  <>
                    <motion.span
                      layoutId="featured-tab-laser"
                      className="absolute inset-x-0 -bottom-px h-[2px] lg:-bottom-[5px]"
                      style={{ backgroundColor: stage.accentCssVar }}
                      transition={{
                        duration: disableMotion ? 0 : 0.35,
                        ease: MOTION_EASING.precision,
                      }}
                    />
                    {isCyclingActive && (
                      <motion.span
                        key={`progress-${stage.id}`}
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-px h-[2px] opacity-40 lg:-bottom-[5px]"
                        style={{
                          backgroundColor: 'var(--text-primary)',
                          transformOrigin: 'left',
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>

        {!disableMotion && (
          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            className="inline-flex min-h-9 w-fit items-center gap-2 self-end rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] lg:mb-2 lg:ml-6"
            aria-label={autoCycle ? 'Pause platform auto-cycle' : 'Resume platform auto-cycle'}
          >
            {autoCycle ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{autoCycle ? 'Auto-Sync' : 'Paused'}</span>
          </button>
        )}
      </div>

      {/* Un-boxed Open-Canvas Choreography Stage */}
      <div className="relative overflow-x-clip pt-6 lg:pt-8">
        {!isLite && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[8%] h-56 w-56 -translate-y-1/2 rounded-full opacity-[0.16] blur-3xl transition-colors duration-700 sm:right-[10%] sm:h-72 sm:w-72 lg:h-96 lg:w-96"
            style={{ backgroundColor: current.accentCssVar }}
          />
        )}

        <AnimatePresence mode={disableMotion ? undefined : 'wait'}>
          <motion.div
            key={current.id}
            initial={disableMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={disableMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: disableMotion ? 0 : 0.34, ease: MOTION_EASING.precision }}
            className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8"
          >
            {/* Left Open Editorial Typography + Official Logo */}
            <div className="relative space-y-6 lg:col-span-5">
              <span
                aria-hidden="true"
                className="pointer-events-none -top-10 -left-2 hidden select-none font-display text-[7.5rem] leading-none font-bold tracking-tighter text-[var(--text-primary)] opacity-[0.04] lg:absolute lg:block"
              >
                0{activeIndex + 1}
              </span>

              <div
                className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: current.accentCssVar }}
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!disableMotion && (
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                      style={{ backgroundColor: current.accentCssVar }}
                    />
                  )}
                  <span
                    className="relative inline-flex h-2 w-2 rounded-full"
                    style={{ backgroundColor: current.accentCssVar }}
                  />
                </span>
                <span>{current.category}</span>
              </div>

              <div>
                {hasBrandLogo ? (
                  <>
                    <ProductBrandMark
                      name={current.name}
                      accentToken={current.previewKind}
                      logo={current.logo}
                      logoDark={current.logoDark}
                      logoIcon={current.logoIcon}
                      mode="wordmark"
                      accentVar={current.accentCssVar}
                    />
                    <h3 className="sr-only">{current.name}</h3>
                  </>
                ) : (
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                    {current.name}
                  </h3>
                )}

                <p className="mt-3 font-display text-base font-medium text-[var(--text-secondary)] sm:text-lg">
                  {current.tagline}
                </p>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {current.glimpse}
              </p>

              <ul
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-l-2 pl-4 text-xs font-medium text-[var(--text-primary)]"
                style={{ borderColor: current.accentCssVar }}
              >
                {current.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href={current.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary-fill)] px-6 py-3 text-sm font-semibold text-[var(--text-on-accent)] shadow-[var(--shadow-accent)] transition-transform hover:-translate-y-0.5"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Free-Floating Animated Sculpture — Zero Container Box */}
            <div className="flex min-h-[250px] items-center justify-center sm:min-h-[340px] lg:col-span-7">
              <StageSignatureVisual
                kind={current.previewKind}
                accentCssVar={current.accentCssVar}
                animate={!disableMotion}
                enterpriseApps={enterpriseApps}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
