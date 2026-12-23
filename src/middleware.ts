import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    if (host.startsWith("sales.")) {
      const url = request.nextUrl.clone();
      url.pathname = "/sales";
      return NextResponse.rewrite(url);
    }

    if (host.startsWith("ai.")) {
      const url = request.nextUrl.clone();
      url.pathname = "/ai";
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
