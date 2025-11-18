import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('authToken');

  // Paths that don't require authentication
  const publicPaths = ['/login', '/signup', '/about','/login-confirmation'];
 
  if (!token ) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if(token && publicPaths.includes(request.nextUrl.pathname)){
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}


export const config = {
  matcher: ['/dashboard/:path*'],
};
