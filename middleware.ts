import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

function secret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET ?? "");
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("tourstack_session")?.value;
  const path = request.nextUrl.pathname;

  const needsAuth = path.startsWith("/platform") || path.startsWith("/billing") || /\/a\/[^/]+\/admin/.test(path);
  if (!needsAuth) return NextResponse.next();

  if (!token) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", path);
    return NextResponse.redirect(login);
  }

  try {
    const { payload } = await jwtVerify(token, secret());
    const role = String(payload.role);
    const agencySlug = payload.agencySlug ? String(payload.agencySlug) : null;

    if (path.startsWith("/platform") && role !== "PLATFORM_ADMIN") {
      return NextResponse.redirect(new URL("/", request.url));
    }

    const adminMatch = path.match(/^\/a\/([^/]+)\/admin/);
    if (adminMatch && role !== "PLATFORM_ADMIN" && agencySlug !== adminMatch[1]) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  } catch {
    const login = new URL("/login", request.url);
    return NextResponse.redirect(login);
  }
}

export const config = {
  matcher: ["/platform/:path*", "/billing", "/billing/:path*", "/a/:slug/admin", "/a/:slug/admin/:path*"],
};
