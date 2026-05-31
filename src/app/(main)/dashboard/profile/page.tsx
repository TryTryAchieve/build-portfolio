import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProfileForm from "@/components/dashboard/ProfileForm";

export default async function ProfilePage() {
  const session = await auth();
  const personalInfo = await prisma.personalInfo.findUnique({
    where: { userId: session!.user!.id! },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Personal Info
        </h1>
        <p className="text-on-surface-variant text-sm">
          This information appears in the hero section of your portfolio.
        </p>
      </div>
      <ProfileForm initialData={personalInfo} />
    </div>
  );
}
