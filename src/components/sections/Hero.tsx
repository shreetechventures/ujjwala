import { ChevronDown } from "lucide-react";
import { images, stats } from "../../data/siteData";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Counter } from "../ui/Counter";
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[92svh] items-end overflow-hidden bg-navy pb-0 pt-28"
    >
      <img
        src={images.hero}
        alt="CNC machining equipment in a modern industrial workshop"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/75 to-navy/35" />
      <Container className="relative z-10 w-full pb-20">
        <div className="max-w-3xl animate-[fadeUp_0.8s_ease-out]">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-orange-light">
            Precision engineered. Proudly Indian.
          </p>
          <h1
            id="hero-title"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl"
          >
            Reliable Engineering Solutions You Can Trust
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            From precision fabrication and CNC machining to industrial components, we turn demanding
            specifications into dependable, production-ready results.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#contact">Get a Quote</Button>
            <Button href="#projects" variant="outline">
              View Our Work
            </Button>
          </div>
        </div>
      </Container>
      <a
        href="#intro"
        aria-label="Scroll to introduction"
        className="focus-ring absolute bottom-28 left-1/2 hidden -translate-x-1/2 text-white/70 md:block"
      >
        <ChevronDown className="animate-bounce" />
      </a>
      <div className="relative z-10 w-full bg-navy/95">
        <Container className="grid grid-cols-2 divide-x divide-white/10 py-5 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 text-center first:pl-0 last:pr-0">
              <p className="text-2xl font-extrabold text-white sm:text-3xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-blue-200 sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
