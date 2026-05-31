import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProjectForm from "@/components/dashboard/ProjectForm";

export default async function ProjectsPage() {
  const session = await auth();
  const projects = await prisma.project.findMany({
    where: { userId: session!.user!.id! },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Projects
        </h1>
        <p className="text-on-surface-variant text-sm">
          Showcase your best work. Projects appear in a two-column grid.
        </p>
      </div>
      <ProjectForm projects={projects} />
    </div>
  );
}
