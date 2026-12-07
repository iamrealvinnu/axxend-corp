import { CheckCircle2, Network } from 'lucide-react';
import { useState } from 'react';
import {
  AxxendIntelligenceCore,
  type CoreMode,
} from '@/components/visualizations/AxxendIntelligenceCore';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import type { ConstellationNode } from '@/types/content';
import { cn } from '@/lib/utils';

interface EcosystemConstellationProps {
  nodes: ConstellationNode[];
}

export function EcosystemConstellation({ nodes }: EcosystemConstellationProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? 'intelligent-solutions');
  const { isLite } = useAdaptiveTier();

  const activeNode = nodes.find((node) => node.id === selectedId) ?? nodes[0];
  if (!activeNode) return null;

  const coreModeMap: Record<ConstellationNode['corePhase'], CoreMode> = {
    ai: 'ai',
    predictive: 'predictive',
    products: 'products',
    automation: 'automation',
    infrastructure: 'infrastructure',
    engineering: 'engineering',
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      {/* Interactive Constellation Graph & Accessible Button Grid */}
      <div className="min-w-0 space-y-5 lg:col-span-7">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)]">
              <Network
                className="h-3.5 w-3.5 text-[var(--accent-premium-text)]"
                aria-hidden="true"
              />
              Capability Architecture Map
            </span>
            <span className="text-[11px]">
              {activeNode.connectedIds.length} connected disciplines
            </span>
          </div>

          <svg
            viewBox="0 0 500 440"
            className="h-auto w-full"
            role="img"
            aria-label="Interactive constellation showing relationships across Axxend's six engineering disciplines"
          >
            {/* Outer Orbital Guides */}
            <circle
              cx="250"
              cy="220"
              r="168"
              fill="none"
              stroke="var(--border-subtle)"
              strokeDasharray="4 6"
            />
            <circle cx="250" cy="220" r="82" fill="none" stroke="var(--border-subtle)" />

            {/* Connections Between Nodes */}
            {nodes.map((source) =>
              source.connectedIds.map((targetId) => {
                if (source.id > targetId) return null;
                const target = nodes.find((n) => n.id === targetId);
                if (!target) return null;
                const isHighlighted = activeNode.id === source.id || activeNode.id === target.id;
                return (
                  <line
                    key={`${source.id}-${target.id}`}
                    x1={source.coordinates.x}
                    y1={source.coordinates.y}
                    x2={target.coordinates.x}
                    y2={target.coordinates.y}
                    stroke={isHighlighted ? 'var(--accent-secondary)' : 'var(--border-strong)'}
                    strokeWidth={isHighlighted ? '2.25' : '1'}
                    strokeOpacity={isHighlighted ? '0.95' : '0.45'}
                    className={isLite ? undefined : 'transition-all duration-300'}
                  />
                );
              }),
            )}

            {/* Central Nexus Spokes */}
            {nodes.map((node) => {
              const isSelected = node.id === activeNode.id;
              const isNeighbor = activeNode.connectedIds.includes(node.id);
              return (
                <line
                  key={`spoke-${node.id}`}
                  x1="250"
                  y1="220"
                  x2={node.coordinates.x}
                  y2={node.coordinates.y}
                  stroke={isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)'}
                  strokeWidth={isSelected ? '2' : '1'}
                  strokeDasharray={isSelected ? undefined : '3 5'}
                  strokeOpacity={isSelected ? '0.9' : isNeighbor ? '0.6' : '0.3'}
                />
              );
            })}

            {/* Central Core Emblem */}
            <circle
              cx="250"
              cy="220"
              r="28"
              fill="var(--bg-secondary)"
              stroke="var(--accent-primary)"
              strokeWidth="2"
            />
            <path
              d="M238 208 L262 232 M262 208 L238 232"
              stroke="var(--accent-secondary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Interactive SVG Nodes (Keyboard & Pointer Accessible) */}
            {nodes.map((node) => {
              const isSelected = node.id === activeNode.id;
              const isConnected = activeNode.connectedIds.includes(node.id);
              const pillWidth = 118;
              const pillHeight = 40;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`Inspect ${node.title}`}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={node.coordinates.x - pillWidth / 2}
                    y={node.coordinates.y - pillHeight / 2}
                    width={pillWidth}
                    height={pillHeight}
                    rx={pillHeight / 2}
                    fill={isSelected ? 'var(--accent-primary-fill)' : 'var(--bg-secondary)'}
                    stroke={
                      isSelected
                        ? 'var(--accent-secondary)'
                        : isConnected
                          ? 'var(--accent-primary)'
                          : 'var(--border-strong)'
                    }
                    strokeWidth={isSelected ? 2.25 : 1.5}
                    className={isLite ? undefined : 'transition-all duration-300'}
                  />
                  <text
                    x={node.coordinates.x}
                    y={node.coordinates.y + 4.5}
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="600"
                    fill={isSelected ? '#ffffff' : 'var(--text-primary)'}
                    className="font-display select-none"
                  >
                    {node.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Equivalent Accessible Selector Strip for Mobile & Rapid Keyboard Tabbing */}
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
          role="group"
          aria-label="Capability discipline selector"
        >
          {nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  'min-h-11 rounded-xl border px-3 py-2.5 text-left text-xs font-medium leading-snug transition-colors',
                  isSelected
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-fill)] text-white shadow-xs'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
                )}
              >
                {node.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Synchronized Core Preview + Selected Node Detail Inspector */}
      <div className="grid min-w-0 gap-6 md:grid-cols-12 md:items-center lg:col-span-5 lg:grid-cols-1">
        <div
          aria-live="polite"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 sm:p-7 md:col-span-7 lg:col-span-1"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-premium-text)]">
              Selected Discipline
            </span>
            <span className="text-xs text-[var(--text-muted)]">{activeNode.shortLabel}</span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
            {activeNode.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {activeNode.summary}
          </p>

          <div className="mt-6 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Core Practices
            </p>
            <ul className="space-y-2">
              {activeNode.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary-text)]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Directly Connected With
            </p>
            <div className="flex flex-wrap gap-2">
              {activeNode.connectedIds.map((connId) => {
                const target = nodes.find((n) => n.id === connId);
                if (!target) return null;
                return (
                  <button
                    key={connId}
                    type="button"
                    onClick={() => setSelectedId(connId)}
                    className="min-h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                  >
                    {target.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Adaptive Intelligence Core evolving with the active node */}
        <div className="md:col-span-5 lg:col-span-1">
          <AxxendIntelligenceCore
            mode={coreModeMap[activeNode.corePhase]}
            compact
            className="mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
