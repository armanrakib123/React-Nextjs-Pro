import { NextResponse } from 'next/server';

// Handle GET request to /api/user
export async function GET(request: Request) {
    // In a real app, you would check the cookie/token here
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (id) {
        return NextResponse.json({ id, name: "Specific User", role: "Developer" });
    }

    return NextResponse.json([
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" }
    ]);
}
