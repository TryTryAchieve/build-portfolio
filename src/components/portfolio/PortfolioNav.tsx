import type { PersonalInfo } from "@/types";

interface PortfolioNavProps {
  personalInfo: PersonalInfo;
}

export default function PortfolioNav({ personalInfo }: PortfolioNavProps) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-6 md:px-20 h-20 mx-auto">
      <div className="font-display text-xl font-bold tracking-tighter text-primary">
        {personalInfo.fullName.toUpperCase()}
      </div>
      <div className="hidden md:flex gap-8 items-center">
        <a
          className="font-mono text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-300"
          href="#experience"
        >
          Experience
        </a>
        <a
          className="font-mono text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-300"
          href="#projects"
        >
          Projects
        </a>
        <a
          className="font-mono text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-300"
          href="#skills"
        >
          Skills
        </a>
        <a
          className="font-mono text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-300"
          href="#education"
        >
          Education
        </a>
      </div>
      {personalInfo.email && (
        <a
          href={`mailto:${personalInfo.email}`}
          className="hidden sm:block bg-primary text-on-primary px-6 py-2 font-mono text-xs uppercase tracking-widest hover:opacity-90 active:opacity-70 transition-all"
        >
          Contact
        </a>
      )}
    </nav>
  );
}
