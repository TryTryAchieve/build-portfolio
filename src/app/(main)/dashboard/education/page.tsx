import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import EducationForm from "@/components/dashboard/EducationForm";

export default async function EducationPage() {
  const session = await auth();
  const educations = await prisma.education.findMany({
    where: { userId: session!.user!.id! },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Education
        </h1>
        <p className="text-on-surface-variant text-sm">
          Add your educational background.
        </p>
      </div>
      <EducationForm educations={educations} />
    </div>
  );
}
