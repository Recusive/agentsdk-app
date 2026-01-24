import { SectionLabel, ArrowDownIcon } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { architectureLayers, architectureLegend } from '../_lib/data';

export function ArchitectureSection(): React.JSX.Element {
  return (
    <section className="pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <SectionLabel>Architecture</SectionLabel>
        <div className="bg-card-bg border border-border rounded-2xl p-12 mt-8">
        <div className="flex flex-col gap-4 max-w-[800px] mx-auto">
          {architectureLayers.map((layer, layerIdx) => (
            <div key={layerIdx}>
              {/* Layer row */}
              <div className="flex items-stretch gap-3">
                {/* Label */}
                <div className="w-[120px] shrink-0 font-mono text-[11px] uppercase tracking-[0.5px] text-muted flex items-center">
                  {layer.label}
                </div>
                {/* Boxes */}
                <div className="flex-1 flex gap-2">
                  {layer.boxes.map((box, boxIdx) => (
                    <div
                      key={boxIdx}
                      className="flex-1 rounded-lg py-4 px-5 text-center font-mono text-[13px] text-foreground transition-all duration-200"
                      style={{
                        background: box.highlight ? 'rgba(224, 122, 107, 0.1)' : 'var(--background)',
                        border: `1px solid ${box.highlight ? 'var(--accent)' : 'var(--border)'}`,
                      }}
                    >
                      {box.name}
                      <small className="block text-[10px] text-muted mt-1">
                        {box.sub}
                      </small>
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrow between layers */}
              {layerIdx < architectureLayers.length - 1 && (
                <div className="flex justify-center py-2 text-muted">
                  <ArrowDownIcon />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-8 mt-8 pt-6 border-t border-border">
          {architectureLegend.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-xs text-muted"
            >
              <div
                className="w-3 h-3 rounded"
                style={{ background: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        </div>
      </div>
      <SectionDivider className="mt-[30px]" />
    </section>
  );
}
