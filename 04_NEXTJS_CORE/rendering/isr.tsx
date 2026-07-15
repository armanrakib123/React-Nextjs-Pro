import React from 'react';

// Next.js App Router - Incremental Static Regeneration (ISR)

async function getTrendingPosts() {
    // This is the magic of ISR!
    // Next.js will cache this data. If a user requests this page after 60 seconds 
    // have passed, Next.js will serve the cached page, but IN THE BACKGROUND,
    // it will fetch fresh data and re-render the page for future visitors.
    const res = await fetch('https://api.example.com/posts/trending', {
        next: { revalidate: 60 } // Revalidate every 60 seconds
    }).catch(() => null);

    // Mock response
    return {
        posts: [
            { id: 1, title: 'How React Compiler Changes Everything' },
            { id: 2, title: 'Mastering Tailwind CSS' },
            { id: 3, title: 'TypeScript 5.0 Features' }
        ],
        generatedAt: new Date().toLocaleTimeString()
    };
}

export default async function ISRPage() {
    const data = await getTrendingPosts();

    return (
        <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-lg shadow-sm">
            <h1 className="text-3xl font-bold text-emerald-800 mb-4">Incremental Static Regeneration (ISR)</h1>
            <p className="text-gray-700 mb-6">
                This page is served from the cache (fast like SSG), but updates itself in the background every 60 seconds!
            </p>

            <div className="bg-white p-6 rounded shadow">
                <div className="flex justify-between items-center mb-4 border-b pb-2">
                    <h2 className="text-xl font-semibold">Trending Articles</h2>
                    <span className="text-xs font-mono bg-emerald-100 text-emerald-800 px-2 py-1 rounded">
                        Last Generated: {data.generatedAt}
                    </span>
                </div>
                
                <ul className="space-y-3">
                    {data.posts.map((post, i) => (
                        <li key={post.id} className="flex items-center group cursor-pointer">
                            <span className="text-2xl text-emerald-300 font-bold mr-4 w-6 text-center">
                                {i + 1}
                            </span>
                            <span className="text-lg text-gray-800 group-hover:text-emerald-600 transition-colors">
                                {post.title}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
            
            <p className="mt-4 text-sm text-gray-500 italic">
                Refresh rapidly—the timestamp won't change. Wait a minute and refresh twice, and you'll see the update!
            </p>
        </div>
    );
}
