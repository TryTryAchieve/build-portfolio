import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import PortfolioNav from "@/components/portfolio/PortfolioNav";
import HeroSection from "@/components/portfolio/HeroSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import EducationSection from "@/components/portfolio/EducationSection";
import PortfolioFooter from "@/components/portfolio/PortfolioFooter";
import RevealScript from "@/components/portfolio/RevealScript";

interface PageProps {
  params: Promise<{ username: string }>;
}

async function getPortfolioData(username: string) {
  const user = await prisma.user.findUnique({
    where: { slug: username },
    include: {
      personalInfo: true,
      experiences: { orderBy: { sortOrder: "asc" } },
      projects: { orderBy: { sortOrder: "asc" } },
      skillCategories: { orderBy: { sortOrder: "asc" } },
      educations: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!user || user.portfolioStatus !== "LIVE" || !user.personalInfo) {
    return null;
  }

  return user;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { username } = await params;
  const data = await getPortfolioData(username);

  if (!data?.personalInfo) {
    return { title: "Portfolio Not Found" };
  }

  const { personalInfo } = data;
  return {
    title: `${personalInfo.fullName} | ${personalInfo.title}`,
    description: personalInfo.summary.slice(0, 160),
    openGraph: {
      title: `${personalInfo.fullName} | ${personalInfo.title}`,
      description: personalInfo.summary.slice(0, 160),
      type: "profile",
    },
  };
}

export default async function PortfolioPage({ params }: PageProps) {
  const { username } = await params;
  const data = await getPortfolioData(username);

  if (!data || !data.personalInfo) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen text-on-surface">
      <PortfolioNav personalInfo={data.personalInfo} />
      <main className="max-w-[1200px] mx-auto pt-20 overflow-x-hidden">
        <HeroSection personalInfo={data.personalInfo} />
        <ExperienceSection experiences={data.experiences} />
        <ProjectsSection projects={data.projects} />
        <SkillsSection categories={data.skillCategories} />
        <EducationSection educations={data.educations} />
        <PortfolioFooter personalInfo={data.personalInfo} />
      </main>

      {/* Ambient light effects */}
      <div className="fixed top-[-10%] right-[-10%] w-[80%] md:w-[50%] h-[50%] bg-white/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] md:w-[30%] h-[30%] bg-white/3 blur-[60px] md:blur-[100px] rounded-full pointer-events-none z-0" />

      <RevealScript />
    </div>
  );
}
