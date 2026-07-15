/**
 * FAANG-Level JavaScript: Web Storage Strategy
 * 
 * ব্রাউজারে ক্লায়েন্ট-সাইড ডেটা সেভ করার জন্য Web Storage API (localStorage এবং sessionStorage) 
 * ব্যবহার করা হয়। এটি কুকিজ (Cookies) এর চেয়ে অনেক ফাস্ট এবং নিরাপদ।
 */

/* ==========================================================================
   1. The Web Storage API (বেসিক অপারেশন)
   ========================================================================== */
// Web Storage এ ডেটা সবসময় String (টেক্সট) হিসেবে সেভ হয়। 
// অবজেক্ট বা অ্যারে সেভ করতে হলে JSON.stringify() করতে হবে।

const userSettings = {
    theme: "dark",
    notificationsEnabled: true
};

// 💾 ডেটা সেভ করা (Set Item)
// অবজেক্টকে স্ট্রিংয়ে রূপান্তর করা হচ্ছে
localStorage.setItem("preferences", JSON.stringify(userSettings));

// 📖 ডেটা পড়া (Get Item)
const storedData = localStorage.getItem("preferences");

if (storedData) {
    // স্ট্রিং থেকে পুনরায় জাভাস্ক্রিপ্ট অবজেক্টে রূপান্তর করা
    const parsedData = JSON.parse(storedData);
    console.log("User Theme:", parsedData.theme); // "dark"
} else {
    console.log("No preferences found in storage.");
}

// 🗑️ ডেটা ডিলিট করা
// নির্দিষ্ট একটি আইটেম ডিলিট করা
// localStorage.removeItem("preferences");

// পুরো স্টোরেজ খালি করে দেওয়া (বিপজ্জনক, শুধু লগআউটের সময় ব্যবহৃত হয়)
// localStorage.clear();


/* ==========================================================================
   2. Building a Safe Storage Utility (FAANG Standard)
   ========================================================================== */
// সরাসরি localStorage ব্যবহার করা আনসেফ (Unsafe), কারণ ইউজার প্রাইভেট মোডে (Incognito) 
// থাকলে অথবা স্টোরেজ ফুল হয়ে গেলে ব্রাউজার এরর (QuotaExceededError) থ্রো করতে পারে। 
// তাই একটি Utility Wrapper ফাংশন তৈরি করা বেস্ট প্র্যাকটিস।

const StorageUtil = {
    set: (key, value) => {
        try {
            const serializedValue = JSON.stringify(value);
            localStorage.setItem(key, serializedValue);
            return true;
        } catch (error) {
            console.error("Error saving to localStorage", error);
            // Storage full হলে বা প্রাইভেট মোডে থাকলে এরর আসবে
            return false; 
        }
    },
    
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error("Error reading from localStorage", error);
            return null;
        }
    },

    remove: (key) => {
        localStorage.removeItem(key);
    }
};

// ব্যবহার:
StorageUtil.set("lastLogin", new Date().toISOString());
console.log("Last Login:", StorageUtil.get("lastLogin"));


/* ==========================================================================
   3. The 'storage' Event (Cross-Tab Synchronization)
   ========================================================================== */
// একটি জাদুকরী ফিচার! যদি ইউজার আপনার ওয়েবসাইটের একাধিক ট্যাব (Tab) ওপেন করে রাখে,
// এবং একটি ট্যাবে localStorage পরিবর্তন করে, তবে অন্য ট্যাবগুলো একটি ইভেন্ট রিসিভ করবে।
// এটি দিয়ে আপনি মাল্টিপল ট্যাব সিঙ্ক করতে পারেন (যেমন এক ট্যাবে লগআউট করলে সব ট্যাবে লগআউট)।

window.addEventListener("storage", (event) => {
    // event অবজেক্টে কী পরিবর্তন হয়েছে তার বিস্তারিত থাকে
    if (event.key === "authToken" && event.newValue === null) {
        console.warn("User logged out in another tab! Redirecting to login page...");
        // window.location.href = "/login";
    }
});
