import Link from 'next/link';
import { footerLinks } from '../_lib/data';

export function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-border py-8 px-8 flex justify-between items-center text-[13px] text-muted">
      <div>© 2026 Recursive Labs</div>
      <div className="flex gap-6">
        {footerLinks.map((link) => (
          <Link
            key={link}
            href="#"
            className="text-muted no-underline transition-colors duration-200 hover:text-foreground"
          >
            {link}
          </Link>
        ))}
      </div>
    </footer>
  );
}
