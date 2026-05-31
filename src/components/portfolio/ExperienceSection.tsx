import type { Experience, Metric } from "@/types";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export default function ExperienceSection({ experiences }: ExperienceSectionProps) {
  if (experiences.length === 0) return null;

  return (
    <section className="px-6 md:px-20 py-20 md:py-40 reveal" id="experience">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant flex items-center gap-4">
          01 <span className="w-8 h-[1px] bg-white/20" /> EXPERIENCE
        </h2>
      </div>
      <div className="space-y-12">
        {experiences.map((exp, i) => (
          <ExperienceCard key={exp.id} experience={exp} isFeatured={i === 0} />
        ))}
      </div>
    </section>
  );
}

function ExperienceCard({
  experience: exp,
  isFeatured,
}: {
  experience: Experience;
  isFeatured: boolean;
}) {
  const techStack = exp.techStack as unknown as string[];
  const metrics = exp.metrics as unknown as Metric[];

  if (isFeatured) {
    return (
      <div className="bg-surface-container-lowest p-6 md:p-16 border-l-2 border-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <span className="font-mono text-[10px] sm:text-xs bg-primary/10 text-primary px-2 sm:px-3 py-1 border border-primary/20 uppercase tracking-wider">
            {exp.isCurrent ? "Current Focus" : "Featured"}
          </span>
        </div>
        <div className="flex flex-col md:flex-row justify-between mb-12 md:mb-16 gap-4 md:gap-6 mt-6 md:mt-0">
          <div>
            <h3 className="font-display text-3xl md:text-[40px] leading-tight text-primary mb-2 font-bold">
              {exp.company}
            </h3>
            <p className="font-mono text-xs md:text-sm text-primary font-medium tracking-wider uppercase">
              {exp.role}
            </p>
          </div>
          <div className="md:text-right">
            <p className="font-mono text-xs md:text-sm text-primary/60 uppercase">
              {exp.startDate} — {exp.isCurrent ? "Present" : exp.endDate}
            </p>
            {exp.location && (
              <p className="font-mono text-[10px] sm:text-xs text-primary/30 mt-1 uppercase">
                {exp.location}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base md:text-lg text-on-surface leading-relaxed">
              {exp.description}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-black/60 p-6 md:p-8 border border-white/10 rounded-lg h-full">
              {techStack.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded bg-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-[18px] md:text-[24px]">
                        terminal
                      </span>
                    </div>
                    <p className="font-mono text-[10px] md:text-xs text-primary/60 uppercase tracking-widest">
                      Tech Stack
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 md:px-3 py-1 bg-surface-container-highest font-mono text-[10px] md:text-xs rounded text-on-surface"
                      >
                        {tech.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {metrics.length > 0 && (
                <div className="space-y-4 md:space-y-6 pt-6 border-t border-white/10">
                  {metrics.map((m, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="font-display text-3xl md:text-4xl text-primary/20 font-bold">
                        {m.value}
                      </span>
                      <p className="font-mono text-[10px] md:text-xs text-on-surface-variant uppercase leading-tight">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {exp.quote && (
                <div className="mt-8 md:mt-12">
                  <p className="text-sm md:text-base text-on-surface-variant italic leading-relaxed border-l border-primary/40 pl-4 md:pl-6">
                    &ldquo;{exp.quote}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest p-6 md:p-10 border border-white/5 hover:border-white/20 transition-colors">
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-2">
        <div>
          <h3 className="font-display text-xl text-primary font-semibold">{exp.company}</h3>
          <p className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
            {exp.role}
          </p>
        </div>
        <p className="font-mono text-xs text-primary/60 uppercase">
          {exp.startDate} — {exp.isCurrent ? "Present" : exp.endDate}
        </p>
      </div>
      <p className="text-on-surface-variant leading-relaxed mb-4">{exp.description}</p>
      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-surface-container-highest font-mono text-[10px] rounded text-on-surface-variant"
            >
              {tech.toUpperCase()}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
