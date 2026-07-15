# 🌐 The Fetch API & Modern Network Requests

আগেকার দিনে ওয়েব পেজে ডেটা লোড করার জন্য পুরো পেজ রিফ্রেশ করতে হতো। এরপর আসলো **AJAX (Asynchronous JavaScript and XML)** এবং `XMLHttpRequest` (XHR), যা পেজ রিফ্রেশ না করেই ব্যাকগ্রাউন্ডে ডেটা আনতে পারত। কিন্তু XHR এর সিনট্যাক্স ছিল খুব জটিল এবং কলব্যাক-নির্ভর।

এসবের সমাধান হিসেবে ES6 এ ব্রাউজারের নেটিভ মেথড হিসেবে আনা হয় **Fetch API**। এটি প্রমিজ (Promise) ভিত্তিক এবং এর সিনট্যাক্স অনেক ক্লিন।

---

## ১. Fetch কীভাবে কাজ করে?

`fetch()` ফাংশনটি মূলত একটি আর্গুমেন্ট রিসিভ করে (URL) এবং একটি Promise রিটার্ন করে, যা সফল হলে একটি **Response Object** দেয়।

### Response Object এর কিছু গুরুত্বপূর্ণ মেথড:
- `response.json()`: রেসপন্স বডিকে JSON অবজেক্টে পার্স (Parse) করে (এটিও একটি Promise)।
- `response.text()`: রেসপন্সকে প্লেইন স্ট্রিং হিসেবে রিটার্ন করে।
- `response.blob()`: ইমেজ বা ফাইল (Binary Large Object) রিসিভ করার জন্য।

---

## 🚫 ২. FAANG Gotcha: Fetch Error Handling

নতুন ডেভেলপাররা Fetch নিয়ে সবচেয়ে বড় যে ভুলটি করে, তা হলো এরর হ্যান্ডলিংয়ে। 
`axios` এর মতো থার্ড-পার্টি লাইব্রেরিগুলোতে সার্ভার যদি 404 (Not Found) বা 500 (Server Error) রিটার্ন করে, তবে তা স্বয়ংক্রিয়ভাবে `catch` ব্লকে চলে যায় (Promise Reject হয়)। 

কিন্তু **Fetch API তে এমনটি হয় না!** Fetch শুধুমাত্র তখনই Reject হয় যখন কোনো নেটওয়ার্ক এরর হয় (যেমন ইউজারের ইন্টারনেট নেই বা DNS ফেইল করেছে)। সার্ভার যদি 404 বা 500 রেসপন্স দেয়, তবে Fetch সেটিকে "সফল" (Resolve) হিসেবেই ধরে নেয়!

**সঠিক এরর হ্যান্ডলিং (The FAANG Standard):**
আপনাকে ম্যানুয়ালি `response.ok` প্রপার্টি চেক করতে হবে।

```javascript
try {
    const response = await fetch('https://api.example.com/data');
    
    // response.ok শুধু 200-299 স্ট্যাটাস কোডের জন্য true হয়
    if (!response.ok) {
        throw new Error(`Server returned ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
} catch (error) {
    // ইন্টারনেট না থাকলে অথবা উপরের throw রান করলে কোড এখানে আসবে
    console.error("Network or HTTP Error:", error);
}
```

---

## ৩. Headers এবং Authentication (নিরাপদে ডেটা পাঠানো)

API রিকোয়েস্ট করার সময় প্রায়ই আমাদের সার্ভারকে কিছু এক্সট্রা মেটা-ডেটা (Meta-data) দিতে হয়। যেমন: 
- "আমি তোমাকে JSON ডেটা দিচ্ছি" (`Content-Type: application/json`)
- "আমি একজন অথেনটিকেটেড ইউজার, এই নাও আমার টোকেন" (`Authorization: Bearer <token>`)

এই মেটা-ডেটাগুলো পাঠানো হয় `headers` অবজেক্টের মাধ্যমে।

```javascript
const requestOptions = {
    method: 'POST', // 'PUT', 'DELETE' ইত্যাদি
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}` // টোকেন পাঠানো
    },
    // জাভাস্ক্রিপ্ট অবজেক্টকে JSON স্ট্রিং এ কনভার্ট করে বডিতে পাঠানো
    body: JSON.stringify({ name: "John", age: 30 })
};

fetch('https://api.example.com/users', requestOptions);
```

---

## 🛑 ৪. AbortController (রিকোয়েস্ট ক্যানসেল করা)

ইন্টারভিউয়ের একটি খুব কমন প্রশ্ন: *"ইউজার সার্চ বক্সে টাইপ করার সময় প্রতি কিস্ট্রোকে (Keystroke) API কল হচ্ছে। ইউজার খুব দ্রুত টাইপ করলে আগের রিকোয়েস্টগুলো কীভাবে ক্যানসেল করবেন?"*

সমাধান হলো **AbortController**। এটি DOM API এর একটি ফিচার যা Fetch রিকোয়েস্টের সাথে যুক্ত করে সেটিকে যেকোনো সময় থামিয়ে (Abort) দেওয়া যায়। এটি React-এর `useEffect` ক্লিনআপ ফাংশনে মেমোরি লিক (Memory Leak) ঠেকাতে সবচেয়ে বেশি ব্যবহৃত হয়।

```javascript
// ১. কন্ট্রোলার তৈরি করা
const controller = new AbortController();
const signal = controller.signal;

// ২. fetch এ সিগন্যাল পাস করা
fetch('https://api.example.com/heavy-data', { signal })
    .then(res => res.json())
    .catch(err => {
        // রিকোয়েস্ট ক্যানসেল হলে AbortError থ্রো হবে
        if (err.name === 'AbortError') {
            console.log('Fetch successfully aborted!');
        }
    });

// ৩. যেকোনো সময় রিকোয়েস্টটি থামিয়ে দেওয়া (যেমন বাটনে ক্লিক করলে বা কম্পোনেন্ট আনমাউন্ট হলে)
controller.abort();
```

এই কনসেপ্টগুলো মাস্টার করলে আপনার API লেয়ার অত্যন্ত রোবাস্ট (Robust) এবং প্রোডাকশন-রেডি হবে।
