import { NextResponse, type NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { createServerClient } from '@supabase/ssr';
import { routing } from './i18n/routing';
import { isKnownPath, splitLocale } from './lib/known-routes';

const intlMiddleware = createIntlMiddleware(routing);

async function adminProxy(request: NextRequest) {
  const response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(list) {
          for (const { name, value, options } of list) {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          }
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === '/admin/login';

  if (!user && !isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }

  if (user && isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = '/admin';
    url.search = '';
    return NextResponse.redirect(url);
  }

  return response;
}

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin')) {
    return adminProxy(request);
  }

  // Old pages from the previous site (still listed in search results) and
  // any other unknown URL: send visitors to the home page permanently, so
  // search engines replace the stale listing instead of showing a 404.
  const { locale, segments } = splitLocale(pathname);
  if (!isKnownPath(segments)) {
    const url = request.nextUrl.clone();
    url.pathname = locale && locale !== routing.defaultLocale ? `/${locale}` : '/';
    url.search = '';
    return NextResponse.redirect(url, 301);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/((?!api|_next|_vercel|.*\\..*).*)',
    // Old-site page URLs such as /index.html, /room.php
    '/(.*\\.(?:html?|php|asp|aspx|jsp))',
  ],
};
