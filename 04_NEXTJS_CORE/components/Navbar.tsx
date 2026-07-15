import React from 'react';
// import Link from 'next/link';

export const Navbar = () => {
    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                            FAANG.dev
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        {/* 
                          Using Next.js <Link> instead of <a> tag.
                          Why? It prevents full page reloads, pre-fetches the route in the background, 
                          and provides an instant SPA-like transition.
                        */}
                        <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</a>
                        <a href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">Dashboard</a>
                    </div>
                </div>
            </div>
        </nav>
    );
};
