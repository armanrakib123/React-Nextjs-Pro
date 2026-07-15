import React from 'react';

// Next.js App Router Server Component with Server-Side Rendering (SSR)
// This page is rendered ON EVERY REQUEST on the server.

export const dynamic = 'force-dynamic'; // Enforces SSR for this route

async function getLiveStockPrice() {
    // In a real app, this would be an external API or DB call
    // 'no-store' is crucial for SSR. It tells Next.js NOT to cache the result.
    const res = await fetch('https://api.example.com/stock/AAPL', {
        cache: 'no-store'
    }).catch(() => null);

    // Mock response for demonstration
    return {
        symbol: 'AAPL',
        price: (Math.random() * 50 + 150).toFixed(2),
        timestamp: new Date().toISOString()
    };
}

export default async function SSRPage() {
    console.log("This log only appears on the Server Terminal, never in the browser.");
    
    // Fetch data directly in the component body!
    const stockData = await getLiveStockPrice();

    return (
        <div className="p-8 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
            <h1 className="text-3xl font-bold text-blue-800 mb-4">Server-Side Rendered (SSR) Page</h1>
            <p className="text-gray-700 mb-6">
                This page is built on the server right when you request it. It always shows the freshest data.
            </p>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-semibold">Live Stock Price</h2>
                <div className="mt-4">
                    <p className="text-gray-500 text-sm">Symbol: <span className="font-bold text-black">{stockData.symbol}</span></p>
                    <p className="text-4xl font-black text-green-600 mt-2">${stockData.price}</p>
                    <p className="text-xs text-gray-400 mt-4">Last Updated: {stockData.timestamp}</p>
                </div>
            </div>
            
            <p className="mt-4 text-sm text-gray-500 italic">
                Refresh the page and watch the timestamp and price change immediately.
            </p>
        </div>
    );
}
