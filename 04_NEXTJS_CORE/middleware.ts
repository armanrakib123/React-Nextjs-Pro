// FAANG Level - Next.js Middleware
// Middleware runs BEFORE a request is completed. It's executed on the Edge runtime (Cloudflare/Vercel Edge).
// Perfect for: Authentication checks, Redirects, A/B Testing, and Rate Limiting.

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
    
    // 1. Get the pathname of the request
    const path = request.nextUrl.pathname;

    // 2. Define protected routes
    const isProtectedRoute = path.startsWith('/dashboard') || path.startsWith('/admin');

    // 3. Read the auth token from HttpOnly cookies
    const token = request.cookies.get('auth_token')?.value;

    // 4. Protection Logic
    if (isProtectedRoute && !token) {
        console.log(`Blocked unauthorized access to ${path}. Redirecting to login.`);
        // Redirect to login page, appending the original URL as a callback
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('callbackUrl', path);
        return NextResponse.redirect(loginUrl);
    }

    // 5. If logged in and trying to access login page, redirect to dashboard
    if (path === '/login' && token) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // 6. Append custom headers (e.g., Security Headers)
    const response = NextResponse.next();
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-Content-Type-Options', 'nosniff');

    return response;
}

// See "Matching Paths" below to learn more
export const config = {
    // Matcher allows you to filter Middleware to run on specific paths.
    // Here we exclude static files, images, and the api routes themselves.
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
