# ⏳ Async/Await: The Ultimate Asynchronous Pattern

জাভাস্ক্রিপ্টে অ্যাসিনক্রোনাস প্রোগ্রামিংয়ের বিবর্তন হয়েছে এভাবে: **Callbacks ➡️ Promises ➡️ Async/Await**। 

ES8 (2017) এ আসা `async / await` কোনো নতুন টেকনোলজি নয়, এটি মূলত **Promises এর ওপর তৈরি করা একটি চমৎকার সিনট্যাক্স (Syntactic Sugar)**। এর মূল লক্ষ্য হলো অ্যাসিনক্রোনাস কোডকে এমনভাবে লেখা যেন তা দেখতে একদম সাধারণ সিঙ্ক্রোনাস কোডের মতো মনে হয়। 

মডার্ন React বা Next.js অ্যাপ্লিকেশনে ডেটা ফেচিংয়ের জন্য এটিই হলো ডি-ফ্যাক্টো স্ট্যান্ডার্ড (De-facto standard)।

---

## ১. `async` কিওয়ার্ডের জাদুকরী ক্ষমতা

যেকোনো ফাংশনের আগে `async` কিওয়ার্ড বসিয়ে দিলে তার আচরণ পরিবর্তন হয়ে যায়:
1. ফাংশনটি সর্বদা একটি **Promise রিটার্ন করবে**।
2. যদি আপনি ফাংশন থেকে কোনো সাধারণ ভ্যালু (যেমন `return 5;`) রিটার্ন করেন, জাভাস্ক্রিপ্ট ইঞ্জিন স্বয়ংক্রিয়ভাবে সেটিকে `Promise.resolve(5)` এ মুড়ে (Wrap) দেবে।
3. যদি ফাংশনের ভেতরে কোনো এরর থ্রো হয়, তবে সেটি `Promise.reject(error)` হিসেবে কাজ করবে।

```javascript
async function getNumber() {
    return 100;
}
getNumber().then(num => console.log(num)); // 100
```

---

## ২. `await` কিওয়ার্ড: The Pauser

`await` কিওয়ার্ডের কাজ হলো কোনো একটি প্রমিজ রিজলভ (Resolve) বা রিজেক্ট (Reject) হওয়া পর্যন্ত এক্সিকিউশনকে **থামিয়ে (Pause)** রাখা।
- `await` শুধুমাত্র একটি `async` ফাংশনের ভেতরেই ব্যবহার করা যায় (তবে মডার্ন জাভাস্ক্রিপ্টে ES Modules এ Top-level await সাপোর্ট করে)।
- **ইন্টারভিউ প্রশ্ন:** `await` কি মেইন থ্রেডকে (Main Thread) ব্লক করে?
- **উত্তর:** না! `await` শুধুমাত্র তার নিজের ফাংশনের ভেতরের এক্সিকিউশনকে থামায়। মেইন থ্রেড তখন অন্য কাজ (যেমন ইউজারের ক্লিক হ্যান্ডেল করা) করতে পারে। এটি ব্রাউজারকে ফ্রিজ করে না।

```javascript
async function fetchUser() {
    console.log("1. Starting fetch...");
    
    // কোড এখানে অপেক্ষা করবে যতক্ষণ না ডেটা আসছে
    const response = await fetch('https://api.github.com/users/octocat');
    const data = await response.json();
    
    console.log("2. Data received:", data.name);
}
```

---

## ৩. Error Handling with `try...catch`

প্রমিজ চেইনিংয়ে আমরা এরর ধরার জন্য `.catch()` ব্যবহার করতাম। `async/await` এর সবচেয়ে বড় সুবিধা হলো, এখানে আমরা ট্র্যাডিশনাল সিঙ্ক্রোনাস এরর হ্যান্ডলিং পদ্ধতি অর্থাৎ `try...catch` ব্লক ব্যবহার করতে পারি।

```javascript
async function getDashboardData() {
    try {
        const res = await fetch('/api/dashboard');
        
        // যদি রেসপন্স ok না হয় (যেমন 404 বা 500)
        if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
        }
        
        const data = await res.json();
        return data;
        
    } catch (error) {
        // নেটওয়ার্ক ফেইল করলে বা উপরের throw রান করলে কোড এখানে আসবে
        console.error("Dashboard failed to load:", error.message);
        
        // ইউজারকে একটি সুন্দর UI এরর মেসেজ দেখানোর জন্য ফলব্যাক ডেটা রিটার্ন করা
        return { error: true, fallback: "Offline Mode" };
    }
}
```

---

## 🚫 ৪. FAANG Gotcha: The Sequential Await Trap

নতুন ডেভেলপাররা `async/await` শিখলে একটি মারাত্মক পারফরম্যান্স ভুল করে, যাকে বলা হয় **Sequential Await Trap**।

ধরি একটি ড্যাশবোর্ডে ইউজার প্রোফাইল এবং রিসেন্ট পোস্ট দেখাতে হবে। এই দুটি ডেটার একটির ওপর আরেকটি নির্ভরশীল নয় (Independent)।

**❌ খারাপ কোড (Sequential):**
```javascript
async function loadDashboard() {
    // এটি ২ সেকেন্ড নেবে
    const user = await fetchUser(); 
    
    // উপরেরটি শেষ হলে এটি শুরু হবে (আরও ২ সেকেন্ড নেবে)
    const posts = await fetchPosts(); 
    
    // মোট সময়: ৪ সেকেন্ড (Very Slow!)
}
```

**✅ ভালো কোড (Parallel with Promise.all):**
```javascript
async function loadDashboard() {
    // দুটি রিকোয়েস্ট একসাথে সার্ভারে পাঠানো হলো (প্যারালাল এক্সিকিউশন)
    const [user, posts] = await Promise.all([
        fetchUser(), 
        fetchPosts()
    ]);
    
    // মোট সময়: ২ সেকেন্ড (2x Faster!)
}
```
**নিয়ম:** যদি কোনো কাজের জন্য আগের কাজের ডেটা প্রয়োজন না হয়, তবে কখনোই পরপর `await` ব্যবহার করবেন না। সেগুলোকে `Promise.all` দিয়ে একসাথে রান করবেন।
