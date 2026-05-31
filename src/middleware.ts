import { NextRequest, NextResponse } from "next/server";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "localhost:3000";

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") ?? "";
  const pathname = request.nextUrl.pathname;

  // Extract subdomain: for "sushant.buildportfolio.com" -> "sushant"
  // For localhost: "sushant.localhost:3000" -> "sushant"
  const rootParts = ROOT_DOMAIN.replace(/:\d+$/, "").split(".");
  const hostParts = hostname.replace(/:\d+$/, "").split(".");

  const isSubdomain = hostParts.length > rootParts.length;
  const subdomain = isSubdomain ? hostParts[0] : null;

  if (
    subdomain &&
    subdomain !== "www" &&
    !pathname.startsWith("/portfolio/") &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/_next/") &&
    !pathname.startsWith("/favicon")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = `/portfolio/${subdomain}${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
