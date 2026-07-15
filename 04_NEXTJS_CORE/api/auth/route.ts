// FAANG Level - Next.js Route Handler (API Endpoint)
import { NextResponse } from 'next/server';

// This handles the POST request to /api/auth
export async function POST(request: Request) {
    try {
        // Read the JSON body from the request
        const body = await request.json();
        const { email, password } = body;

        // Validation
        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email and password are required' },
                { status: 400 }
            );
        }

        // Mock Authentication Logic
        if (email === 'admin@faang.com' && password === 'secret') {
            
            // In a real app, generate a JWT token here
            const token = "mock_jwt_token_12345";

            // Return success response with HttpOnly cookie setting (Secure Auth Pattern)
            const response = NextResponse.json(
                { success: true, user: { name: 'Admin', email } },
                { status: 200 }
            );
            
            // Set HttpOnly cookie for security (prevent XSS)
            response.cookies.set({
                name: 'auth_token',
                value: token,
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/',
                maxAge: 60 * 60 * 24 // 1 day
            });

            return response;
        }

        return NextResponse.json(
            { error: 'Invalid credentials' },
            { status: 401 }
        );

    } catch (error) {
        console.error("Auth API Error:", error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
