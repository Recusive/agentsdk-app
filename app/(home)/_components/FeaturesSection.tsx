import {
  Zap,
  GitBranch,
  Wrench,
  Activity,
  RefreshCw,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import { SectionLabel } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { features } from '../_lib/data';

const iconMap: Record<string, LucideIcon> = {
  'zap': Zap,
  'git-branch': GitBranch,
  'wrench': Wrench,
  'activity': Activity,
  'refresh-cw': RefreshCw,
  'shield': Shield,
};

export function FeaturesSection(): React.JSX.Element {
  return (
    <section className="pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <SectionLabel>Why agents-sdk</SectionLabel>
        <div
          className="grid grid-cols-3 gap-px mt-8 rounded-xl overflow-hidden border border-border"
          style={{ background: 'var(--border)' }}
        >
        {features.map((feature, idx) => {
          const IconComponent = iconMap[feature.icon];
          return (
            <div
              key={idx}
              className="bg-background p-8 transition-colors duration-200 hover:bg-card-bg"
            >
              <div className="mb-4 text-accent">
                {IconComponent && <IconComponent className="h-6 w-6" />}
              </div>
              <h3 className="font-mono text-sm font-medium mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
        </div>
      </div>
      <SectionDivider className="mt-[30px]" />
    </section>
  );
}
