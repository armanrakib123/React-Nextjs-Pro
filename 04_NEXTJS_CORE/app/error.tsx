'use client'; // Error boundaries MUST be Client Components in Next.js

import React, { useEffect } from 'react';

// Next.js passes the error object and a reset function
export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service like Sentry or Datadog
        console.error("Critical Error Caught by Boundary:", error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-red-700 mb-4">Something went wrong!</h2>
            <p className="text-red-500 mb-6 font-mono text-sm bg-red-100 p-2 rounded">
                {error.message || "Unknown Application Error"}
            </p>
            <button
                className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                // Attempt to recover by trying to re-render the segment
                onClick={() => reset()}
            >
                Try again
            </button>
        </div>
    );
}
