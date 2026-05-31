import type { PersonalInfo } from "@/types";

interface PortfolioFooterProps {
  personalInfo: PersonalInfo;
}

export default function PortfolioFooter({ personalInfo }: PortfolioFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full py-8 md:py-12 px-6 md:px-20 border-t border-white/10 reveal">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 max-w-[1200px] mx-auto">
        <div className="font-mono text-sm font-bold text-primary text-center md:text-left uppercase tracking-wider">
          {personalInfo.fullName}
        </div>
        <p className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-on-surface-variant text-center md:text-left">
          &copy; {year} {personalInfo.fullName.toUpperCase()}. ALL RIGHTS RESERVED.
        </p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {personalInfo.githubUrl && (
            <a
              className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-all duration-300"
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          )}
          {personalInfo.linkedinUrl && (
            <a
              className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-all duration-300"
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          )}
          {personalInfo.twitterUrl && (
            <a
              className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-all duration-300"
              href={personalInfo.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          )}
          <a
            className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-all duration-300"
            href={`mailto:${personalInfo.email}`}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
