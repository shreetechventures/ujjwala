import { services } from "../../data/siteData";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
export function ServicesPreview() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-space bg-mist">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Built for the work that matters."
            description="A focused suite of capabilities helps you move from drawing to dependable output with fewer handoffs."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, icon: Icon }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article className="group h-full border border-line bg-white p-6 transition-all hover:-translate-y-2 hover:border-orange hover:shadow-xl">
                <Icon className="text-orange" size={32} strokeWidth={1.6} />
                <h3 className="mt-7 text-lg font-bold text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-steel">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="#services-detail" variant="dark">
            View all capabilities
          </Button>
        </div>
      </Container>
    </section>
  );
}
