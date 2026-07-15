import React from 'react';

// This is a Server Component. It runs on the Node.js server.
// Console logs here will appear in your terminal, NOT the browser console.

// Simulating an API call
const fetchLatestNews = async () => {
    // Adding a delay to demonstrate loading.tsx
    await new Promise(resolve => setTimeout(resolve, 2000));
    return [
        { id: 1, title: 'Next.js 14 Released' },
        { id: 2, title: 'React Compiler is the Future' }
    ];
};

export default async function HomePage() {
    // Data fetching directly inside the component! No useEffect or useState needed.
    const news = await fetchLatestNews();

    return (
        <div className="space-y-6">
            <h1 className="text-4xl font-bold">Welcome to FAANG Mastery</h1>
            <p className="text-lg text-gray-600">
                This page is rendered entirely on the server. Zero JavaScript shipped to the client for this UI.
            </p>
            
            <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-2xl font-semibold mb-4">Latest News</h2>
                <ul className="list-disc pl-5 space-y-2">
                    {news.map(item => (
                        <li key={item.id} className="text-blue-600">{item.title}</li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
