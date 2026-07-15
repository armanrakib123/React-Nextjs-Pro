# 🖱️ Event Handling: User Interactions

ওয়েব অ্যাপ্লিকেশনকে ইন্টারঅ্যাক্টিভ (Interactive) করার মূল চাবিকাঠি হলো ইভেন্ট হ্যান্ডলিং। ইউজার যখন বাটনে ক্লিক করে, কীবোর্ডে টাইপ করে, বা মাউস স্ক্রল করে, তখন জাভাস্ক্রিপ্ট সেই সিগন্যালগুলো ধরে এবং সেই অনুযায়ী কাজ করে।

---

## ১. `addEventListener` (The Modern Approach)

ইভেন্ট ধরার জন্য সবসময় `addEventListener` ব্যবহার করতে হয়। এর প্রধান সুবিধা হলো আপনি একই এলিমেন্টে একাধিক ফাংশন যুক্ত করতে পারবেন, যা পুরানো `element.onclick` পদ্ধতিতে সম্ভব ছিল না।

```javascript
const btn = document.querySelector('.btn');

btn.addEventListener('click', (event) => {
    // event অবজেক্টটি ব্রাউজার নিজে থেকে পাস করে দেয়
    console.log(event.target); // যে এলিমেন্টে ক্লিক পড়েছে
});
```

---

## ২. The Event Object (`e` বা `event`)

যখন কোনো ইভেন্ট ফায়ার হয়, তখন ব্রাউজার একটি স্পেশাল অবজেক্ট তৈরি করে কলব্যাক ফাংশনে পাস করে। এই অবজেক্টে ইভেন্ট সম্পর্কিত বিস্তারিত তথ্য থাকে।

- **`event.type`:** ইভেন্টের নাম (যেমন: "click", "keydown")।
- **`event.target`:** ঠিক কোন এলিমেন্টটিতে ক্লিক বা ইন্টারঅ্যাক্ট করা হয়েছে (যদি কোনো চাইল্ড এলিমেন্টে ক্লিক পড়ে, তবে সেটিই রিটার্ন করবে)।
- **`event.currentTarget`:** যে এলিমেন্টটিতে `addEventListener` যুক্ত করা আছে।
- **`event.clientX` / `event.clientY`:** মাউস ক্লিকের X এবং Y কো-অর্ডিনেট পজিশন।

---

## ৩. Default Behaviors এবং `preventDefault()`

কিছু HTML এলিমেন্টের নিজস্ব ডিফল্ট আচরণ (Default Behavior) থাকে। 
- `<form>` সাবমিট করলে পেজ রিলোড হয়।
- `<a>` লিংকে ক্লিক করলে অন্য পেজে চলে যায়।

আমরা জাভাস্ক্রিপ্ট (বা React) দিয়ে যখন সিঙ্গল পেজ অ্যাপ্লিকেশন (SPA) বানাই, তখন আমরা চাই না পেজ রিলোড হোক। এই ডিফল্ট আচরণ বন্ধ করার জন্যই `event.preventDefault()` ব্যবহার করা হয়।

```javascript
const form = document.querySelector('#loginForm');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // পেজ রিলোড হওয়া বন্ধ!
    console.log("Form is being handled by JS");
});
```

---

## ৪. Memory Leaks এবং `removeEventListener`

FAANG ইন্টারভিউতে পারফরম্যান্স নিয়ে একটি সাধারণ প্রশ্ন হলো: *"ইভেন্ট লিসেনারগুলো মেমোরি লিক (Memory Leak) কীভাবে তৈরি করে?"*

যখন আপনি একটি এলিমেন্টে `addEventListener` যুক্ত করেন, সেটি ব্রাউজারের মেমোরিতে থেকে যায়। যদি আপনি জাভাস্ক্রিপ্ট দিয়ে এলিমেন্টটি DOM থেকে মুছে (Remove) ফেলেন, কিন্তু ইভেন্ট লিসেনারটি রিমুভ না করেন, তবে সেই লিসেনারটি ব্যাকগ্রাউন্ডে মেমোরি ধরে বসে থাকবে (Ghost Listener)।

এটি সমাধান করার জন্য `removeEventListener` ব্যবহার করতে হয়। 
**সতর্কতা:** অ্যানোনিমাস অ্যারো ফাংশন রিমুভ করা যায় না! লিসেনার রিমুভ করতে হলে ফাংশনটিকে একটি ভ্যারিয়েবলে স্টোর করতে হবে।

```javascript
// ✅ Correct Way
const handleResize = () => console.log('Window resized');

window.addEventListener('resize', handleResize);

// যখন প্রয়োজন নেই তখন রিমুভ করে দেওয়া (যেমন React এর useEffect cleanup)
window.removeEventListener('resize', handleResize); 
```

---

## ৫. Advanced Event Options

`addEventListener` এর তৃতীয় প্যারামিটারে একটি অপশন অবজেক্ট পাস করে আমরা ইভেন্টের আচরণ পরিবর্তন করতে পারি।

### ৫.১ `once: true`
যদি আপনি চান যে ইভেন্টটি মাত্র একবার কাজ করবে এবং এরপর স্বয়ংক্রিয়ভাবে নিজেকে রিমুভ করে নেবে।
```javascript
button.addEventListener('click', () => {
    console.log("I will only run once!");
}, { once: true });
```

### ৫.২ `passive: true`
বিশেষ করে `scroll` বা `touchmove` ইভেন্টের ক্ষেত্রে, ব্রাউজার ইভেন্ট হ্যান্ডলারের জন্য অপেক্ষা করে যে সে `preventDefault()` কল করবে কি না। এর ফলে স্ক্রলিং ল্যাগ করতে পারে।
`passive: true` ব্রাউজারকে গ্যারান্টি দেয় যে আপনি ডিফল্ট স্ক্রলিং বন্ধ করবেন না, ফলে ব্রাউজার অত্যন্ত স্মুথলি পেজ স্ক্রল করে।
```javascript
window.addEventListener('scroll', handleScroll, { passive: true });
```
