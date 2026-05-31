import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ExperienceForm from "@/components/dashboard/ExperienceForm";

export default async function ExperiencePage() {
  const session = await auth();
  const experiences = await prisma.experience.findMany({
    where: { userId: session!.user!.id! },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Experience
        </h1>
        <p className="text-on-surface-variant text-sm">
          Add your work experience. The first entry will be featured prominently.
        </p>
      </div>
      <ExperienceForm experiences={experiences} />
    </div>
  );
}
