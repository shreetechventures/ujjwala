import { Check } from "lucide-react";
import { detailedServices } from "../../data/siteData";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
export function ServicesDetail() {
  return (
    <section
      id="services-detail"
      aria-labelledby="services-detail-title"
      className="section-space scroll-mt-20 bg-white"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our capabilities"
            title="Precision at every stage of production."
            description="From first concept to repeatable output, our capabilities are structured around quality, clarity and dependable delivery."
          />
        </Reveal>
        <div className="mt-14 space-y-16 md:space-y-24">
          {detailedServices.map((service, index) => (
            <Reveal key={service.title}>
              <article
                className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${index % 2 ? "md:[&>div:first-child]:order-2" : ""}`}
              >
                <div>
                  <img
                    src={service.image}
                    alt={
                      service.imageAlt ?? `${service.title} in an industrial engineering workshop`
                    }
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
                    0{index + 1} / Capability
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">{service.title}</h3>
                  <p className="mt-4 leading-7 text-steel">{service.description}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.specs.map((spec) => (
                      <li key={spec} className="flex gap-2 text-sm text-steel">
                        <Check size={17} className="mt-0.5 shrink-0 text-orange" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                  <Button href="#contact" variant="dark" className="mt-7">
                    Discuss your requirement
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
