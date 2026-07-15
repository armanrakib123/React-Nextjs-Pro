/**
 * FAANG-Level JavaScript: Event Handling
 * 
 * ইউজার যখন ব্রাউজারে কোনো কিছু করে (ক্লিক, টাইপ, স্ক্রল), তখন ব্রাউজার একটি 'ইভেন্ট' 
 * ফায়ার করে। জাভাস্ক্রিপ্ট দিয়ে আমরা এই ইভেন্টগুলো 'লিসেন' (Listen) করি।
 */

/* ==========================================================================
   1. Adding Event Listeners (ইভেন্ট লিসেনার যুক্ত করা)
   ========================================================================== */

const button = document.querySelector("#submit-btn");

// ❌ Bad Practice: Inline HTML handlers (e.g., <button onclick="doSomething()">)
// ❌ Old Practice: DOM Property (e.g., button.onclick = function() {...})
// কারণ এতে একই এলিমেন্টে একাধিক লিসেনার যুক্ত করা যায় না।

// ✅ FAANG Standard: addEventListener
// এতে আমরা একই এলিমেন্টে একাধিক ইভেন্ট লিসেনার যুক্ত করতে পারি এবং কাস্টমাইজেশন অপশন পাই।
button.addEventListener("click", function(event) {
    // 'event' (বা 'e') অবজেক্টে ইভেন্ট সম্পর্কিত সমস্ত তথ্য থাকে।
    console.log("Button Clicked!");
    console.log("Mouse X Position:", event.clientX);
    console.log("Target Element:", event.target); // যে এলিমেন্টে ক্লিক করা হয়েছে
});


/* ==========================================================================
   2. The Event Object & Default Behaviors
   ========================================================================== */

const form = document.querySelector("#login-form");

form.addEventListener("submit", function(event) {
    // 🛑 preventDefault()
    // ফর্ম সাবমিট হলে ব্রাউজার ডিফল্টভাবে পেজ রিলোড করে। এটি রিলোড হওয়া বন্ধ করে।
    // React এ ফর্ম হ্যান্ডলিং এর সময় এটি সবচেয়ে বেশি ব্যবহৃত হয়।
    event.preventDefault();
    
    console.log("Form submission prevented. Custom logic running...");
    
    const formData = new FormData(form);
    console.log("Username:", formData.get("username"));
});


const link = document.querySelector("#external-link");

link.addEventListener("click", function(event) {
    event.preventDefault(); // লিংক ক্লিক করলে অন্য পেজে যাওয়া বন্ধ করে দেবে
    console.log("Link click intercepted!");
});


/* ==========================================================================
   3. Removing Event Listeners (মেমোরি লিক প্রতিরোধ)
   ========================================================================== */
// Single Page Application (SPA) বা React এ কম্পোনেন্ট আনমাউন্ট হওয়ার সময় 
// ইভেন্ট লিসেনার রিমুভ না করলে Memory Leak হয়।

// লিসেনার রিমুভ করার জন্য কলব্যাক ফাংশনটিকে একটি নির্দিষ্ট নামে (Reference) সেভ করে রাখতে হয়।
// অ্যানোনিমাস ফাংশন (Anonymous function) রিমুভ করা যায় না!

function handleScroll(e) {
    console.log("User is scrolling...");
    
    // নির্দিষ্ট কন্ডিশনে ইভেন্ট লিসেনার রিমুভ করা
    if (window.scrollY > 500) {
        console.log("Scroll limit reached. Removing listener.");
        window.removeEventListener("scroll", handleScroll);
    }
}

window.addEventListener("scroll", handleScroll);


/* ==========================================================================
   4. Advanced Event Options (Once, Passive, Capture)
   ========================================================================== */

const oneTimeButton = document.querySelector("#one-time-btn");

// addEventListener এর ৩য় প্যারামিটারে আমরা একটি অপশন অবজেক্ট পাস করতে পারি
oneTimeButton.addEventListener("click", () => {
    console.log("This will only run once!");
}, {
    // once: true দিলে ইভেন্টটি একবার ফায়ার হওয়ার পরই নিজে নিজে রিমুভ হয়ে যাবে
    once: true 
});

// passive: true 
// স্ক্রলিং ইভেন্ট (scroll, touchmove) এর পারফরম্যান্স বাড়ানোর জন্য এটি ব্যবহৃত হয়। 
// এটি ব্রাউজারকে বলে যে "আমি preventDefault() কল করব না", ফলে ব্রাউজার স্ক্রলিং আটকে রাখে না।
window.addEventListener("touchstart", () => {
    // some logic
}, { passive: true });
