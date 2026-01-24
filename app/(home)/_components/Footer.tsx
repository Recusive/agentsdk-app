import Link from 'next/link';
import { footerLinks } from '../_lib/data';
import { SectionDivider } from '@/components/ui/section-divider';

export function Footer(): React.JSX.Element {
  return (
    <footer className="bg-background">
      <div className="max-w-[1000px] mx-auto px-[10px] border-x border-border">
        <SectionDivider />
        <div className="py-8 flex justify-between items-center text-[13px] text-muted">
          <div>© 2026 Recursive Labs</div>
          <div className="flex gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="text-muted no-underline transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
