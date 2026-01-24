const asciiArt = `█████╗  ██████╗ ███████╗███╗   ██╗████████╗███████╗
██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝██╔════╝
███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   ███████╗
██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   ╚════██║
██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   ███████║
╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝`;

export function Hero(): React.JSX.Element {
  return (
    <section className="grid grid-cols-[auto_1fr] gap-12 pt-16 pb-12 items-start">
      {/* ASCII Art Logo */}
      <div>
        <div className="font-mono text-[11px] leading-[1.15] tracking-[-0.5px] whitespace-pre select-none relative">
          {/* Shadow layer */}
          <span className="text-muted opacity-40">
            {asciiArt}
          </span>
          {/* Foreground layer */}
          <span className="absolute top-0 left-0 text-foreground">
            {asciiArt}
          </span>
        </div>
        {/* Tagline */}
        <p className="font-mono text-[13px] uppercase tracking-[1px] text-accent mt-4 font-medium">
          A Rust SDK for AI Agents
        </p>
      </div>

      {/* Description */}
      <div className="pt-2">
        <p className="text-[26px] leading-[1.4] text-foreground-secondary tracking-[-0.3px] max-w-[580px]">
          <strong className="text-foreground font-semibold">
            Type-safe, async-first primitives
          </strong>{' '}
          for building production AI agents. Orchestrate models, define tools, and manage
          state with zero runtime overhead.
        </p>
      </div>
    </section>
  );
}
