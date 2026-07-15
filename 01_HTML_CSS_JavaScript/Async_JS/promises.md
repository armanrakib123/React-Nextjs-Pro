# 🤝 Deep Dive into Promises: Microtasks and Execution Flow

আমরা ES6 মডিউলে প্রমিজের বেসিক সিনট্যাক্স এবং কম্বিনেটরস (Promise.all, Promise.race) দেখেছি। এই গাইডে আমরা প্রমিজের ইন্টারনাল আর্কিটেকচার, বিশেষ করে এটি **ইভেন্ট লুপে (Event Loop)** কীভাবে কাজ করে তা নিয়ে বিস্তারিত আলোচনা করব।

---

## ১. Microtask Queue (ভিআইপি লাইন)

জাভাস্ক্রিপ্ট ইঞ্জিন অ্যাসিনক্রোনাস কাজগুলোকে হ্যান্ডেল করার জন্য দুটি আলাদা লাইন বা কিউ (Queue) মেইনটেইন করে:
1. **Macrotask Queue (বা Callback Queue):** এখানে `setTimeout`, `setInterval`, এবং DOM Events (ক্লিক, স্ক্রল) এর কলব্যাকগুলো অপেক্ষা করে।
2. **Microtask Queue:** এখানে শুধুমাত্র `Promises` (`.then`, `.catch`) এবং `MutationObserver` এর কলব্যাকগুলো অপেক্ষা করে।

**নিয়ম (The Golden Rule):**
জাভাস্ক্রিপ্ট ইঞ্জিন সর্বদা **Microtask Queue** কে বেশি অগ্রাধিকার (VIP Priority) দেয়। মেইন থ্রেডের কাজ শেষ হওয়ার পর, ইঞ্জিন সবার আগে চেক করে Microtask Queue তে কিছু আছে কি না। যদি থাকে, তবে সবগুলো মাইক্রোটাস্ক শেষ করার পরই সে Macrotask Queue তে হাত দেয়।

### ইন্টারভিউ প্রশ্ন: 
নিচের কোডের আউটপুট কী হবে?
```javascript
setTimeout(() => console.log("Timeout"), 0);

Promise.resolve().then(() => console.log("Promise"));

console.log("Synchronous Code");
```

**উত্তর এবং ব্যাখ্যা:**
1. প্রথমে `console.log("Synchronous Code")` রান হবে, কারণ এটি সিঙ্ক্রোনাস।
2. এরপর ইঞ্জিন Microtask Queue চেক করবে এবং `Promise` প্রিন্ট করবে (ভিআইপি লাইন)।
3. সবশেষে ইঞ্জিন Macrotask Queue থেকে `Timeout` প্রিন্ট করবে।
**আউটপুট:** Synchronous Code -> Promise -> Timeout

---

## ২. Promisification (প্রমিজ-এ রূপান্তর)

অনেক সময় আমাদের এমন লাইব্রেরি নিয়ে কাজ করতে হয় যেগুলো পুরোনো এবং কলব্যাক ব্যবহার করে (বিশেষ করে Node.js এর `fs` বা `crypto` মডিউল)। একজন সিনিয়র ইঞ্জিনিয়ার হিসেবে আপনাকে সেই কলব্যাক-ভিত্তিক কোডকে মডার্ন প্রমিজ-ভিত্তিক কোডে রূপান্তর করতে হবে। এই প্রক্রিয়াকেই **Promisification** বলে।

**কীভাবে করবেন?**
1. একটি ফাংশন তৈরি করুন যা `new Promise((resolve, reject) => {...})` রিটার্ন করবে।
2. প্রমিজের ভেতরে পুরোনো কলব্যাক ফাংশনটিকে কল করুন।
3. কলব্যাকের রেজাল্ট সাকসেসফুল হলে `resolve()` কল করুন, এরর হলে `reject()` কল করুন।

```javascript
// Example: Promisifying setTimeout
function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

// ব্যবহার:
delay(2000).then(() => console.log("Ran after 2 seconds!"));
```

---

## ৩. Promise Chaining-এ রিটার্ন ভ্যালু (The Secret)

`.then()` ব্লকের ভেতরে আপনি যাই রিটার্ন করুন না কেন, সেটি স্বয়ংক্রিয়ভাবে একটি নতুন প্রমিজে র‍্যাপ (Wrap) হয়ে যায়।

```javascript
Promise.resolve(10)
    .then((num) => {
        return num * 2; // এটি মূলত Promise.resolve(20) রিটার্ন করছে
    })
    .then((doubled) => {
        console.log(doubled); // 20
    });
```
যদি আপনি `.then()` এর ভেতর থেকে অন্য একটি অ্যাসিনক্রোনাস কাজ (আরেকটি প্রমিজ) রিটার্ন করেন, তবে পরের `.then()` সেই দ্বিতীয় প্রমিজটি resolve হওয়া পর্যন্ত অপেক্ষা করবে।

---

## ৪. `Promise.all` এর একটি বিপদ!

`Promise.all` সবগুলো কাজ প্যারালালি রান করে সময় বাঁচায় ঠিকই, কিন্তু এর একটি বড় সমস্যা (Fail-fast behavior) আছে। 

যদি আপনি ১০টি API কল `Promise.all` দিয়ে করেন এবং এর মধ্যে মাত্র ১টি ফেইল করে, তবে বাকি ৯টি সফল হলেও পুরো `Promise.all` টি ফেইল (Reject) করবে এবং আপনি কোনো ডেটাই পাবেন না!

**সমাধান:**
যদি আপনার এমন হয় যে একটি ফেইল করলেও বাকিগুলোর ডেটা দরকার, তবে ES2020 তে আসা `Promise.allSettled()` ব্যবহার করুন। এটি ক্র্যাশ করে না, বরং প্রতিটির স্ট্যাটাস সহ একটি রিপোর্ট রিটার্ন করে।
