import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../context/LanguageContext";
import Button from "../components/ui/Button";
import projects from "../data/projects";

const featuredProjects = [
  "carouselSimpeIndicators",
  "carouselTtdPdfIndicators",
  "carouselHppIndicators",
].map((id) => projects.find((project) => project.id === id)).filter(Boolean);

export default function SelectedWork() {
  const { t, lang } = useLanguage();

  return (
    <section id="selected-work" aria-labelledby="selected-work-title" className="px-5 pt-12 md:pt-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-accent/15 bg-linear-to-b from-accent/10 to-accent/5 p-5 sm:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="selected-work-title" className="text-3xl font-semibold md:text-4xl">{t.selected.title}</h2>
          <Button to="/portfolio" variant="outline">
            {t.selected.all}
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Button>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[3fr_2fr]">
          {featuredProjects.map((project, index) => {
            const isPrimary = index === 0;
            const titleId = `selected-${project.id}`;

            return (
              <article key={project.id} className={isPrimary ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : undefined}>
                <Link
                  to={`/portfolio#project-${project.id}`}
                  aria-labelledby={titleId}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-colors hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <div className={`aspect-2/1 overflow-hidden border-b border-line bg-bg-alt ${isPrimary ? "lg:grow" : "lg:aspect-[5/2]"}`}>
                    <img
                      src={project.images[0]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                    <div>
                      <h3 id={titleId} className={isPrimary ? "text-2xl font-semibold" : "text-lg font-semibold"}>
                        {project.short_name}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">{project.tagline[lang]}</p>
                    </div>
                    <FontAwesomeIcon icon={faArrowRight} className="shrink-0 text-sm text-accent transition-transform motion-safe:group-hover:translate-x-1" />
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
