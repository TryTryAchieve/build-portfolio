import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function LandingPage() {
  const session = await auth();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="min-h-[90vh] flex flex-col justify-center px-6 md:px-20 py-20 relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto w-full">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary" />
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                build.portfolio
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-tight text-primary mb-8 font-bold tracking-tight">
              Your Resume,
              <br />
              <span className="text-on-surface-variant">Reimagined as a</span>
              <br />
              Portfolio Website.
            </h1>
            <p className="text-lg text-on-surface-variant mb-12 max-w-xl leading-relaxed">
              Sign in with Google, enter your resume details, and instantly get a
              stunning dark-themed portfolio at your own subdomain. Share it
              instead of a PDF.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {session?.user ? (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-3 font-mono text-sm uppercase tracking-widest hover:opacity-90 transition-all"
                >
                  Go to Dashboard
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_right_alt
                  </span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-3 font-mono text-sm uppercase tracking-widest hover:opacity-90 transition-all"
                >
                  Get Started Free
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_right_alt
                  </span>
                </Link>
              )}
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 border border-white/20 px-8 py-3 font-mono text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all"
              >
                How it Works
              </a>
            </div>
          </div>
        </div>

        {/* Ambient effects */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
      </section>

      {/* How it Works */}
      <section
        id="how-it-works"
        className="px-6 md:px-20 py-20 md:py-40 bg-surface-container-lowest/50"
      >
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-16 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-white/20" /> HOW IT WORKS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {[
              {
                step: "01",
                icon: "login",
                title: "Sign in with Google",
                desc: "One-click authentication. No passwords to remember.",
              },
              {
                step: "02",
                icon: "edit_note",
                title: "Enter Your Details",
                desc: "Fill in your experience, projects, skills, and education through an intuitive dashboard.",
              },
              {
                step: "03",
                icon: "rocket_launch",
                title: "Publish & Share",
                desc: "Your portfolio goes live at your-name.domain.com. Share it as your resume.",
              },
            ].map((item) => (
              <div key={item.step} className="space-y-4">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-display text-4xl text-primary/10 font-bold">
                    {item.step}
                  </span>
                  <span
                    className="material-symbols-outlined text-primary text-[32px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-display text-xl text-primary font-semibold">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-20 py-20 md:py-40">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-16 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-white/20" /> FEATURES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: "dark_mode",
                title: "Dark Theme Design",
                desc: "A stunning minimal dark portfolio that makes your work stand out.",
              },
              {
                icon: "dns",
                title: "Custom Subdomain",
                desc: "Get your own URL like sushant.buildportfolio.com to share with recruiters.",
              },
              {
                icon: "speed",
                title: "Instant Publishing",
                desc: "Enter details and go live in minutes. Update anytime from the dashboard.",
              },
              {
                icon: "devices",
                title: "Fully Responsive",
                desc: "Looks great on desktop, tablet, and mobile. No extra work needed.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-surface-container-lowest border border-white/5 p-8 hover:border-white/20 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-primary text-[32px] mb-4"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {f.icon}
                </span>
                <h3 className="font-display text-lg text-primary font-semibold mb-2">
                  {f.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-20 py-20 md:py-32 bg-surface-container-lowest/50">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-display text-3xl md:text-5xl text-primary font-bold mb-6">
            Ready to Build Your Portfolio?
          </h2>
          <p className="text-on-surface-variant text-lg mb-10 max-w-lg mx-auto">
            Stop sending PDFs. Start sending portfolio links.
          </p>
          <Link
            href={session?.user ? "/dashboard" : "/login"}
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-10 py-4 font-mono text-sm uppercase tracking-widest hover:opacity-90 transition-all"
          >
            {session?.user ? "Go to Dashboard" : "Get Started Free"}
            <span className="material-symbols-outlined text-[18px]">
              arrow_right_alt
            </span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-20 py-8 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
            build.portfolio
          </p>
          <p className="font-mono text-[10px] text-outline uppercase tracking-widest">
            &copy; {new Date().getFullYear()} build.portfolio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
