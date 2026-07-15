/**
 * FAANG-Level React: JSX Deep Dive
 * 
 * JSX (JavaScript XML) হলো React এর জন্য লেখা একটি সিনট্যাক্স এক্সটেনশন।
 * এটি দেখতে HTML এর মতো হলেও, ব্রাউজার এটি সরাসরি বোঝে না। 
 * Babel বা SWC এটিকে `React.createElement()` এ রূপান্তর করে।
 */

import React from 'react';

export default function JsxExample() {
    // ১. Embedding Expressions (জাভাস্ক্রিপ্ট কোড ঢোকানো)
    // {} এর ভেতরে আপনি যেকোনো ভ্যালিড জাভাস্ক্রিপ্ট এক্সপ্রেশন লিখতে পারেন।
    const user = { firstName: "Alan", lastName: "Turing" };
    const formatName = (user) => `${user.firstName} ${user.lastName}`;

    // ২. Conditional Rendering (শর্তসাপেক্ষে রেন্ডারিং)
    const isLoggedIn = true;
    const hasUnreadMessages = false;

    // ৩. Attributes in JSX (ক্যামেলকেস রুল)
    // HTML এর `class` হয়ে যায় `className`, `onclick` হয়ে যায় `onClick`
    const avatarUrl = "https://via.placeholder.com/150";

    return (
        // ❌ একাধিক রুট এলিমেন্ট রিটার্ন করা যায় না।
        // ✅ <React.Fragment> বা শর্টকাট <></> ব্যবহার করতে হয় (যা DOM এ কোনো এক্সট্রা নোড তৈরি করে না)।
        <>
            <div className="profile-card" tabIndex="0">
                {/* Variable/Expression Binding */}
                <h1>Welcome, {formatName(user)}!</h1>

                {/* Attribute Binding */}
                <img src={avatarUrl} alt={`${user.firstName}'s avatar`} className="avatar" />

                {/* 
                  FAANG Pro-Tip: Conditional Rendering 
                  'if' স্টেটমেন্ট সরাসরি JSX এর ভেতরে লেখা যায় না, তাই 
                  Ternary Operator (? :) অথবা Logical AND (&&) ব্যবহার করতে হয়।
                */}
                
                {/* Ternary Operator (দুটি অপশন থাকলে) */}
                {isLoggedIn ? (
                    <button className="btn-primary">Logout</button>
                ) : (
                    <button className="btn-secondary">Login</button>
                )}

                {/* 
                  Logical AND (&&) (শুধুমাত্র একটি অপশন থাকলে)
                  সতর্কতা: 0 && <Component/> লিখলে স্ক্রিনে '0' রেন্ডার হবে! 
                  তাই সবসময় boolean (যেমন hasUnreadMessages) ব্যবহার করবেন, length চেক করার সময় !!array.length দেবেন।
                */}
                {hasUnreadMessages && (
                    <span className="badge">You have new messages</span>
                )}
            </div>

            {/* ৪. Rendering Lists */}
            {/* 
                অ্যারে রেন্ডার করার সময় অবশ্যই একটি ইউনিক 'key' প্রপস দিতে হবে। 
                এটি React এর Reconciliation (Diffing algorithm) কে সাহায্য করে। 
                কখনোই array index কে 'key' হিসেবে ব্যবহার করবেন না (যদি লিস্টের অর্ডার চেঞ্জ হতে পারে)।
            */}
            <ul className="skills-list">
                {['React', 'Next.js', 'TypeScript'].map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </>
    );
}

/* 
  Behind the Scenes:
  উপরে আমরা যে <h1>Welcome...</h1> লিখলাম, Babel এটিকে নিচের মতো রূপান্তর করে দেয়:
  
  React.createElement(
      'h1',
      null,
      'Welcome, ',
      formatName(user),
      '!'
  );
*/
