import React from 'react';

// Next.js automatically wraps the page.tsx in a <Suspense> boundary.
// While page.tsx is resolving its async data (e.g. fetchLatestNews),
// this loading UI is instantly shown to the user.

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
            {/* Tailwind Spinner */}
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            <p className="text-gray-500 font-medium animate-pulse">
                Loading Server Data...
            </p>
        </div>
    );
}
