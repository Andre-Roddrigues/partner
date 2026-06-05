import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('auth_token')?.value;
  const { pathname, search } = req.nextUrl;

  // Rotas públicas (acessíveis com ou sem login)
  const publicRoutes = ['/', '/login', '/registro', '/afiliados', '/placas', '/organizer/eventos', '/organizer/eventos/*'];

  const isPublicRoute = publicRoutes.includes(pathname);

  // 1️⃣ Se NÃO tiver token e tentar acessar rota privada → redireciona para login
  if (!token && !isPublicRoute) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('redirect', pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  // 2️⃣ Se tiver token e acessar login/registro → redireciona para painel
  if (token && (pathname === '/login' || pathname === '/registro')) {
    const redirectUrl =
      req.nextUrl.searchParams.get('redirect') || '/formador/painel';
    return NextResponse.redirect(new URL(redirectUrl, req.url));
  }

  // 3️⃣ Se for rota pública (incluindo afiliados/placas), permitir sempre
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|favicon.ico|images|api).*)',
  ],
};
// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';

// export async function middleware(req: NextRequest) {
//   // Não bloquear nada — sempre permitir
//   return NextResponse.next();
// }

// export const config = {
//   matcher: ['/((?!_next|favicon.ico|images|api).*)'],
// };
