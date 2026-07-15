/**
 * FAANG-Level JavaScript: The Event Loop & Concurrency Model
 * 
 * জাভাস্ক্রিপ্ট একটি সিঙ্গল থ্রেডেড (Single-Threaded) ল্যাঙ্গুয়েজ, অর্থাৎ এটি একই সময়ে 
 * মাত্র একটি কাজ করতে পারে। কিন্তু তারপরও এটি কীভাবে হাজার হাজার অ্যাসিনক্রোনাস কাজ 
 * (API কল, টাইমার) একসাথে হ্যান্ডেল করে? এর উত্তর হলো: "The Event Loop"।
 */

/* ==========================================================================
   1. The Call Stack (The Main Thread)
   ========================================================================== */
// কল স্ট্যাক হলো সেই জায়গা যেখানে সিঙ্ক্রোনাস কোডগুলো এক্সিকিউট হয়। এটি LIFO (Last In, First Out) 
// ডেটা স্ট্রাকচার মেনে চলে।

function firstFunc() {
    console.log("First function start");
    secondFunc(); // কল স্ট্যাকের উপরের দিকে secondFunc পুশ (Push) হবে
    console.log("First function end");
}

function secondFunc() {
    console.log("Second function running...");
    // কাজ শেষ হলে এটি কল স্ট্যাক থেকে পপ (Pop) হয়ে যাবে
}

console.log("Call Stack Example:");
firstFunc();
// আউটপুট: First function start -> Second function running -> First function end


/* ==========================================================================
   2. Web APIs (The Background Workers)
   ========================================================================== */
// setTimeout, fetch, DOM events - এগুলো জাভাস্ক্রিপ্ট ইঞ্জিনের (V8) অংশ নয়! 
// এগুলো ব্রাউজারের অংশ (Web APIs)। কল স্ট্যাক যখন এগুলোকে পায়, সে ব্রাউজারকে কাজটি দিয়ে দেয় 
// এবং নিজে অন্য কাজ করতে থাকে।

console.log("\nStart Web API Example");

// এটি কল স্ট্যাক থেকে ব্রাউজারের Web API তে চলে যাবে এবং ১ সেকেন্ড পর Callback Queue তে আসবে।
setTimeout(() => {
    console.log("This is from Web API (setTimeout)");
}, 1000);

console.log("End Web API Example");


/* ==========================================================================
   3. The Ultimate Event Loop Challenge (FAANG Interview Favorite)
   ========================================================================== */
// এই কোডটির আউটপুট সিরিয়াল কী হবে?

console.log("\n--- Event Loop Challenge ---");

// 1. Synchronous - কল স্ট্যাকে সরাসরি এক্সিকিউট হবে
console.log("A"); 

// 2. Macrotask - Web API তে যাবে, তারপর Macrotask Queue তে অপেক্ষা করবে
setTimeout(() => {
    console.log("B"); 
}, 0);

// 3. Microtask - Web API তে যাবে, তারপর Microtask Queue (VIP Line) তে অপেক্ষা করবে
Promise.resolve().then(() => {
    console.log("C"); 
});

// 4. Synchronous - কল স্ট্যাকে সরাসরি এক্সিকিউট হবে
console.log("D"); 

/* 
   Execution Flow:
   - সিঙ্ক্রোনাস কোড সবার আগে রান হবে: A, D
   - এরপর ইভেন্ট লুপ চেক করবে কল স্ট্যাক ফাঁকা কিনা। ফাঁকা থাকলে সে Microtask Queue (ভিআইপি লাইন) 
     চেক করবে। সেখানে Promise এর রেজাল্ট আছে। তাই প্রিন্ট হবে: C
   - Microtask Queue ফাঁকা হওয়ার পর, ইভেন্ট লুপ Macrotask Queue চেক করবে। সেখানে setTimeout এর 
     কলব্যাক আছে। সবশেষে প্রিন্ট হবে: B

   Final Output: A -> D -> C -> B
*/
