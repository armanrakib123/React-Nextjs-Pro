import React from 'react';

export const Sidebar = () => {
    return (
        <aside className="w-64 bg-gray-50 border-r border-gray-200 h-[calc(100vh-4rem)] p-4 hidden md:block">
            <h3 className="font-bold text-gray-800 uppercase tracking-wider text-xs mb-4">Modules</h3>
            <ul className="space-y-2">
                <li><a href="#" className="block px-3 py-2 rounded bg-blue-50 text-blue-700 font-medium">App Router</a></li>
                <li><a href="#" className="block px-3 py-2 rounded hover:bg-gray-100 text-gray-600">Server Components</a></li>
                <li><a href="#" className="block px-3 py-2 rounded hover:bg-gray-100 text-gray-600">Data Fetching</a></li>
            </ul>
        </aside>
    );
};
