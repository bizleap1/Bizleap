import { NextResponse } from "next/server";

/**
 * Collapses duplicate slashes in incoming request paths (e.g. //services or /blogs//post)
 * with a permanent 301 redirect so crawlers see a single canonical URL structure.
 */
export function proxy(request) {
  const reqUrl = new URL(request.url);
  if (!reqUrl.pathname.startsWith("/_next") && reqUrl.pathname.includes("//")) {
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = reqUrl.pathname.replace(/\/{2,}/g, "/");
    return NextResponse.redirect(targetUrl, 301);
  }
  return NextResponse.next();
}
