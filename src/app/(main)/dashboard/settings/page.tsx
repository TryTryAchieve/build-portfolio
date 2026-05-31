import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SettingsForm from "@/components/dashboard/SettingsForm";

export default async function SettingsPage() {
  const session = await auth();
  const user = await prisma.user.findUnique({
    where: { id: session!.user!.id! },
    select: { slug: true, portfolioStatus: true },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Settings
        </h1>
        <p className="text-on-surface-variant text-sm">
          Configure your portfolio URL and manage publishing.
        </p>
      </div>
      <SettingsForm slug={user?.slug ?? ""} status={user?.portfolioStatus ?? "DRAFT"} />
    </div>
  );
}
