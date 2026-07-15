import React from 'react';

// Next.js App Router - Static Site Generation (SSG)
// This page is rendered ONCE at build time (npm run build).

async function getMarketingData() {
    // 'force-cache' is the default behavior in Next.js 13+ App Router.
    // It tells Next.js to fetch this data at build time and cache it permanently.
    const res = await fetch('https://api.example.com/marketing/hero', {
        cache: 'force-cache'
    }).catch(() => null);

    // Mock response
    return {
        heading: 'Deploy to the Edge in Seconds',
        subheading: 'Vercel is the optimal workflow for frontend teams. All-in-one: Static and Serverless deployment.',
        buildTimestamp: new Date().toISOString()
    };
}

export default async function SSGPage() {
    const data = await getMarketingData();

    return (
        <div className="p-8 bg-gray-50 border border-gray-200 rounded-lg shadow-sm">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Static Site Generation (SSG)</h1>
            <p className="text-gray-700 mb-6">
                This page is lightning fast! It was built when the app was deployed and is served directly from a CDN.
            </p>

            <div className="bg-white p-8 rounded shadow text-center border-t-4 border-black">
                <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">
                    {data.heading}
                </h2>
                <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
                    {data.subheading}
                </p>
                <div className="mt-8">
                    <button className="bg-black text-white px-8 py-3 rounded-md font-medium text-lg hover:bg-gray-800">
                        Start Deploying
                    </button>
                </div>
            </div>
            
            <p className="mt-6 text-sm text-gray-500 italic text-center">
                This page was built on: <span className="font-mono bg-gray-100 p-1 rounded">{data.buildTimestamp}</span>
                <br />
                Notice that refreshing the page does NOT change this timestamp!
            </p>
        </div>
    );
}
