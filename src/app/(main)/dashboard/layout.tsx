import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import ToastContainer from "@/components/ui/Toast";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: "dashboard" },
  { href: "/dashboard/profile", label: "Profile", icon: "person" },
  { href: "/dashboard/experience", label: "Experience", icon: "work" },
  { href: "/dashboard/projects", label: "Projects", icon: "code" },
  { href: "/dashboard/skills", label: "Skills", icon: "psychology" },
  { href: "/dashboard/education", label: "Education", icon: "school" },
  { href: "/dashboard/settings", label: "Settings", icon: "settings" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className="hidden md:flex flex-col w-56 border-r border-white/10 bg-surface-container-low py-6">
        <div className="px-4 mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
            build.portfolio
          </p>
        </div>
        <nav className="flex-1 space-y-1 px-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 text-sm text-on-surface-variant hover:text-primary hover:bg-white/5 transition-colors group"
            >
              <span className="material-symbols-outlined text-[18px] group-hover:text-primary">
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-low border-t border-white/10 z-40 flex">
        {navItems.slice(0, 5).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex-1 flex flex-col items-center py-2 text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">
              {item.icon}
            </span>
            <span className="text-[10px] font-mono mt-1">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="max-w-4xl mx-auto p-6 md:p-10">{children}</div>
      </div>

      <ToastContainer />
    </div>
  );
}
