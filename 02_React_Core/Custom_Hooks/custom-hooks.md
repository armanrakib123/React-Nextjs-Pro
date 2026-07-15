# 🎣 Custom Hooks: Extracting Logic in React

কম্পোনেন্ট ভিত্তিক আর্কিটেকচারে UI (HTML/CSS) কে রিইউজেবল করা খুব সহজ (যেমন Button, Card)। কিন্তু যদি আপনি কোনো লজিক (Logic) বা স্টেটমেন্টকে রিইউজেবল করতে চান, তখন কী করবেন?

ধরুন, আপনার অ্যাপের ৩টি ভিন্ন পেজে ইউজারের স্ক্রিন সাইজ (Window width) দরকার। আপনি কি ৩টি পেজেই `useEffect` দিয়ে `resize` ইভেন্ট লিসেনার লিখবেন? না।
এর সমাধান হলো **Custom Hooks**।

---

## ১. Custom Hook কী?

Custom Hook হলো একটি সাধারণ জাভাস্ক্রিপ্ট ফাংশন, যার দুটি প্রধান বৈশিষ্ট্য থাকে:
1. ফাংশনটির নাম অবশ্যই **`use`** দিয়ে শুরু হতে হবে (যেমন `useWindowSize`, `useFetch`, `useAuth`)।
2. ফাংশনটির ভেতরে আপনি React এর বিল্ট-ইন হুকগুলো (`useState`, `useEffect` ইত্যাদি) কল করতে পারবেন।

*নোট: সাধারণ জাভাস্ক্রিপ্ট ফাংশনের ভেতর React এর কোনো হুক কল করা যায় না। শুধুমাত্র কম্পোনেন্ট বা কাস্টম হুকের ভেতরেই এগুলো ব্যবহার করা যায়।*

---

## ২. কেন কাস্টম হুক ব্যবহার করবেন?

FAANG কোম্পানিগুলোতে কাস্টম হুক প্রচুর ব্যবহৃত হয় দুটি প্রধান কারণে:

1. **DRY Principle (Don't Repeat Yourself):** একই লজিক বারবার না লিখে একটি কাস্টম হুক বানিয়ে সব জায়গায় ব্যবহার করা।
2. **Separation of Concerns (ক্লিন কোড):** কম্পোনেন্টের ভেতর থেকে API কলিং বা জটিল লজিক বের করে কাস্টম হুকে নিয়ে গেলে, কম্পোনেন্টটি শুধু UI রেন্ডারিং এর দিকে ফোকাস করতে পারে। এতে কম্পোনেন্ট পড়া এবং টেস্ট করা অনেক সহজ হয়।

---

## ৩. একটি লাইভ উদাহরণ: `useWindowSize`

ধরি আমরা এমন একটি হুক বানাতে চাই যা সবসময় ইউজারের লাইভ স্ক্রিন সাইজ রিটার্ন করবে।

**Step 1: হুক তৈরি করা**
```tsx
import { useState, useEffect } from 'react';

export function useWindowSize() {
    // স্টেট তৈরি করা
    const [windowSize, setWindowSize] = useState({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0,
    });

    useEffect(() => {
        // লিসেনার ফাংশন
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        // ইভেন্ট অ্যাড করা
        window.addEventListener('resize', handleResize);
        
        // ক্লিনআপ করা (মেমোরি লিক ঠেকানো)
        return () => window.removeEventListener('resize', handleResize);
    }, []); // শুধু মাউন্টের সময় রান করবে

    // ফাইনাল ভ্যালু রিটার্ন করা
    return windowSize;
}
```

**Step 2: হুকটি ব্যবহার করা**
এখন আমরা যেকোনো কম্পোনেন্টে মাত্র ১ লাইনে এই লজিকটি ব্যবহার করতে পারি!
```tsx
import { useWindowSize } from './useWindowSize';

const Navbar = () => {
    const { width } = useWindowSize();
    const isMobile = width < 768;

    return (
        <nav>
            {isMobile ? <MobileMenu /> : <DesktopMenu />}
        </nav>
    );
};
```

---

## ৪. FAANG Gotchas (সতর্কতা)

- **State Sharing:** যদি আপনি দুটি ভিন্ন কম্পোনেন্টে একই কাস্টম হুক (`useFetch`) কল করেন, তবে তারা কি একই ডেটা শেয়ার করবে? 
  **উত্তর:** না! প্রতিটি হুক কলের স্টেট সম্পূর্ণ আলাদা এবং স্বাধীন (Independent)। তারা শুধু লজিক শেয়ার করে, ডেটা নয়। ডেটা শেয়ার করতে হলে Context API বা Redux ব্যবহার করতে হবে।
- **Infinite Loops:** কাস্টম হুক থেকে যদি কোনো অবজেক্ট বা ফাংশন রিটার্ন করেন, তবে সেটি `useMemo` বা `useCallback` দিয়ে মেমোইজ করে রিটার্ন করা উচিত, নাহলে প্যারেন্ট কম্পোনেন্টে ইনফিনিট লুপ তৈরি হতে পারে। (আমরা মেমোইজেশন পারফরম্যান্স চ্যাপ্টারে দেখব)।
