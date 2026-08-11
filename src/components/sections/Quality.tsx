import { ShieldCheck, HardHat, Leaf, BadgeCheck, ScanLine } from "lucide-react";
import { certifications, qualitySteps } from "../../data/siteData";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
const icons = [ShieldCheck, HardHat, Leaf, BadgeCheck, ScanLine];
export function Quality() {
  return (
    <section
      id="quality-detail"
      aria-labelledby="quality-detail-title"
      className="section-space scroll-mt-20 bg-white"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Quality systems"
            title="Quality is engineered into the process."
            description="Our work is guided by documented controls, a safety-first culture and the simple discipline of checking what matters before it reaches your line."
          />
        </Reveal>
        <div className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {certifications.map((cert, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={cert} delay={index * 60}>
                <div className="flex min-h-32 flex-col items-center justify-center border-2 border-navy/15 bg-navy-pale p-4 text-center">
                  <Icon size={29} className="text-navy" />
                  <p className="mt-3 text-sm font-extrabold text-navy">{cert}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-steel">
                    System / standard
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="border-l-4 border-orange bg-mist p-7">
              <h3 className="text-xl font-bold text-navy">Safety and responsibility</h3>
              <p className="mt-4 text-sm leading-7 text-steel">
                Every job begins with a risk-aware plan. We maintain controlled work instructions,
                PPE compliance, trained operators and responsible material handling so our people
                and your project stay protected.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-4">
            {qualitySteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 70}>
                <div className="relative border-t-2 border-orange pt-5">
                  <span className="text-3xl font-extrabold text-orange/30">0{index + 1}</span>
                  <h3 className="mt-2 font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-steel">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
