import type { Education } from "@/types";

interface EducationSectionProps {
  educations: Education[];
}

export default function EducationSection({ educations }: EducationSectionProps) {
  if (educations.length === 0) return null;

  return (
    <section className="px-6 md:px-20 py-20 md:py-40 reveal" id="education">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-12 md:mb-16 flex items-center gap-4">
        04 <span className="w-8 h-[1px] bg-white/20" /> EDUCATION
      </h2>
      <div className="max-w-3xl space-y-10">
        {educations.map((edu) => (
          <div
            key={edu.id}
            className="flex flex-col md:flex-row gap-8 md:gap-12 items-start"
          >
            <div className="w-full md:w-auto font-display text-[40px] md:text-[48px] text-primary/10 select-none font-bold">
              {edu.graduationYear}
            </div>
            <div className="space-y-4 md:space-y-6">
              <div>
                <h3 className="font-display text-xl md:text-2xl text-primary mb-2 font-semibold">
                  {edu.institution}
                </h3>
                <p className="text-base md:text-lg text-on-surface-variant">
                  {edu.degree} in {edu.field}
                </p>
              </div>
              {edu.gpa && (
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 bg-surface-container-high border border-white/10 rounded">
                    <p className="font-mono text-[10px] md:text-xs text-primary/40 mb-1 uppercase">
                      GPA
                    </p>
                    <p className="font-display text-base md:text-xl text-primary font-semibold">
                      {edu.gpa}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
