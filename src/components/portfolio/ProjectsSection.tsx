import type { Project } from "@/types";

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  if (projects.length === 0) return null;

  return (
    <section className="px-6 md:px-20 py-20 md:py-40 reveal" id="projects">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-12 md:mb-16 flex items-center gap-4">
        02 <span className="w-8 h-[1px] bg-white/20" /> PROJECTS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
        {projects.map((proj) => (
          <ProjectCard key={proj.id} project={proj} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project: proj }: { project: Project }) {
  const techStack = proj.techStack as unknown as string[];

  return (
    <div className="group relative bg-surface-container-lowest overflow-hidden border border-white/10 hover:border-white/100 transition-colors flex flex-col h-full">
      {proj.imageUrl && (
        <div className="aspect-video relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={proj.title}
            className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
            src={proj.imageUrl}
          />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-all duration-500" />
        </div>
      )}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4 md:mb-6">
          <h3 className="font-display text-xl md:text-2xl text-primary font-semibold">
            {proj.title}
          </h3>
          <span className="font-mono text-[10px] md:text-xs text-primary/40 mt-1 shrink-0 ml-4">
            {proj.dateRange}
          </span>
        </div>
        <p className="text-sm md:text-base text-on-surface-variant mb-6 md:mb-8 flex-grow">
          {proj.description}
        </p>
        {techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 md:px-3 py-1 border border-white/10 font-mono text-[10px] md:text-xs uppercase"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-4 mt-auto">
          {proj.sourceUrl && (
            <a
              className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:gap-4 transition-all uppercase tracking-wider"
              href={proj.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Source{" "}
              <span className="material-symbols-outlined text-[18px] md:text-[24px]">
                arrow_right_alt
              </span>
            </a>
          )}
          {proj.liveUrl && (
            <a
              className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:gap-4 transition-all uppercase tracking-wider"
              href={proj.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo{" "}
              <span className="material-symbols-outlined text-[18px] md:text-[24px]">
                arrow_right_alt
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
