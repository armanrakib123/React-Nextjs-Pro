/**
 * FAANG-Level JavaScript: Fetch API & Advanced API Calls
 * 
 * Fetch API হলো ব্রাউজারের নেটিভ মেথড (Native Method) যা নেটওয়ার্ক রিকোয়েস্ট 
 * করার জন্য ব্যবহৃত হয়। এটি Promise রিটার্ন করে।
 */

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

/* ==========================================================================
   1. Basic GET Request (ডেটা আনা)
   ========================================================================== */

async function fetchPosts() {
    try {
        console.log("Fetching posts...");
        // ডিফল্টভাবে fetch একটি GET রিকোয়েস্ট করে
        const response = await fetch(`${API_URL}/posts?_limit=3`);

        // HTTP Status Code চেক করা (FAANG Standard)
        // fetch নিজে থেকে 404 বা 500 এররের জন্য reject হয় না, শুধু নেটওয়ার্ক ফেইল করলে reject হয়।
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        // রেসপন্স বডিকে JSON এ কনভার্ট করা (এটিও একটি Promise রিটার্ন করে)
        const posts = await response.json();
        console.log("Posts retrieved:", posts);

    } catch (error) {
        console.error("Failed to fetch posts:", error.message);
    }
}


/* ==========================================================================
   2. POST Request (সার্ভারে ডেটা পাঠানো)
   ========================================================================== */

async function createPost(newPostData) {
    try {
        const response = await fetch(`${API_URL}/posts`, {
            method: "POST",
            // সার্ভারকে বলে দেওয়া যে আমরা JSON ডেটা পাঠাচ্ছি
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer YOUR_TOKEN_HERE" // অথেন্টিকেশনের জন্য
            },
            // জাভাস্ক্রিপ্ট অবজেক্টকে JSON স্ট্রিং এ কনভার্ট করা
            body: JSON.stringify(newPostData) 
        });

        if (!response.ok) throw new Error("Failed to create post");

        const result = await response.json();
        console.log("Post created successfully:", result);

    } catch (error) {
        console.error("Error creating post:", error);
    }
}

// ব্যবহার:
// createPost({ title: "FAANG Guide", body: "Mastering APIs", userId: 1 });


/* ==========================================================================
   3. AbortController (Request Cancel করা)
   ========================================================================== */
// ইন্টারভিউ প্রশ্ন: "একটি চলমান API রিকোয়েস্ট কীভাবে ক্যানসেল করবেন?"
// উত্তর: AbortController ব্যবহার করে। এটি React এর useEffect cleanup এ মেমোরি লিক ঠেকাতে ব্যবহৃত হয়।

async function fetchWithTimeout(url, timeLimit = 5000) {
    const controller = new AbortController();
    const { signal } = controller; // সিগন্যাল অবজেক্টটি fetch কে দিতে হবে

    // একটি টাইমার সেট করা, যা নির্দিষ্ট সময় পর controller.abort() কল করবে
    const timeoutId = setTimeout(() => controller.abort(), timeLimit);

    try {
        console.log(`Fetching with ${timeLimit}ms timeout...`);
        
        const response = await fetch(url, { signal });
        
        // রিকোয়েস্ট সফল হলে টাইমারটি ক্লিয়ার করে দেওয়া
        clearTimeout(timeoutId); 
        
        if (!response.ok) throw new Error("HTTP Error");
        return await response.json();

    } catch (error) {
        if (error.name === "AbortError") {
            console.error("Fetch aborted due to timeout!");
        } else {
            console.error("Fetch failed:", error.message);
        }
    }
}

// এটি 10 মিলি-সেকেন্ডের মধ্যে ফেইল করবে কারণ ডেটা আসতে বেশি সময় লাগবে
// fetchWithTimeout(`${API_URL}/photos`, 10);
