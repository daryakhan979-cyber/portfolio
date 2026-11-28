import { ExternalLink } from "lucide-react";
import { projects } from "@/data/profile";
import { GitHubIcon } from "../ui/BrandIcons";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

export function Projects({ alt }: { alt?: boolean }) {
  if (!projects.length) return null;

  return (
    <Section id="projects" eyebrow="Projects" title="Selected projects" alt={alt}>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.name}>
            <FadeIn delay={index * 0.05} className="h-full">
              <article className="card flex h-full flex-col">
                <span aria-hidden="true" className="title-bar mb-3 w-12" />
                <h3 className="text-2xl font-bold">{project.name}</h3>
                <p className="mt-1 text-base font-semibold text-violet">
                  <span className="sr-only">Technologies: </span>
                  {project.tech.join(", ")}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{project.description}</p>
                {(project.repo || project.live) && (
                  <div className="mt-5 flex gap-2 border-t border-border pt-4">
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                        aria-label={`${project.name} source code (opens in a new tab)`}
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                        aria-label={`${project.name} live demo (opens in a new tab)`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live demo
                      </a>
                    )}
                  </div>
                )}
              </article>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
