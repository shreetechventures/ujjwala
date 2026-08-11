import { strengths } from "../../data/siteData";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
export function WhyChooseUs() {
  return (
    <section id="quality" aria-labelledby="quality-title" className="section-space bg-navy">
      <Container>
        <Reveal>
          <SectionHeading
            light
            eyebrow="The Ujjawal difference"
            title="A better standard of partnership."
            description="Good engineering is more than a finished part. It is confidence in every decision, timeline and outcome."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map(({ title, description, icon: Icon }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article className="border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
                <Icon className="text-orange-light" size={31} strokeWidth={1.6} />
                <h3 className="mt-7 text-lg font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-blue-100">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
