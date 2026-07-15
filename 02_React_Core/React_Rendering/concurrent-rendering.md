# 🚀 Concurrent Rendering (React 18+)

React Fiber এর ওপর ভিত্তি করে React 18 এ যে যুগান্তকারী ফিচারটি আনা হয়েছে তা হলো **Concurrent Rendering**। এটি React এর ইতিহাসকে বদলে দিয়েছে এবং Next.js App Router এর মূল ভিত্তি তৈরি করেছে।

---

## ১. Concurrent Rendering কী?

আগে React এর রেন্ডারিং ছিল ব্লকিং (Blocking)। একটি কাজ শুরু হলে তা শেষ না হওয়া পর্যন্ত অন্য কোনো কাজ করা যেত না।
Concurrent Rendering এর মাধ্যমে React একই সাথে একাধিক রেন্ডারিং টাস্ক মেমোরিতে (ব্যাকগ্রাউন্ডে) প্রসেস করতে পারে।

সবচেয়ে বড় ব্যাপার হলো: **Concurrent Rendering ইন্টারাপ্টেবল (Interruptible)!**
অর্থাৎ, React ব্যাকগ্রাউন্ডে একটি বিশাল লিস্ট রেন্ডার করছে। ঠিক সেই মুহূর্তে ইউজার সার্চ বক্সে টাইপ করা শুরু করল। React সাথে সাথে বিশাল লিস্টের রেন্ডারিং থামিয়ে (Interrupt) ইউজারের টাইপিং ইনপুটকে হাই-প্রায়োরিটি দিয়ে স্ক্রিনে আপডেট করবে। ফলে UI সবসময় রেসপন্সিভ (Responsive) থাকবে, কখনো ফ্রিজ হবে না।

---

## ২. The Magic Hooks for Concurrency

Concurrent ফিচারগুলো কন্ট্রোল করার জন্য React 18 এ নতুন কিছু হুকস দেওয়া হয়েছে।

### ২.১ `useTransition` (নন-ব্লকিং স্টেট আপডেট)
ধরি, আমাদের একটি ইনপুট ফিল্ড আছে এবং নিচে ১০,০০০ ডেটার একটি লিস্ট আছে। ইনপুটে টাইপ করলে লিস্ট ফিল্টার হয়।
আগে ইউজার টাইপ করলে স্ক্রিন ল্যাগ করত, কারণ প্রতি কিস্ট্রোকে ১০,০০০ ডেটা ফিল্টার হতো।

`useTransition` দিয়ে আমরা React কে বলে দিতে পারি যে, ইনপুটের আপডেটটা হাই-প্রায়োরিটি (সাথ সাথে দেখাও), আর লিস্ট ফিল্টার করার আপডেটটা লো-প্রায়োরিটি (ব্যাকগ্রাউন্ডে করো)।

```tsx
import { useState, useTransition } from 'react';

function SearchPage() {
    const [query, setQuery] = useState('');
    const [isPending, startTransition] = useTransition();

    const handleChange = (e) => {
        // High Priority: ইনপুটে লেখা সাথে সাথে আপডেট হবে
        setQuery(e.target.value);

        // Low Priority: লিস্ট ফিল্টারিং ব্যাকগ্রাউন্ডে হবে
        startTransition(() => {
            filterHeavyData(e.target.value);
        });
    };

    return (
        <div>
            <input type="text" onChange={handleChange} />
            {/* isPending true থাকলে আমরা স্পিনার দেখাতে পারি */}
            {isPending ? <Spinner /> : <HeavyList data={filteredData} />}
        </div>
    );
}
```

### ২.২ Automatic Batching (পারফরম্যান্স বুস্ট)
React 17 এ শুধুমাত্র ইভেন্ট হ্যান্ডলারের (যেমন `onClick`) ভেতরের স্টেট আপডেটগুলো ব্যাচ (Batch) হতো। কিন্তু `setTimeout` বা API কলের (Promise) ভেতরের স্টেট আপডেটগুলো ব্যাচ হতো না, ফলে একাধিকবার রি-রেন্ডার হতো।

React 18 এ **যেকোনো জায়গার** স্টেট আপডেটগুলো স্বয়ংক্রিয়ভাবে ব্যাচ হয়ে যায় (Automatic Batching)। ফলে অকারণে রি-রেন্ডার হওয়ার হাত থেকে অ্যাপ রক্ষা পায়।

---

## ৩. Suspense Architecture

Concurrent Rendering এর সবচেয়ে পাওয়ারফুল ইমপ্লিমেন্টেশন হলো `<Suspense>`।

আগে ডেটা লোড করার সময় আমরা `isLoading` স্টেট ব্যবহার করতাম। Suspense এর মাধ্যমে আমরা React কে বলে দিই, *"এই কম্পোনেন্টের ডেটা এখনো আসেনি। ডেটা আসা পর্যন্ত তুমি এই ফলব্যাক (Fallback) UI টা (যেমন স্পিনার) দেখাও।"*

```tsx
import { Suspense, lazy } from 'react';

// লেজি লোডিং (কোড স্প্লিটিং)
const HeavyDashboard = lazy(() => import('./HeavyDashboard'));

function App() {
    return (
        // Dashboard লোড হতে যে সময় লাগবে, ততক্ষণ SkeletonUI দেখাবে
        <Suspense fallback={<SkeletonUI />}>
            <HeavyDashboard />
        </Suspense>
    );
}
```

Next.js 13+ (App Router) এই Suspense এবং Concurrent Rendering কে সার্ভার-সাইডে (SSR এবং Server Components) নিয়ে গেছে, যার ফলে ব্রাউজারে জিরো জাভাস্ক্রিপ্ট (Zero JS) পাঠানো সম্ভব হচ্ছে! আমরা Next.js মডিউলে এটি বিস্তারিত দেখব।
