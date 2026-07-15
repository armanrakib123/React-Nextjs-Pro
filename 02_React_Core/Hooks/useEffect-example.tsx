/**
 * FAANG-Level React: useEffect Hook (Side Effects & Lifecycle)
 * 
 * useEffect এর মূল কাজ হলো কম্পোনেন্টের বাইরের পৃথিবীর সাথে সিঙ্ক (Sync) করা 
 * (যেমন: API ফেচ করা, ইভেন্ট লিসেনার অ্যাড করা, টাইমার স্টার্ট করা)।
 */

import React, { useState, useEffect } from 'react';

export default function UseEffectExample() {
    const [count, setCount] = useState(0);
    const [data, setData] = useState(null);
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

    /* ==========================================================================
       1. The Dependency Array [] (কখন রান করবে?)
       ========================================================================== */

    // ❌ No Dependency Array: প্রতিটি রেন্ডারের পর রান করবে (Infinity loop হওয়ার সম্ভাবনা থাকে)
    // useEffect(() => { console.log("I run on every render!"); });

    // ✅ Empty Dependency Array []: শুধুমাত্র কম্পোনেন্ট প্রথমবার মাউন্ট (Mount) হওয়ার পর রান করবে।
    // API কল করার জন্য এটি পারফেক্ট।
    useEffect(() => {
        console.log("Component Mounted! Fetching data...");
        // ডাটা ফেচিং সিমুলেশন
        const timeout = setTimeout(() => {
            setData("FAANG Secrets Loaded");
        }, 1000);

        return () => clearTimeout(timeout); // Cleanup
    }, []);

    // ✅ State in Dependency Array [count]: শুধুমাত্র যখন count এর মান পরিবর্তন হবে, তখন রান করবে।
    useEffect(() => {
        console.log("Count changed to:", count);
        document.title = `You clicked ${count} times`;
    }, [count]);


    /* ==========================================================================
       2. Cleanup Function (মেমোরি লিক প্রতিরোধ - The FAANG Standard)
       ========================================================================== */
    // useEffect এর ভেতর থেকে যে ফাংশনটি রিটার্ন করা হয়, তাকে Cleanup Function বলে।
    // কম্পোনেন্ট আনমাউন্ট (Unmount) হওয়ার সময় বা পরবর্তী useEffect রান করার ঠিক আগে এটি এক্সিকিউট হয়।

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);

        // ইভেন্ট লিসেনার অ্যাড করা
        window.addEventListener('resize', handleResize);
        console.log("Event listener attached");

        // 🧹 Cleanup: ইভেন্ট লিসেনার রিমুভ করা (না করলে Memory Leak হবে!)
        return () => {
            window.removeEventListener('resize', handleResize);
            console.log("Event listener removed (Cleanup executed)");
        };
    }, []); // শুধু মাউন্টের সময় একবার অ্যাড হবে


    return (
        <div className="p-8 max-w-md mx-auto bg-gray-50 rounded-xl shadow border">
            <h1 className="text-2xl font-bold mb-4">useEffect Mastery</h1>
            
            <div className="mb-6 p-4 bg-white rounded shadow-sm">
                <p className="text-gray-600 mb-2">API Data Status:</p>
                <p className="font-semibold text-blue-600">{data ? data : "Loading..."}</p>
            </div>

            <div className="mb-6 p-4 bg-white rounded shadow-sm">
                <p className="text-gray-600 mb-2">Window Width (Live):</p>
                <p className="font-bold text-3xl">{windowWidth}px</p>
            </div>

            <div className="p-4 bg-white rounded shadow-sm flex items-center justify-between">
                <span className="font-medium text-gray-700">Document Title Count:</span>
                <button 
                    onClick={() => setCount(c => c + 1)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                >
                    Clicked {count} times
                </button>
            </div>
        </div>
    );
}
