import { Box, Cpu } from 'lucide-react';
import { RiOpenaiFill, RiClaudeFill, RiGeminiFill } from 'react-icons/ri';
import { SiOllama } from 'react-icons/si';
import { BsTwitterX } from 'react-icons/bs';
import { SectionLabel } from '@/app/_shared/layout';
import { providers } from '../../_lib/data';

const iconMap: Record<string, React.ReactNode> = {
  'circle': <RiOpenaiFill className="w-6 h-6 sm:w-7 sm:h-7 opacity-70" />,
  'layers': <RiClaudeFill className="w-6 h-6 sm:w-7 sm:h-7 opacity-70" />,
  'hexagon': <RiGeminiFill className="w-6 h-6 sm:w-7 sm:h-7 opacity-70" />,
  'square': <SiOllama className="w-6 h-6 sm:w-7 sm:h-7 opacity-70" />,
  'circle-dot': <BsTwitterX className="w-6 h-6 sm:w-7 sm:h-7 opacity-70" />,
  'box': <Box className="w-6 h-6 sm:w-7 sm:h-7 opacity-70" />,
  'cpu': <Cpu className="w-6 h-6 sm:w-7 sm:h-7 opacity-70" />,
};

function ProviderCard({ provider }: { provider: { name: string; icon: string } }): React.JSX.Element {
  return (
    <div className="shrink-0 w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] bg-card-bg border border-border rounded-xl flex flex-col items-center justify-center gap-1 sm:gap-1.5 text-muted font-mono text-[9px] sm:text-[10px] transition-all duration-200 cursor-pointer hover:border-accent">
      {iconMap[provider.icon]}
      {provider.name}
    </div>
  );
}

export function ProvidersStrip(): React.JSX.Element {
  return (
    <div>
      <SectionLabel>Works with these providers</SectionLabel>
      <div className="relative overflow-hidden">
        {/* Left fade gradient */}
        <div
          className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--background), transparent)' }}
        />
        {/* Right fade gradient */}
        <div
          className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--background), transparent)' }}
        />
        {/* Infinite scrolling provider cards */}
        <div className="flex gap-3 sm:gap-4 w-max py-1 marquee-scroll">
          {providers.map((provider) => (
            <ProviderCard key={provider.name} provider={provider} />
          ))}
          {providers.map((provider) => (
            <ProviderCard key={`${provider.name}-dup`} provider={provider} />
          ))}
        </div>
      </div>
    </div>
  );
}
