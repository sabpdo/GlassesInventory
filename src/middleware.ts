import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Public routes: no session required.
const PUBLIC_PREFIXES = [
  "/login",
  "/register",
  "/p/", // phone scanner pairing page
];

const PUBLIC_EXACT = new Set([
  "/login",
  "/register",
  "/api/register",
  // Brand assets must load logged out for tab icons and link previews.
  "/favicon.svg",
  "/favicon-32.png",
  "/apple-touch-icon.png",
  "/opengraph-image",
  "/manifest.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-512.png",
]);

function isPublicPath(pathname: string): boolean {
  if (PUBLIC_EXACT.has(pathname)) return true;
  return PUBLIC_PREFIXES.some((p) => p.endsWith("/") && pathname.startsWith(p));
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Public paths other than /login never need the session token; decoding
  // it on every register/pairing/brand-asset request only adds latency.
  if (pathname !== "/login" && isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // Edge must decode the same cookie NextAuth sets in production
  // (__Secure-next-auth.session-token on HTTPS).
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });

  const signedIn = !!token?.email;

  // Already logged in — don't keep people on the login page.
  if (signedIn && pathname === "/login") {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  if (!signedIn) {
    const login = new URL("/login", req.url);
    login.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(login);
  }

  if (pathname.startsWith("/admin") && !token?.isAdmin) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/auth|api/pair|api/register|_next/static|_next/image|favicon.ico|favicon.svg|favicon-32.png|apple-touch-icon.png|opengraph-image|manifest.webmanifest|icon-192.png|icon-512.png|icon-maskable-512.png).*)"],
};
