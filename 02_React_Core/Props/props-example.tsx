/**
 * FAANG-Level React: Props & Prop Drilling
 * 
 * Props (Properties) হলো React কম্পোনেন্টগুলোর মধ্যে ডেটা আদান-প্রদান করার মাধ্যম। 
 * এটি সবসময় প্যারেন্ট (Parent) থেকে চাইল্ডের (Child) দিকে যায় (One-way data flow)।
 */

import React from 'react';

/* ==========================================================================
   1. Basic Props Passing
   ========================================================================== */

// চাইল্ড কম্পোনেন্ট: এটি প্যারেন্ট থেকে প্রপস রিসিভ করবে
// আমরা ES6 এর Object Destructuring ব্যবহার করে সরাসরি প্রপস বের করে নিচ্ছি
const UserGreeting = ({ name, role, isVerified = false }) => {
    return (
        <div className="p-4 bg-gray-50 rounded-lg">
            <h2>Hello, {name}!</h2>
            <p className="text-gray-600">Role: {role}</p>
            {isVerified && <span className="text-green-500 text-sm">✓ Verified User</span>}
        </div>
    );
};

/* ==========================================================================
   2. Passing Functions as Props (Callback Props)
   ========================================================================== */
// প্যারেন্ট থেকে ফাংশন পাস করে আমরা চাইল্ড থেকে প্যারেন্টে ডেটা পাঠাতে পারি (Lifting State Up)।

const ActionButton = ({ onClickHandler, label }) => {
    return (
        <button 
            className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
            onClick={() => onClickHandler(label)} // বাটন ক্লিক হলে প্যারেন্টের ফাংশন কল হবে
        >
            {label}
        </button>
    );
};

/* ==========================================================================
   3. The "children" Prop (Composition)
   ========================================================================== */
// React এর সবচেয়ে পাওয়ারফুল প্রপ হলো 'children'। 
// একটি কম্পোনেন্টের ওপেনিং এবং ক্লোজিং ট্যাগের মাঝখানে যা কিছু লেখা হয়, তা 'children' হিসেবে রিসিভ হয়।

const AlertBox = ({ type, children }) => {
    const bgColors = {
        warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
        error: 'bg-red-100 border-red-400 text-red-700',
        success: 'bg-green-100 border-green-400 text-green-700'
    };

    return (
        <div className={`border-l-4 p-4 mt-4 ${bgColors[type]}`}>
            {children} {/* মাঝখানের কন্টেন্ট এখানে বসবে */}
        </div>
    );
};

/* ==========================================================================
   Main Parent Component
   ========================================================================== */

export default function PropsExample() {
    
    // ফাংশন যা চাইল্ডকে দেওয়া হবে
    const handleAction = (btnName: string) => {
        alert(`You clicked the ${btnName} button!`);
    };

    const userData = {
        name: "Sarah Connor",
        role: "System Administrator",
        isVerified: true
    };

    return (
        <div className="max-w-xl mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-6">Props Example</h1>

            {/* ১. স্প্রেড অপারেটর (...) দিয়ে পুরো অবজেক্ট প্রপস হিসেবে পাঠানো (Spread Attributes) */}
            <UserGreeting {...userData} />

            {/* ২. ফাংশন পাস করা */}
            <div className="flex gap-2 mt-4">
                <ActionButton label="Save" onClickHandler={handleAction} />
                <ActionButton label="Delete" onClickHandler={handleAction} />
            </div>

            {/* ৩. চিলড্রেন প্রপস (Composition) */}
            <AlertBox type="warning">
                <strong>Attention!</strong> Your subscription is ending soon.
            </AlertBox>
            
            <AlertBox type="success">
                Data saved successfully to the server.
            </AlertBox>
        </div>
    );
}
