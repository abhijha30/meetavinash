import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname === '/cockpit' ||
    pathname === '/en/cockpit' ||
    pathname === '/it/cockpit'
  ) {
    return NextResponse.redirect(new URL('/en#play', request.url), 308)
  }

  if (pathname === '/it' || pathname.startsWith('/it/')) {
    const rest = pathname.slice(3)
    request.nextUrl.pathname = `/en${rest}`
    return NextResponse.redirect(request.nextUrl, 308)
  }

  if (pathname === '/en' || pathname.startsWith('/en/')) return

  request.nextUrl.pathname = `/en${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    '/((?!_next|api|ingest|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|opengraph-image|twitter-image|icon|apple-icon|favicon\\.ico|\\.well-known|.*\\..*).*)',
  ],
}
