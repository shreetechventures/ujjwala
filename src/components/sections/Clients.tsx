import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { clients, testimonials } from "../../data/siteData";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
export function Clients() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setIndex((current) => (current + 1) % testimonials.length);
  const previous = () =>
    setIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(next, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);
  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="section-space scroll-mt-20 bg-mist"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our clients"
            title="Built on trust, proven over time."
            description="Manufacturers and infrastructure teams choose us when consistency, responsiveness and technical ownership matter."
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {clients.map((client, index) => (
            <Reveal key={client} delay={index * 45}>
              <div className="flex h-20 items-center justify-center border border-line bg-white px-3 text-center text-sm font-extrabold tracking-tight text-steel grayscale">
                {client}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div
            className="relative mx-auto mt-14 max-w-3xl border border-line bg-white p-7 text-center shadow-sm sm:p-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") previous();
              if (event.key === "ArrowRight") next();
            }}
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <div aria-live="polite">
              <div className="flex justify-center gap-1 text-orange">
                {Array.from({ length: testimonials[index].rating }).map((_, star) => (
                  <Star key={star} size={17} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-6 text-lg leading-8 text-navy sm:text-xl">
                “{testimonials[index].quote}”
              </blockquote>
              <p className="mt-6 text-sm font-bold text-navy">{testimonials[index].name}</p>
              <p className="mt-1 text-xs text-steel">{testimonials[index].company}</p>
            </div>
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={previous}
              className="focus-ring absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-line p-2 text-navy hover:bg-navy-pale"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={next}
              className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-line p-2 text-navy hover:bg-navy-pale"
            >
              <ChevronRight size={18} />
            </button>
            <div className="mt-7 flex justify-center gap-2">
              {testimonials.map((testimonial, dot) => (
                <button
                  key={testimonial.name}
                  type="button"
                  aria-label={`Show testimonial ${dot + 1}`}
                  aria-current={index === dot}
                  onClick={() => setIndex(dot)}
                  className={`focus-ring h-2.5 w-2.5 rounded-full ${index === dot ? "bg-orange" : "bg-line"}`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
