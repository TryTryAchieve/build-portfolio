import Link from "next/link";
import { auth } from "@/lib/auth";
import MainNav from "@/components/dashboard/MainNav";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-6 md:px-20 h-16">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tighter text-primary"
        >
          build.portfolio
        </Link>
        <MainNav session={session} />
      </nav>
      <main className="pt-16 min-h-screen">{children}</main>
    </>
  );
}
