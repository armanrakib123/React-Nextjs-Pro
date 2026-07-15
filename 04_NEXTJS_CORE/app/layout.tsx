import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

// FAANG Level - Root Layout (Server Component by default)
// Every Next.js App Router MUST have a Root Layout that defines <html> and <body>.

export const metadata = {
    title: 'FAANG Next.js Mastery',
    description: 'Advanced frontend architecture using Next.js App Router',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="bg-gray-50 text-gray-900 antialiased min-h-screen flex flex-col">
                {/* Navbar will persist across all page navigations. It does NOT re-render! */}
                <Navbar />
                
                {/* Main content area where child pages will be injected */}
                <main className="flex-grow container mx-auto px-4 py-8">
                    {children}
                </main>
                
                <Footer />
            </body>
        </html>
    );
}
