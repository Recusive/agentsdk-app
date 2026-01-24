import {
  Header,
  Hero,
  InstallSection,
  FeaturesSection,
  BenchmarksSection,
  ArchitectureSection,
  ComparisonSection,
  ChangelogSection,
  CodeSection,
  CTASection,
  Footer,
} from './(home)/_components';

export default function HomePage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-[1200px] mx-auto px-8">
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
