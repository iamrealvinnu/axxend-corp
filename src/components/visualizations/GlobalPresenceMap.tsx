import { Clock, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import type { OfficeLocation } from '@/types/content';
import { cn } from '@/lib/utils';

interface GlobalPresenceMapProps {
  offices: OfficeLocation[];
}

export function GlobalPresenceMap({ offices }: GlobalPresenceMapProps) {
  const [selectedId, setSelectedId] = useState<string>(offices[0]?.id ?? 'accra-ghana');
  const { isLite } = useAdaptiveTier();

  const activeOffice = offices.find((o) => o.id === selectedId) ?? offices[0];
  if (!activeOffice) return null;

  const accra = offices.find((o) => o.id === 'accra-ghana') ?? offices[0];
  const monrovia = offices.find((o) => o.id === 'monrovia-liberia');
  const mauritius = offices.find((o) => o.id === 'port-louis-mauritius');

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Lightweight Architectural SVG Regional Map */}
      <div className="relative min-w-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:p-7 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)]">
            <Globe2 className="h-3.5 w-3.5 text-[var(--accent-premium-text)]" aria-hidden="true" />
            Regional Presence
          </span>
          <span className="text-[11px]">West Africa &amp; Indian Ocean</span>
        </div>

        <svg
          viewBox="65 55 685 335"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Regional SVG map marking Axxend Corporation offices in Monrovia, Accra, and Port Louis"
          className="h-auto w-full"
        >
          {/* Coordinate Graticule */}
          <g stroke="var(--grid-line)" strokeWidth="1">
            <line x1="90" y1="60" x2="750" y2="60" />
            <line x1="90" y1="145" x2="750" y2="145" />
            <line x1="90" y1="224" x2="750" y2="224" strokeDasharray="4 4" />
            <line x1="90" y1="305" x2="750" y2="305" />
            <line x1="90" y1="385" x2="750" y2="385" />
            <line x1="160" y1="40" x2="160" y2="400" />
            <line x1="239" y1="40" x2="239" y2="400" strokeDasharray="4 4" />
            <line x1="380" y1="40" x2="380" y2="400" />
            <line x1="520" y1="40" x2="520" y2="400" />
            <line x1="673" y1="40" x2="673" y2="400" />
          </g>

          {/* Stylized Architectural Silhouette of Africa & Madagascar / Mascarene Corridor */}
          <path
            d="M170 92 L245 84 L320 96 L395 102 L462 112 L505 148 L560 176 L536 226 L496 276 L468 332 L416 376 L372 372 L348 318 L342 252 L292 220 L236 208 L174 202 L134 172 L138 128 Z"
            fill="var(--surface-elevated)"
            fillOpacity="0.68"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
          />
          {/* Madagascar silhouette */}
          <path
            d="M558 286 L578 278 L586 306 L572 336 L552 332 Z"
            fill="var(--surface-elevated)"
            fillOpacity="0.68"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
          />
          {/* Mauritius Island Ring */}
          <circle
            cx="673"
            cy="321"
            r="12"
            fill="var(--surface-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
          />

          {/* Geodesic Connectivity Arcs */}
          {accra && mauritius && (
            <path
              d={`M ${accra.coordinates.svgX} ${accra.coordinates.svgY} Q 465 186 ${mauritius.coordinates.svgX} ${mauritius.coordinates.svgY}`}
              stroke="var(--accent-secondary)"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeOpacity="0.85"
            />
          )}
          {accra && monrovia && (
            <path
              d={`M ${monrovia.coordinates.svgX} ${monrovia.coordinates.svgY} Q 198 172 ${accra.coordinates.svgX} ${accra.coordinates.svgY}`}
              stroke="var(--accent-primary)"
              strokeWidth="2"
              strokeOpacity="0.85"
            />
          )}

          {/* Interactive Hub Markers */}
          {offices.map((office) => {
            const isSelected = office.id === activeOffice.id;
            const labelOffset =
              office.id === 'monrovia-liberia'
                ? { dx: -18, dy: -28 }
                : office.id === 'accra-ghana'
                  ? { dx: 12, dy: 28 }
                  : { dx: -6, dy: 28 };
            return (
              <g
                key={office.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Select ${office.city}, ${office.country} office`}
                onClick={() => setSelectedId(office.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(office.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {isSelected && !isLite && (
                  <circle
                    cx={office.coordinates.svgX}
                    cy={office.coordinates.svgY}
                    r="24"
                    fill="var(--accent-secondary)"
                    fillOpacity="0.16"
                  />
                )}
                <circle
                  cx={office.coordinates.svgX}
                  cy={office.coordinates.svgY}
                  r={isSelected ? 11 : 7.5}
                  fill={isSelected ? 'var(--accent-secondary)' : 'var(--bg-secondary)'}
                  stroke={isSelected ? '#ffffff' : 'var(--accent-primary)'}
                  strokeWidth="2.25"
                />
                <g
                  transform={`translate(${office.coordinates.svgX + labelOffset.dx}, ${office.coordinates.svgY + labelOffset.dy})`}
                >
                  <rect
                    x="-52"
                    y="-14"
                    width="104"
                    height="26"
                    rx="13"
                    fill="var(--bg-secondary)"
                    stroke={isSelected ? 'var(--accent-secondary)' : 'var(--border-strong)'}
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="600"
                    fill="var(--text-primary)"
                    className="font-display select-none"
                  >
                    {office.city}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Accessible Office Location Selector Strip */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Select regional office">
          {offices.map((office) => {
            const isSelected = office.id === activeOffice.id;
            return (
              <button
                key={office.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(office.id)}
                className={cn(
                  'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
                  isSelected
                    ? 'border-[var(--accent-secondary)] bg-[var(--accent-primary-fill)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
                )}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {office.city}, {office.country}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Office Spotlight + Always-Visible Textual Directory */}
      <div className="min-w-0 space-y-4 lg:col-span-5">
        <div
          aria-live="polite"
          className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 shadow-[var(--shadow-sm)] sm:p-6"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-secondary-text)]">
            {activeOffice.regionLabel}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
            {activeOffice.city}, {activeOffice.country}
          </h3>
          <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">{activeOffice.role}</p>

          <dl className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-text)]"
                aria-hidden="true"
              />
              <dd>{activeOffice.address}</dd>
            </div>
            {activeOffice.phone && (
              <div className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary-text)]"
                  aria-hidden="true"
                />
                <dd>
                  <a
                    href={`tel:${activeOffice.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-[var(--text-primary)] underline-offset-4 hover:underline"
                  >
                    {activeOffice.phone}
                  </a>
                </dd>
              </div>
            )}
            {activeOffice.email && (
              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary-text)]"
                  aria-hidden="true"
                />
                <dd>
                  <a
                    href={`mailto:${activeOffice.email}`}
                    className="font-medium text-[var(--text-primary)] underline-offset-4 hover:underline"
                  >
                    {activeOffice.email}
                  </a>
                </dd>
              </div>
            )}
            <div className="flex items-center gap-2.5">
              <Clock
                className="h-4 w-4 shrink-0 text-[var(--accent-primary-text)]"
                aria-hidden="true"
              />
              <dd>{activeOffice.timezone}</dd>
            </div>
          </dl>
        </div>

        {/* Complete Textual Office List (Accessible & Static-Readable) */}
        <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
          {offices.map((office) => (
            <div
              key={`list-${office.id}`}
              className={cn(
                'rounded-2xl border p-4 transition-colors',
                office.id === activeOffice.id
                  ? 'border-[var(--accent-primary)] bg-[var(--surface-card)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]',
              )}
            >
              <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {office.role} — {office.city}, {office.country}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{office.address}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
