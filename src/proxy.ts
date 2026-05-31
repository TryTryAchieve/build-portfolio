import { NextRequest, NextResponse } from "next/server";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "localhost:3000";

export function proxy(request: NextRequest) {
  const hostname = request.headers.get("host") ?? "";
  const pathname = request.nextUrl.pathname;

  const rootDomainWithoutPort = ROOT_DOMAIN.replace(/:\d+$/, "");
  const hostnameWithoutPort = hostname.replace(/:\d+$/, "");

  if (hostnameWithoutPort === rootDomainWithoutPort || hostnameWithoutPort === `www.${rootDomainWithoutPort}`) {
    return NextResponse.next();
  }

  const rootParts = rootDomainWithoutPort.split(".");
  const hostParts = hostnameWithoutPort.split(".");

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
