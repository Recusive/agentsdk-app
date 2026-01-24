import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection(): React.JSX.Element {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-semibold mb-4 tracking-tight">
        Start building agents
      </h2>
      <p className="text-[17px] text-muted mb-8 max-w-[480px] mx-auto">
        Read the docs, explore examples, or dive straight into the code.
      </p>
      <div className="flex gap-4 justify-center">
        <Button
          asChild
          className="font-mono text-sm px-7 py-3.5 h-auto rounded-lg"
        >
          <Link href="#">
            Get Started
            <ArrowRight className="h-3.5 w-3.5 ml-2" />
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="font-mono text-sm px-7 py-3.5 h-auto rounded-lg border-border text-foreground hover:bg-card-bg"
        >
          <Link href="#">
            View on GitHub
          </Link>
        </Button>
      </div>
    </section>
  );
}
