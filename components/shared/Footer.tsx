import Link from 'next/link';
import { SectionDivider } from '@/components/ui/section-divider';

interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

const footerLinks: NavLink[] = [
  { label: 'Docs', href: '/docs' },
  { label: 'crates.io', href: 'https://crates.io/crates/agents-sdk', external: true },
  { label: 'GitHub', href: 'https://github.com/Recusive/agentsdk', external: true },
  { label: 'Discord', href: 'https://discord.gg/recursive-labs', external: true },
];

export function Footer(): React.JSX.Element {
  return (
    <footer className="bg-background">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-[10px] lg:border-x lg:border-border">
        <SectionDivider />
        <div className="py-6 sm:py-8 flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-[13px] text-muted">
          <Link
            href="https://recursive.ac/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted no-underline transition-colors duration-200 hover:text-foreground"
          >
            © 2026 Recursive Labs
          </Link>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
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
