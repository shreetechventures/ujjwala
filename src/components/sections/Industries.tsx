import { industries } from "../../data/siteData";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="section-space bg-white">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Where we work"
            title="Trusted across critical industries."
            description="Our components keep essential operations running, from automotive lines to water infrastructure."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {industries.map(({ title, icon: Icon }, i) => (
            <Reveal key={title} delay={i * 45}>
              <div className="flex min-h-28 flex-col items-center justify-center border border-line p-3 text-center transition-colors hover:border-navy hover:bg-navy-pale">
                <Icon size={27} strokeWidth={1.5} className="text-navy" />
                <p className="mt-3 text-xs font-bold text-steel">{title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
