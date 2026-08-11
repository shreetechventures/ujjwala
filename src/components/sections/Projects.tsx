import { useMemo, useState } from "react";
import { projects } from "../../data/siteData";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
export function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-space scroll-mt-20 bg-mist"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Proof in the parts we deliver."
            description="A few examples of how we partner with teams to solve practical production challenges."
          />
        </Reveal>
        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={`focus-ring rounded-full border px-4 py-2 text-xs font-bold transition-colors ${filter === category ? "border-navy bg-navy text-white" : "border-line bg-white text-steel hover:border-navy"}`}
            >
              {category}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="sr-only">
          {filtered.length
            ? `${filtered.length} projects shown`
            : "No projects match this category"}
        </div>
        {filtered.length ? (
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, index) => (
              <Reveal key={project.title} delay={index * 60}>
                <article className="h-full overflow-hidden border border-line bg-white shadow-sm">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} project`}
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-orange">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-navy">{project.title}</h3>
                    <dl className="mt-5 space-y-3 text-xs leading-5 text-steel">
                      <div>
                        <dt className="font-bold text-navy">Challenge</dt>
                        <dd>{project.challenge}</dd>
                      </div>
                      <div>
                        <dt className="font-bold text-navy">Solution</dt>
                        <dd>{project.solution}</dd>
                      </div>
                      <div>
                        <dt className="font-bold text-navy">Result</dt>
                        <dd>{project.result}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded border border-line bg-white p-10 text-center text-steel">
            No projects are available in this category yet.
          </p>
        )}
      </Container>
    </section>
  );
}
