import { images, values } from "../../data/siteData";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-space bg-mist">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="About Ujjawal Engineering"
            title="The right people, process and perspective."
            description="We started with a simple belief: Indian manufacturing deserves engineering partners who care as much about consistency as they do about capability."
          />
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="space-y-5 text-steel">
              <p className="leading-7">
                Today, our 18-year journey is powered by a close-knit team of engineers, machinists
                and quality professionals in Pune. We work alongside procurement and plant teams to
                understand the pressure behind every requirement — then build solutions that hold up
                on the shop floor.
              </p>
              <p className="leading-7">
                Our approach is deliberately practical: clear communication, controlled processes
                and a respect for the details that make a measurable difference.
              </p>
              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <div className="border-l-2 border-orange bg-white p-5">
                  <p className="font-bold text-navy">Our Mission</p>
                  <p className="mt-2 text-sm leading-6">
                    To make precision engineering more accessible, reliable and responsive for
                    Indian industry.
                  </p>
                </div>
                <div className="border-l-2 border-navy bg-white p-5">
                  <p className="font-bold text-navy">Our Vision</p>
                  <p className="mt-2 text-sm leading-6">
                    To be the first call for teams building the next generation of manufacturing.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-3">
              {values.map(({ title, icon: Icon }) => (
                <div
                  key={title}
                  className="flex items-center gap-3 border border-line bg-white p-4"
                >
                  <Icon size={21} className="shrink-0 text-orange" />
                  <span className="text-sm font-bold text-navy">{title}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <div className="mt-16 grid items-center gap-8 bg-white p-4 shadow-sm sm:p-6 md:grid-cols-2">
            <img
              src={images.workshop}
              alt="Ujjawal Engineering workshop with industrial machinery"
              className="aspect-video w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="p-2 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
                Inside our workshop
              </p>
              <h3 className="mt-3 text-2xl font-bold text-navy">
                Capability you can see. Control you can measure.
              </h3>
              <ul className="mt-6 space-y-3 text-sm text-steel">
                {[
                  "CNC turning and milling for repeatable precision",
                  "In-house fabrication, welding and assembly",
                  "Material traceability and inspection documentation",
                  "Flexible production for prototypes to batch volumes",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
