import { SectionLabel } from '@/app/_shared/layout';
import { CodeBlock, CodeLine, Kw, Str, Fn, Typ, Cmt } from '@/app/_shared/code';
import { FadeIn } from '@/app/_shared/animation';

const mainRsCode = `use agents_sdk::{Agent, Tool};

// Define a tool with derive macro
#[derive(Tool)]
struct SearchTool {
    query: String,
}

#[tokio::main]
async fn main() -> Result<()> {
    let agent = Agent::builder()
        .model("claude-sonnet-4")
        .tool(SearchTool::default())
        .build()?;

    let response = agent
        .run("Find recent Rust news")
        .await?;

    println!("{}", response);
    Ok(())
}`;

const cargoTomlCode = `[package]
name = "my-agent"
version = "0.1.0"
edition = "2024"

[dependencies]
agents-sdk = "0.4"
tokio = { version = "1", features = ["full"] }

# Optional: enable specific providers
[features]
default = ["anthropic"]
anthropic = []
openai = []
ollama = []`;

export function CodeSection(): React.JSX.Element {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto">
        <FadeIn>
          <SectionLabel>Quick Start</SectionLabel>
        </FadeIn>
        <FadeIn delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mt-6 sm:mt-8">
            {/* main.rs */}
            <CodeBlock filename="main.rs" code={mainRsCode}>
              <CodeLine num={1}>
                <Kw>use</Kw> agents_sdk::{'{'}Agent, Tool{'}'};
              </CodeLine>
              <CodeLine num={2} />
              <CodeLine num={3}>
                {/* Define a tool with derive macro */}
                <Cmt>{'// Define a tool with derive macro'}</Cmt>
              </CodeLine>
              <CodeLine num={4}>
                #[<Fn>derive</Fn>(Tool)]
              </CodeLine>
              <CodeLine num={5}>
                <Kw>struct</Kw> <Typ>SearchTool</Typ> {'{'}
              </CodeLine>
              <CodeLine num={6}>
                {'    '}query: <Typ>String</Typ>,
              </CodeLine>
              <CodeLine num={7}>{'}'}</CodeLine>
              <CodeLine num={8} />
              <CodeLine num={9}>
                #[<Fn>tokio::main</Fn>]
              </CodeLine>
              <CodeLine num={10}>
                <Kw>async fn</Kw> <Fn>main</Fn>() -{'>'} <Typ>Result</Typ>
                {'<'}(){'>'} {'{'}
              </CodeLine>
              <CodeLine num={11}>
                {'    '}
                <Kw>let</Kw> agent = Agent::builder()
              </CodeLine>
              <CodeLine num={12}>
                {'        '}.<Fn>model</Fn>(<Str>&quot;claude-sonnet-4&quot;</Str>)
              </CodeLine>
              <CodeLine num={13}>
                {'        '}.<Fn>tool</Fn>(SearchTool::default())
              </CodeLine>
              <CodeLine num={14}>
                {'        '}.<Fn>build</Fn>()?;
              </CodeLine>
              <CodeLine num={15} />
              <CodeLine num={16}>
                {'    '}
                <Kw>let</Kw> response = agent
              </CodeLine>
              <CodeLine num={17}>
                {'        '}.<Fn>run</Fn>(<Str>&quot;Find recent Rust news&quot;</Str>)
              </CodeLine>
              <CodeLine num={18}>
                {'        '}.<Kw>await</Kw>?;
              </CodeLine>
              <CodeLine num={19} />
              <CodeLine num={20}>
                {'    '}
                <Fn>println!</Fn>(<Str>&quot;{'{}'}&quot;</Str>, response);
              </CodeLine>
              <CodeLine num={21}>
                {'    '}
                <Typ>Ok</Typ>(())
              </CodeLine>
              <CodeLine num={22}>{'}'}</CodeLine>
            </CodeBlock>

            {/* Cargo.toml */}
            <CodeBlock filename="Cargo.toml" code={cargoTomlCode}>
              <CodeLine num={1}>[package]</CodeLine>
              <CodeLine num={2}>
                name = <Str>&quot;my-agent&quot;</Str>
              </CodeLine>
              <CodeLine num={3}>
                version = <Str>&quot;0.1.0&quot;</Str>
              </CodeLine>
              <CodeLine num={4}>
                edition = <Str>&quot;2024&quot;</Str>
              </CodeLine>
              <CodeLine num={5} />
              <CodeLine num={6}>[dependencies]</CodeLine>
              <CodeLine num={7}>
                agents-sdk = <Str>&quot;0.4&quot;</Str>
              </CodeLine>
              <CodeLine num={8}>
                tokio = {'{'} version = <Str>&quot;1&quot;</Str>, features = [
                <Str>&quot;full&quot;</Str>] {'}'}
              </CodeLine>
              <CodeLine num={9} />
              <CodeLine num={10}>
                {/* Optional: enable specific providers */}
                <Cmt>{'# Optional: enable specific providers'}</Cmt>
              </CodeLine>
              <CodeLine num={11}>[features]</CodeLine>
              <CodeLine num={12}>
                default = [<Str>&quot;anthropic&quot;</Str>]
              </CodeLine>
              <CodeLine num={13}>anthropic = []</CodeLine>
              <CodeLine num={14}>openai = []</CodeLine>
              <CodeLine num={15}>ollama = []</CodeLine>
            </CodeBlock>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
