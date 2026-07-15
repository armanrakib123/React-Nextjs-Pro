/**
 * FAANG-Level JavaScript: Async/Await (ES8)
 * 
 * Async/Await হলো প্রমিজের উপর তৈরি করা একটি Syntactic Sugar।
 * এটি অ্যাসিনক্রোনাস কোডকে দেখতে সিঙ্ক্রোনাস কোডের মতো করে তোলে, 
 * যা কোড পড়া এবং মেইনটেইন করা অত্যন্ত সহজ করে দেয়।
 */

/* ==========================================================================
   1. The 'async' Keyword
   ========================================================================== */
// কোনো ফাংশনের আগে 'async' বসিয়ে দিলে সেই ফাংশনটি সর্বদা একটি Promise রিটার্ন করবে।
// আপনি যদি সাধারণ ডেটা (যেমন স্ট্রিং বা নাম্বার) রিটার্ন করেন, তবে তা স্বয়ংক্রিয়ভাবে Promise.resolve() এ মুড়ে যাবে।

async function greet() {
    return "Hello FAANG!"; 
    // এটি মূলত এর সমতুল্য: return Promise.resolve("Hello FAANG!");
}

greet().then(message => console.log(message));


/* ==========================================================================
   2. The 'await' Keyword
   ========================================================================== */
// 'await' শুধুমাত্র একটি 'async' ফাংশনের ভেতরেই কাজ করে (Top-level await বাদে)।
// এটি কোনো প্রমিজ resolve বা reject হওয়া পর্যন্ত এক্সিকিউশনকে থামিয়ে (Pause) রাখে।

// একটি ডামি API ফাংশন
const fetchUserData = (id) => {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id, name: "John Doe" }), 1000);
    });
};

async function getUser() {
    console.log("Fetching user...");
    
    // await এর কারণে জাভাস্ক্রিপ্ট এখানে অপেক্ষা করবে, কিন্তু মেইন থ্রেড ব্লক হবে না!
    const user = await fetchUserData(101); 
    
    // উপরের লাইনটি শেষ হওয়ার পরেই এই লাইনটি এক্সিকিউট হবে
    console.log("User Data:", user); 
}
getUser();


/* ==========================================================================
   3. Error Handling (try...catch)
   ========================================================================== */
// প্রমিজে আমরা .catch() ব্যবহার করতাম। Async/Await এ আমরা ট্র্যাডিশনাল try...catch ব্যবহার করি।

const fetchErrorData = () => {
    return new Promise((_, reject) => {
        setTimeout(() => reject(new Error("Database connection failed!")), 1000);
    });
};

async function getSafeData() {
    try {
        const data = await fetchErrorData();
        console.log(data);
    } catch (error) {
        // API ફেইল করলে কোড এখানে চলে আসবে
        console.error("Caught an error:", error.message);
    } finally {
        console.log("Cleanup: Removing loading state...");
    }
}
getSafeData();


/* ==========================================================================
   4. FAANG Pro-Tip: Avoid the "Sequential Await Trap"
   ========================================================================== */
// অনেক সময় ডেভেলপাররা একাধিক await পর পর লিখে কোড স্লো করে ফেলে।

const api1 = () => new Promise(res => setTimeout(() => res("API 1 Data"), 1000));
const api2 = () => new Promise(res => setTimeout(() => res("API 2 Data"), 1000));

async function badPractice() {
    // ❌ এটি ২ সেকেন্ড সময় নেবে, কারণ api1 শেষ হওয়ার পর api2 শুরু হবে।
    const res1 = await api1();
    const res2 = await api2();
    console.log("Bad:", res1, res2);
}

async function goodPractice() {
    // ✅ এটি ১ সেকেন্ড সময় নেবে, কারণ Promise.all দিয়ে প্যারালালি কাজ করা হয়েছে।
    // কাজগুলোর মধ্যে যদি কোনো নির্ভরশীলতা (dependency) না থাকে, তবে এভাবেই করা উচিত।
    const [res1, res2] = await Promise.all([api1(), api2()]);
    console.log("Good:", res1, res2);
}

badPractice();
goodPractice();
