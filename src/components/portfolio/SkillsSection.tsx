import type { SkillCategory, Skill } from "@/types";

interface SkillsSectionProps {
  categories: SkillCategory[];
}

export default function SkillsSection({ categories }: SkillsSectionProps) {
  if (categories.length === 0) return null;

  return (
    <section
      className="px-6 md:px-20 py-20 md:py-40 bg-surface-container-lowest/50 reveal"
      id="skills"
    >
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-12 md:mb-16 flex items-center gap-4">
        03 <span className="w-8 h-[1px] bg-white/20" /> TECHNICAL STACK
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
        {categories.map((cat) => {
          const skills = cat.skills as unknown as Skill[];
          return (
            <div key={cat.id} className="space-y-6 md:space-y-8">
              <h3 className="font-display text-lg md:text-xl text-primary flex items-center gap-3 font-semibold">
                <span
                  className="material-symbols-outlined text-[20px] md:text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {cat.icon}
                </span>
                {cat.name.toUpperCase()}
              </h3>
              <ul className="space-y-3 md:space-y-4">
                {skills.map((skill, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-3 font-mono text-xs md:text-sm break-words ${
                      skill.isHighlighted
                        ? "text-primary font-medium"
                        : "text-on-surface-variant"
                    }`}
                  >
                    <span className="text-primary/20 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {skill.name.toUpperCase()}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
