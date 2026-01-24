'use client';

import { SectionLabel } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { architectureLayers, architectureLegend } from '../_lib/data';

type LayerType = 'code' | 'sdk' | 'providers' | 'storage';

interface BoxStyles {
  bg: string;
  border: string;
}

function getLayerType(label: string): LayerType {
  switch (label) {
    case 'Core SDK':
      return 'sdk';
    case 'Providers':
      return 'providers';
    case 'Storage':
      return 'storage';
    default:
      return 'code';
  }
}

function getBoxStyles(highlight: boolean, layerType: LayerType): BoxStyles {
  if (highlight) {
    return {
      bg: 'rgba(224, 122, 107, 0.12)',
      border: 'var(--accent)',
    };
  }
  switch (layerType) {
    case 'providers':
      return {
        bg: 'rgba(155, 138, 166, 0.08)',
        border: 'var(--brand-heather)',
      };
    case 'storage':
      return {
        bg: 'rgba(139, 155, 122, 0.08)',
        border: 'var(--brand-olive)',
      };
    default:
      return {
        bg: 'var(--background)',
        border: 'var(--border)',
      };
  }
}

function LayerBox({
  name,
  sub,
  highlight,
  layerType,
}: {
  name: string;
  sub: string;
  highlight: boolean;
  layerType: LayerType;
}): React.JSX.Element {
  const styles = getBoxStyles(highlight, layerType);

  return (
    <div
      className="group relative flex-1 min-w-0 rounded-lg py-3 px-3 sm:py-4 sm:px-4 text-center transition-all duration-300 sm:hover:scale-[1.03] cursor-default"
      style={{
        background: styles.bg,
        border: `1px solid ${styles.border}`,
      }}
    >
      {/* Subtle top accent line for highlighted items */}
      {highlight && (
        <div
          className="absolute inset-x-0 top-0 h-px rounded-t-lg"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
          }}
        />
      )}
      <div className="font-mono text-[11px] sm:text-[13px] font-medium text-foreground truncate">
        {name}
      </div>
      <div className="font-mono text-[9px] sm:text-[11px] text-muted mt-1 truncate opacity-70 group-hover:opacity-100 transition-opacity">
        {sub}
      </div>
    </div>
  );
}

function FlowConnector(): React.JSX.Element {
  return (
    <div className="flex justify-center py-3">
      <div className="relative">
        {/* Animated gradient line */}
        <div
          className="w-px h-8"
          style={{
            background: 'linear-gradient(180deg, var(--border) 0%, var(--accent) 50%, var(--border) 100%)',
          }}
        />
        {/* Arrow head */}
        <svg
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-accent"
          width="8"
          height="6"
          viewBox="0 0 8 6"
          fill="none"
        >
          <path
            d="M4 6L0.535898 0L7.4641 0L4 6Z"
            fill="currentColor"
            fillOpacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
}

function LayerRow({
  label,
  boxes,
  layerType,
}: {
  label: string;
  boxes: Array<{ name: string; sub: string; highlight: boolean }>;
  layerType: LayerType;
}): React.JSX.Element {
  // Color for the layer indicator
  const getIndicatorColor = (): string => {
    switch (layerType) {
      case 'sdk':
        return 'var(--accent)';
      case 'providers':
        return 'var(--brand-heather)';
      case 'storage':
        return 'var(--brand-olive)';
      default:
        return 'var(--muted)';
    }
  };

  return (
    <div
      className="relative rounded-xl p-3 sm:p-5 transition-all duration-300"
      style={{
        background: layerType === 'sdk'
          ? 'linear-gradient(135deg, rgba(224, 122, 107, 0.04) 0%, transparent 100%)'
          : 'transparent',
      }}
    >
      {/* Layer label with indicator */}
      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
        <div
          className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0"
          style={{ background: getIndicatorColor() }}
        />
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[1.5px] text-muted font-medium">
          {label}
        </span>
        {layerType === 'sdk' && (
          <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wide text-accent/60 ml-1">
            (core)
          </span>
        )}
      </div>

      {/* Boxes grid - scrollable on mobile */}
      <div className="overflow-x-auto -mx-3 px-3 sm:mx-0 sm:px-0">
        <div className="grid gap-2 sm:gap-3 min-w-max sm:min-w-0" style={{ gridTemplateColumns: `repeat(${boxes.length}, minmax(80px, 1fr))` }}>
          {boxes.map((box, idx) => (
            <LayerBox
              key={idx}
              name={box.name}
              sub={box.sub}
              highlight={box.highlight}
              layerType={layerType}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ArchitectureSection(): React.JSX.Element {
  return (
    <section className="pb-6 sm:pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <SectionLabel>Architecture</SectionLabel>

        <div className="bg-card-bg border border-border rounded-xl p-3 sm:p-6 mt-4 sm:mt-6 overflow-hidden">
          {/* Architecture diagram */}
          <div className="space-y-0">
            {architectureLayers.map((layer, idx) => (
              <div key={idx}>
                <LayerRow
                  label={layer.label}
                  boxes={layer.boxes}
                  layerType={getLayerType(layer.label)}
                />
                {idx < architectureLayers.length - 1 && <FlowConnector />}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-8 pt-6 border-t border-border/40">
            {architectureLegend.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 group cursor-default">
                <div
                  className="w-3 h-3 rounded-sm transition-transform duration-200 group-hover:scale-110"
                  style={{ background: item.color }}
                />
                <span className="font-mono text-[10px] text-muted group-hover:text-foreground transition-colors">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SectionDivider className="mt-[30px]" />
    </section>
  );
}
