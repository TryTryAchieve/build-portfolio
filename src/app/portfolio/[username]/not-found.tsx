import Link from "next/link";

export default function PortfolioNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-on-surface px-6">
      <div className="text-center max-w-md">
        <h1 className="font-display text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-on-surface-variant mb-8">
          This portfolio doesn&apos;t exist or hasn&apos;t been published yet.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 font-mono text-xs uppercase tracking-widest hover:opacity-90 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
