import { images } from "../../data/siteData";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
export function QuickIntro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="section-space bg-white">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden">
            <img
              src={images.intro}
              alt="Engineer inspecting stainless steel equipment in an industrial facility"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading
            eyebrow="Who we are"
            title="Engineering that moves your business forward."
            description="Ujjawal Engineering is a Pune-based precision engineering partner for manufacturers across India. Since 2006, our team has combined hands-on craftsmanship with modern production discipline to deliver components that perform in the real world."
          />
          <p className="mt-5 text-sm leading-7 text-steel">
            Whether you need one complex assembly or a dependable production batch, we bring
            clarity, accountability and care to every order.
          </p>
          <Button href="#about" variant="dark" className="mt-7">
            Discover our story
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
