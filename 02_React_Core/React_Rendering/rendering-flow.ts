/**
 * FAANG-Level React: The Rendering Flow
 * 
 * এই কোডটিতে আমরা দেখব একটি স্টেট চেঞ্জ হলে React কীভাবে তার রেন্ডারিং ফ্লো 
 * (Render -> Reconciliation -> Commit) এক্সিকিউট করে।
 */

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';

export default function RenderingFlow() {
    const [count, setCount] = useState(0);
    const renderCount = useRef(0);

    // ১. Trigger Phase (স্টেট চেঞ্জ ট্রিগার হওয়া)
    const handleIncrement = () => {
        console.log("\n--- 1. Trigger Phase ---");
        console.log("State update queued: count ->", count + 1);
        setCount(count + 1);
    };

    // ২. Render Phase (কম্পোনেন্ট ফাংশনটি রান হওয়া)
    // এই ফেজে React শুধু ক্যালকুলেট করে (কোনো DOM চেঞ্জ করে না)।
    // এটি Pure হওয়া উচিত, এখানে কোনো Side Effects রাখা যাবে না।
    renderCount.current += 1;
    console.log(`--- 2. Render Phase (Render #${renderCount.current}) ---`);
    console.log("React is building the new Virtual DOM...");

    // ৩. Pre-Commit Phase (useLayoutEffect)
    // DOM আপডেট হয়েছে, কিন্তু ব্রাউজার এখনো পেইন্ট (Paint) করেনি।
    // DOM এর সাইজ মাপা বা ফ্লিকারিং (Flickering) ঠেকানোর জন্য এটি ব্যবহৃত হয়।
    useLayoutEffect(() => {
        console.log("--- 3. Pre-Commit Phase (useLayoutEffect) ---");
        console.log("DOM updated in memory. Browser hasn't painted it yet.");
    }, [count]);

    // ৪. Commit Phase (useEffect)
    // ব্রাউজার পেইন্ট (Paint) করার পর এটি অ্যাসিনক্রোনাসভাবে রান করে।
    // API কল, অ্যানালিটিক্স, বা নেটওয়ার্ক রিকোয়েস্টের জন্য এটি বেস্ট।
    useEffect(() => {
        console.log("--- 4. Commit Phase (useEffect) ---");
        console.log("Browser has painted the UI. Effects are running.");
        
        return () => {
            console.log("🧹 Cleanup before next effect runs");
        };
    }, [count]);

    return (
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg mt-10 rounded-lg">
            <h1 className="text-2xl font-bold mb-4">React Rendering Flow</h1>
            <p className="text-gray-600 mb-4">Check your console to see the exact execution order!</p>
            
            <div className="flex flex-col items-center p-6 bg-gray-50 border rounded-xl">
                <span className="text-5xl font-black text-blue-600 mb-6">{count}</span>
                <button 
                    onClick={handleIncrement}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-semibold"
                >
                    Trigger Render
                </button>
            </div>
            
            <p className="mt-4 text-sm text-gray-500 text-center">
                Total Renders: {renderCount.current}
            </p>
        </div>
    );
}

/*
  Console Output upon clicking the button:
  
  --- 1. Trigger Phase ---
  State update queued: count -> 1
  
  --- 2. Render Phase (Render #2) ---
  React is building the new Virtual DOM...
  
  🧹 Cleanup before next effect runs (From previous render)
  
  --- 3. Pre-Commit Phase (useLayoutEffect) ---
  DOM updated in memory. Browser hasn't painted it yet.
  
  --- 4. Commit Phase (useEffect) ---
  Browser has painted the UI. Effects are running.
*/
