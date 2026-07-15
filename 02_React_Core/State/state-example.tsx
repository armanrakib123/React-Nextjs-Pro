/**
 * FAANG-Level React: State Management (Core Principles)
 * 
 * স্টেট (State) হলো একটি কম্পোনেন্টের মেমোরি। যখন স্টেট পরিবর্তন হয়, 
 * তখন React শুধুমাত্র সেই কম্পোনেন্ট এবং তার চাইল্ডগুলোকে রি-রেন্ডার করে।
 */

import React, { useState } from 'react';

export default function StatePrinciples() {
    // ❌ State is NOT just a regular variable!
    // let score = 0; // এটি কাজ করবে না, কারণ ভ্যারিয়েবল চেঞ্জ হলে React রি-রেন্ডার করে না।

    // ✅ useState Hook
    const [count, setCount] = useState(0);
    const [user, setUser] = useState({ name: "Alex", age: 25 });
    const [items, setItems] = useState(['Apple', 'Banana']);

    /* ==========================================================================
       1. The Asynchronous Nature of State Updates (FAANG Gotcha)
       ========================================================================== */
    const handleBadIncrement = () => {
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
        // রেজাল্ট: 1 হবে (3 নয়!) 
        // কারণ React পারফরম্যান্সের জন্য স্টেট আপডেটগুলোকে 'Batch' করে একসাথে আপডেট করে।
        // এখানে প্রতিবার count এর ভ্যালু 0 হিসেবে কাউন্ট হচ্ছে।
    };

    /* ==========================================================================
       2. Functional State Updates (The Solution)
       ========================================================================== */
    const handleGoodIncrement = () => {
        // যখন নতুন স্টেট আগের স্টেটের ওপর নির্ভরশীল হয়, তখন সবসময় 
        // কলব্যাক ফাংশন (Functional Update) ব্যবহার করতে হয়।
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        // রেজাল্ট: 3 হবে! 
        // কারণ React গ্যারান্টি দেয় যে 'prevCount' সবসময় একদম লেটেস্ট ভ্যালুটি পাবে।
    };

    /* ==========================================================================
       3. Object and Array Immutability
       ========================================================================== */
    const handleUpdateUser = () => {
        // ❌ Direct Mutation (ভুল পদ্ধতি):
        // user.age = 26;
        // setUser(user); // React বুঝবেই না যে অবজেক্ট চেঞ্জ হয়েছে (কারণ রেফারেন্স একই আছে)।

        // ✅ Spread Operator (সঠিক পদ্ধতি - Immutability):
        // আগের অবজেক্টের সব ডেটা কপি করে নতুন অবজেক্ট তৈরি করে আপডেট করা।
        setUser(prevUser => ({
            ...prevUser,
            age: prevUser.age + 1
        }));
    };

    const handleAddItem = () => {
        // ❌ Array Mutation: items.push('Orange');
        
        // ✅ Array Immutability:
        setItems(prevItems => [...prevItems, 'Orange']);
    };

    return (
        <div className="p-8 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-6">
            <div>
                <h2 className="text-xl font-bold">Counter: {count}</h2>
                <div className="flex gap-2 mt-2">
                    <button onClick={handleBadIncrement} className="px-4 py-2 bg-red-500 text-white rounded">+3 (Bad)</button>
                    <button onClick={handleGoodIncrement} className="px-4 py-2 bg-green-500 text-white rounded">+3 (Good)</button>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold">User: {user.name} ({user.age})</h2>
                <button onClick={handleUpdateUser} className="mt-2 px-4 py-2 bg-blue-500 text-white rounded">
                    Age ++
                </button>
            </div>

            <div>
                <h2 className="text-xl font-bold">Items: {items.join(', ')}</h2>
                <button onClick={handleAddItem} className="mt-2 px-4 py-2 bg-purple-500 text-white rounded">
                    Add Orange
                </button>
            </div>
        </div>
    );
}
