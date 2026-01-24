import { Circle, Layers, Hexagon, Square, CircleDot, Box, Cpu } from 'lucide-react';
import { SectionLabel } from '@/components/shared';
import { providers } from '../_lib/data';

const iconMap: Record<string, React.ReactNode> = {
  'circle': <Circle className="w-7 h-7 opacity-70" />,
  'layers': <Layers className="w-7 h-7 opacity-70" />,
  'hexagon': <Hexagon className="w-7 h-7 opacity-70" />,
  'square': <Square className="w-7 h-7 opacity-70" />,
  'circle-dot': <CircleDot className="w-7 h-7 opacity-70" />,
  'box': <Box className="w-7 h-7 opacity-70" />,
  'cpu': <Cpu className="w-7 h-7 opacity-70" />,
};

export function ProvidersStrip(): React.JSX.Element {
  return (
    <div>
      <SectionLabel>Works with these providers</SectionLabel>
      <div className="relative overflow-hidden">
        {/* Left fade gradient */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--background), transparent)' }}
        />
        {/* Right fade gradient */}
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--background), transparent)' }}
        />
        {/* Provider cards */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide py-1">
          {providers.map((provider) => (
            <div
              key={provider.name}
              className="shrink-0 w-[72px] h-[72px] bg-card-bg border border-border rounded-xl flex flex-col items-center justify-center gap-1.5 text-muted font-mono text-[10px] transition-all duration-200 cursor-pointer hover:border-accent"
            >
              {iconMap[provider.icon]}
              {provider.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
