/**
 * FAANG-Level React: useRef Hook
 * 
 * useRef এর দুটি প্রধান কাজ আছে:
 * ১. DOM Element কে সরাসরি এক্সেস করা (যেমন: ফোকাস করা, স্ক্রল করা)।
 * ২. মিউটেবল (Mutable) ভ্যালু সেভ করে রাখা যা পরিবর্তন হলে কম্পোনেন্ট রি-রেন্ডার হয় না।
 */

import React, { useRef, useState, useEffect } from 'react';

export default function UseRefExample() {
    /* ==========================================================================
       1. DOM Access (ডম এলিমেন্ট কন্ট্রোল করা)
       ========================================================================== */
    // আমরা ইনপুট ফিল্ডের রেফারেন্স ধরে রাখার জন্য এটি ব্যবহার করছি।
    // ইনিশিয়াল ভ্যালু null দেওয়া বেস্ট প্র্যাকটিস।
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFocus = () => {
        // .current এর মাধ্যমে আসল DOM নোডটি পাওয়া যায়
        if (inputRef.current) {
            inputRef.current.focus();
            inputRef.current.style.border = "2px solid blue"; // ডাইরেক্ট DOM ম্যানিপুলেশন (যেটি React এ খুব কম করা হয়)
        }
    };

    /* ==========================================================================
       2. Mutable Value Storage (রি-রেন্ডার ছাড়া ডেটা ধরে রাখা)
       ========================================================================== */
    const [count, setCount] = useState(0);
    
    // useRef এর ভ্যালু চেঞ্জ হলে React স্ক্রিন রি-রেন্ডার করে না।
    // টাইমার আইডি, প্রিভিয়াস স্টেট, বা এমন কোনো ডেটা যা UI তে সরাসরি দেখানোর দরকার নেই, 
    // তার জন্য useRef পারফেক্ট।
    const renderCountRef = useRef(0);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // প্রতিবার কম্পোনেন্ট রেন্ডার হওয়ার সময় এটি ১ করে বাড়বে
    useEffect(() => {
        renderCountRef.current = renderCountRef.current + 1;
    });

    // টাইমার শুরু করা
    const startTimer = () => {
        if (timerRef.current !== null) return; // ইতিমধ্যে চললে কিছু করব না
        
        timerRef.current = setInterval(() => {
            setCount(c => c + 1);
        }, 1000);
        console.log("Timer Started. ID:", timerRef.current);
    };

    // টাইমার বন্ধ করা (timerRef.current এর কারণেই আমরা অন্য ফাংশন থেকে ID টা পাচ্ছি)
    const stopTimer = () => {
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            console.log("Timer Stopped. ID:", timerRef.current);
            timerRef.current = null;
        }
    };

    // কম্পোনেন্ট আনমাউন্ট হলে টাইমার ক্লিয়ার করা (মেমোরি লিক ঠেকানো)
    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
            <h1 className="text-2xl font-bold mb-6">useRef Mastery</h1>

            {/* DOM Example */}
            <div className="mb-8 p-4 bg-gray-50 rounded border">
                <h2 className="text-lg font-semibold mb-2">1. DOM Manipulation</h2>
                <div className="flex gap-2">
                    <input 
                        ref={inputRef} 
                        type="text" 
                        placeholder="Click the button to focus me" 
                        className="flex-1 p-2 border rounded outline-none transition-colors"
                    />
                    <button 
                        onClick={handleFocus}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Focus
                    </button>
                </div>
            </div>

            {/* Mutable Value Example */}
            <div className="p-4 bg-gray-50 rounded border">
                <h2 className="text-lg font-semibold mb-2">2. Mutable Value (Stopwatch)</h2>
                <p className="text-3xl font-bold text-center mb-4">{count}s</p>
                
                <div className="flex justify-center gap-4 mb-4">
                    <button onClick={startTimer} className="px-4 py-2 bg-green-600 text-white rounded">Start</button>
                    <button onClick={stopTimer} className="px-4 py-2 bg-red-600 text-white rounded">Stop</button>
                </div>

                <p className="text-sm text-gray-500 text-center border-t pt-4">
                    This component has rendered <span className="font-bold text-black">{renderCountRef.current}</span> times.
                </p>
            </div>
        </div>
    );
}
