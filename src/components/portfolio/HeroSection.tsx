import type { PersonalInfo } from "@/types";

interface HeroSectionProps {
  personalInfo: PersonalInfo;
}

export default function HeroSection({ personalInfo }: HeroSectionProps) {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center px-6 md:px-20 py-20 md:py-40 reveal">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-10 lg:col-span-8">
          {personalInfo.tagline && (
            <div className="mb-6 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary" />
              <span className="font-mono text-xs md:text-sm uppercase tracking-widest text-primary">
                {personalInfo.tagline}
              </span>
            </div>
          )}
          <h1 className="font-display text-5xl md:text-7xl leading-tight md:leading-[1.1] text-primary mb-8 max-w-4xl font-bold tracking-tight">
            {personalInfo.title}
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant mb-12 max-w-2xl leading-relaxed">
            {personalInfo.summary}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-6 items-start sm:items-center">
            <a
              className="flex items-center gap-2 font-mono text-sm hover:text-primary transition-colors"
              href={`mailto:${personalInfo.email}`}
            >
              <span className="material-symbols-outlined text-primary">mail</span>
              <span className="break-all">{personalInfo.email}</span>
            </a>
            <div className="flex gap-4 sm:ml-auto w-full sm:w-auto mt-4 sm:mt-0">
              {personalInfo.githubUrl && (
                <a
                  className="font-mono text-xs border border-white/20 px-4 py-2 hover:bg-white hover:text-black transition-all text-center flex-1 sm:flex-none uppercase tracking-widest"
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )}
              {personalInfo.linkedinUrl && (
                <a
                  className="font-mono text-xs border border-white/20 px-4 py-2 hover:bg-white hover:text-black transition-all text-center flex-1 sm:flex-none uppercase tracking-widest"
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              )}
              {personalInfo.twitterUrl && (
                <a
                  className="font-mono text-xs border border-white/20 px-4 py-2 hover:bg-white hover:text-black transition-all text-center flex-1 sm:flex-none uppercase tracking-widest"
                  href={personalInfo.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Twitter
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
