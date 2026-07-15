'use client'; // This directive marks the file as a Client Component

// FAANG Level - Client-Side Rendering (CSR) Pattern in Next.js App Router

import React, { useState, useEffect } from 'react';
// In a real app, you would use SWR or React Query instead of raw useEffect for CSR
// import useSWR from 'swr';

export default function CSRPage() {
    const [data, setData] = useState<{ quote: string; author: string } | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // 1. Fetching data on the client (Browser)
    useEffect(() => {
        const fetchRandomQuote = async () => {
            setIsLoading(true);
            try {
                // Simulating network request
                await new Promise(resolve => setTimeout(resolve, 1000));
                setData({
                    quote: "The best way to predict the future is to invent it.",
                    author: "Alan Kay"
                });
            } catch (error) {
                console.error("Failed to fetch", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRandomQuote();
    }, []);

    // 2. Interactive Client State
    const [likes, setLikes] = useState(0);

    return (
        <div className="p-8 bg-purple-50 border border-purple-200 rounded-lg shadow-sm">
            <h1 className="text-3xl font-bold text-purple-800 mb-4">Client-Side Rendered (CSR) Page</h1>
            <p className="text-gray-700 mb-6">
                This component runs in the browser. It's interactive and fetches data after the initial HTML loads.
            </p>

            <div className="bg-white p-6 rounded shadow min-h-[150px]">
                {isLoading ? (
                    <div className="flex justify-center items-center h-full">
                        <span className="text-gray-500 animate-pulse">Loading quote via JavaScript...</span>
                    </div>
                ) : (
                    <div>
                        <blockquote className="text-xl italic text-gray-800 border-l-4 border-purple-500 pl-4 py-2">
                            "{data?.quote}"
                        </blockquote>
                        <p className="text-right text-gray-600 mt-2">— {data?.author}</p>
                        
                        {/* Interactive UI requiring 'use client' */}
                        <div className="mt-8 border-t pt-4">
                            <button 
                                onClick={() => setLikes(l => l + 1)}
                                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
                            >
                                Like ({likes})
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
