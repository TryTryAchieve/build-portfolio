import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import PublishButton from "@/components/dashboard/PublishButton";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session!.user!.id!;

  const [user, personalInfo, expCount, projCount, skillCount, eduCount] =
    await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { slug: true, portfolioStatus: true },
      }),
      prisma.personalInfo.findUnique({ where: { userId } }),
      prisma.experience.count({ where: { userId } }),
      prisma.project.count({ where: { userId } }),
      prisma.skillCategory.count({ where: { userId } }),
      prisma.education.count({ where: { userId } }),
    ]);

  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "localhost:3000";
  const supportsSubdomains = !rootDomain.includes(".vercel.app") && rootDomain !== "localhost:3000";
  const protocol = rootDomain.includes("localhost") ? "http" : "https";

  const portfolioDisplay = user?.slug
    ? supportsSubdomains
      ? `${user.slug}.${rootDomain}`
      : `${rootDomain}/portfolio/${user.slug}`
    : null;
  const portfolioHref = user?.slug
    ? supportsSubdomains
      ? `${protocol}://${user.slug}.${rootDomain}`
      : `${protocol}://${rootDomain}/portfolio/${user.slug}`
    : null;

  const sections = [
    {
      label: "Profile",
      href: "/dashboard/profile",
      icon: "person",
      done: !!personalInfo,
      count: personalInfo ? "Complete" : "Incomplete",
    },
    {
      label: "Experience",
      href: "/dashboard/experience",
      icon: "work",
      done: expCount > 0,
      count: `${expCount} entries`,
    },
    {
      label: "Projects",
      href: "/dashboard/projects",
      icon: "code",
      done: projCount > 0,
      count: `${projCount} entries`,
    },
    {
      label: "Skills",
      href: "/dashboard/skills",
      icon: "psychology",
      done: skillCount > 0,
      count: `${skillCount} categories`,
    },
    {
      label: "Education",
      href: "/dashboard/education",
      icon: "school",
      done: eduCount > 0,
      count: `${eduCount} entries`,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Dashboard
        </h1>
        <p className="text-on-surface-variant text-sm">
          Welcome back, {session!.user!.name ?? "there"}. Manage your portfolio below.
        </p>
      </div>

      {/* Status Card */}
      <Card className="border-l-2 border-primary">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-display text-lg text-primary font-semibold">
                Portfolio Status
              </h2>
              <StatusBadge status={user?.portfolioStatus ?? "DRAFT"} />
            </div>
            {portfolioHref && user?.portfolioStatus === "LIVE" ? (
              <a
                href={portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-mono text-primary/60 hover:text-primary transition-colors underline"
              >
                {portfolioDisplay}
              </a>
            ) : (
              <p className="text-sm text-on-surface-variant">
                {user?.slug
                  ? "Complete your profile and publish to go live."
                  : "Set a URL slug in Settings to get started."}
              </p>
            )}
          </div>
          <PublishButton status={user?.portfolioStatus ?? "DRAFT"} />
        </div>
      </Card>

      {/* Section Progress */}
      <div>
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4">
          Portfolio Sections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((s) => (
            <Link key={s.href} href={s.href}>
              <Card className="hover:border-primary transition-colors cursor-pointer h-full">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      s.done ? "text-success" : "text-outline"
                    }`}
                  >
                    {s.done ? "check_circle" : s.icon}
                  </span>
                  <h3 className="font-display text-sm font-semibold text-primary">
                    {s.label}
                  </h3>
                </div>
                <p className="text-xs font-mono text-on-surface-variant">
                  {s.count}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
