// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { verifyToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;
  const googleSession = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if ((token || googleSession) && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!token && !googleSession && pathname === "/login") {
    return NextResponse.next();
  }

  if (!token && !googleSession && pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token) {
    try {
      await verifyToken(token);
      return NextResponse.next();
    } catch (error) {
      console.error("Invalid JWT:", error);
      const res = NextResponse.redirect(new URL("/login", request.url));
      res.cookies.delete("token");
      return res;
    }
  }

  if (googleSession) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
