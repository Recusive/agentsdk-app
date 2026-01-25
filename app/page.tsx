import { Header, Footer } from '@/components/shared';
import {
  Hero,
  InstallSection,
  FeaturesSection,
  BenchmarksSection,
  ArchitectureSection,
  ComparisonSection,
  ChangelogSection,
  CodeSection,
  CTASection,
} from './(home)/_components';

export default function HomePage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="relative max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-[10px] lg:border-x lg:border-border">
        <Hero />
        <InstallSection />
        <FeaturesSection />
        <BenchmarksSection />
        <ArchitectureSection />
        <ComparisonSection />
        <ChangelogSection />
        <CodeSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
