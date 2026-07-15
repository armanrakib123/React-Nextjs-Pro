/**
 * FAANG-Level JavaScript: Callbacks & Callback Hell
 * 
 * জাভাস্ক্রিপ্ট সিঙ্গল থ্রেডেড, তাই অ্যাসিনক্রোনাস কাজ (যেমন API কল, ফাইল রিড) 
 * হ্যান্ডেল করার জন্য আদিম পদ্ধতি ছিল Callback Function।
 */

/* ==========================================================================
   1. What is a Callback? (কলব্যাক কী?)
   ========================================================================== */
// যখন একটি ফাংশনকে অন্য একটি ফাংশনের আর্গুমেন্ট (প্যারামিটার) হিসেবে পাস করা হয়, 
// তখন তাকে কলব্যাক ফাংশন বলে।

function fetchData(callback) {
    console.log("Fetching data from server...");
    
    // setTimeout একটি বিল্ট-ইন অ্যাসিনক্রোনাস ফাংশন যা কলব্যাক গ্রহণ করে
    setTimeout(() => {
        const data = { id: 1, name: "FAANG Engineer" };
        // কাজ শেষ হওয়ার পর আমরা কলব্যাকটি এক্সিকিউট করছি
        callback(data);
    }, 1000);
}

function displayData(user) {
    console.log("Data successfully loaded:", user.name);
}

// fetchData কে কল করার সময় displayData কে কলব্যাক হিসেবে পাস করা হলো (ব্র্যাকেট ছাড়া)
fetchData(displayData);


/* ==========================================================================
   2. Synchronous vs Asynchronous Callbacks
   ========================================================================== */

// Synchronous Callback (সাথে সাথে এক্সিকিউট হয়, কোনো অপেক্ষা নেই)
const numbers = [1, 2, 3];
numbers.forEach((num) => {
    console.log("Sync callback:", num); // এটি আগে প্রিন্ট হবে
});

// Asynchronous Callback (Web API তে যায়, পরে এক্সিকিউট হয়)
setTimeout(() => {
    console.log("Async callback executed"); // এটি পরে প্রিন্ট হবে
}, 0); 
console.log("End of script"); // এটি setTimeout এর আগে প্রিন্ট হবে!


/* ==========================================================================
   3. The Problem: Callback Hell (Pyramid of Doom)
   ========================================================================== */
// যখন একটি অ্যাসিনক্রোনাস কাজের ফলাফলের উপর ভিত্তি করে আরেকটি কাজ করতে হয়, 
// তখন কলব্যাকের ভেতর কলব্যাক লিখতে হয়। কোড ডান দিকে সরতে থাকে।

function getUser(id, callback) {
    setTimeout(() => {
        console.log("1. Got User");
        callback({ userId: id, username: "John" });
    }, 1000);
}

function getPosts(username, callback) {
    setTimeout(() => {
        console.log("2. Got Posts for", username);
        callback(["Post 1", "Post 2"]);
    }, 1000);
}

function getComments(post, callback) {
    setTimeout(() => {
        console.log("3. Got Comments for", post);
        callback(["Great post!", "Nice!"]);
    }, 1000);
}

// Callback Hell Example:
getUser(101, (user) => {
    getPosts(user.username, (posts) => {
        getComments(posts[0], (comments) => {
            console.log("Finally got the comments:", comments);
            // কোড দেখতে > (পিরামিড) এর মত হয়ে গেছে। এটি মেইনটেইন করা অসম্ভব।
        });
    });
});

// FAANG Note: 
// মডার্ন জাভাস্ক্রিপ্টে এই Callback Hell এড়ানোর জন্যই Promise এবং Async/Await তৈরি করা হয়েছে।
