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
import { FadeIn } from '@/components/ui/fade-in';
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
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto">
        <FadeIn>
          <SectionLabel>Why agents-sdk</SectionLabel>
        </FadeIn>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px mt-6 sm:mt-8 rounded-xl overflow-hidden border border-border"
          style={{ background: 'var(--border)' }}
        >
          {features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <div
                key={idx}
                className="bg-background p-5 sm:p-6 lg:p-8 transition-colors duration-200 hover:bg-card-bg"
              >
                <FadeIn delay={idx * 50}>
                  <div className="mb-3 sm:mb-4 text-accent">
                    {IconComponent && <IconComponent className="h-5 w-5 sm:h-6 sm:w-6" />}
                  </div>
                  <h3 className="font-mono text-sm font-medium mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
