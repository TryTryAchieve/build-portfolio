"use client";

import Link from "next/link";
import Image from "next/image";
import { signIn, signOut } from "next-auth/react";
import type { Session } from "next-auth";
import Button from "@/components/ui/Button";

interface MainNavProps {
  session: Session | null;
}

export default function MainNav({ session }: MainNavProps) {
  return (
    <div className="flex items-center gap-4">
      {session?.user ? (
        <>
          <Link
            href="/dashboard"
            className="font-mono text-xs uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors"
          >
            Dashboard
          </Link>
          <button
            onClick={() => signOut()}
            className="font-mono text-xs uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors"
          >
            Sign Out
          </button>
          {session.user.image && (
            <Image
              src={session.user.image}
              alt=""
              width={32}
              height={32}
              className="rounded-full border border-white/20"
            />
          )}
        </>
      ) : (
        <Button onClick={() => signIn("google")} size="sm">
          Sign in with Google
        </Button>
      )}
    </div>
  );
}
