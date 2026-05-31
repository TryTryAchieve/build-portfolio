import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SkillsForm from "@/components/dashboard/SkillsForm";

export default async function SkillsPage() {
  const session = await auth();
  const categories = await prisma.skillCategory.findMany({
    where: { userId: session!.user!.id! },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Technical Skills
        </h1>
        <p className="text-on-surface-variant text-sm">
          Organize skills into categories. Each category appears as a column in your portfolio.
        </p>
      </div>
      <SkillsForm categories={categories} />
    </div>
  );
}
