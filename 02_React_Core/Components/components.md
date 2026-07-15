# 🧩 React Components: The Building Blocks of Web

React-এর মূল দর্শণ (Philosophy) হলো: পুরো UI কে ছোট ছোট, স্বাধীন এবং রিইউজেবল (Reusable) টুকরোতে ভাগ করা। এই টুকরোগুলোকেই **Component** বলা হয়। একটি ওয়েব পেজকে যদি লেগো (Lego) ব্লকের তৈরি বাড়ি ভাবেন, তবে কম্পোনেন্টগুলো হলো সেই লেগো ব্লক।

---

## ১. Function Components বনাম Class Components

React এর শুরুতে কম্পোনেন্ট তৈরি করার জন্য জাভাস্ক্রিপ্ট `class` ব্যবহার করা হতো, কারণ ফাংশনে স্টেট (State) বা লাইফসাইকেল (Lifecycle) ধরে রাখার ক্ষমতা ছিল না।
কিন্তু ২০১৮ সালে **Hooks** আসার পর থেকে, পুরো React ইকোসিস্টেম **Functional Components** এ শিফট করেছে।

FAANG বা যেকোনো মডার্ন টেক কোম্পানিতে এখন আর নতুন করে `Class Component` লেখা হয় না।

**মডার্ন ফাংশনাল কম্পোনেন্ট:**
```tsx
// এটি একটি সাধারণ জাভাস্ক্রিপ্ট ফাংশন যা JSX রিটার্ন করে
const UserProfile = () => {
    return (
        <div className="profile">
            <h2>John Doe</h2>
        </div>
    );
};
export default UserProfile;
```

---

## ২. Component Architecture (SOLID in React)

একটি ভালো কম্পোনেন্ট তৈরি করার জন্য কিছু রুলস বা ডিজাইন প্যাটার্ন ফলো করতে হয়।

### ২.১ Single Responsibility Principle (SRP)
একটি কম্পোনেন্টের শুধুমাত্র একটি নির্দিষ্ট কাজ থাকা উচিত। যদি একটি কম্পোনেন্ট খুব বড় হয়ে যায় (যেমন একটি ফাইলে ৪০০-৫০০ লাইন), এর মানে হলো কম্পোনেন্টটি অনেকগুলো কাজ একসাথে করছে। সেটিকে ভেঙে ছোট সাব-কম্পোনেন্টে ভাগ করতে হবে।

**❌ Bad Practice (Everything in one place):**
```tsx
const Dashboard = () => {
    return (
        <div>
            <nav>...Nav Logic...</nav>
            <aside>...Sidebar Logic...</aside>
            <main>...Heavy Data Fetching and Tables...</main>
        </div>
    );
}
```

**✅ Good Practice (Composition):**
```tsx
const Dashboard = () => {
    return (
        <DashboardLayout>
            <NavigationBar />
            <Sidebar />
            <MainContent />
        </DashboardLayout>
    );
}
```

### ২.২ Presentational vs Container Components (Dumb vs Smart)
যদিও হুকস আসার পর এই প্যাটার্নটি কিছুটা পরিবর্তিত হয়েছে, তবে এর মূল ধারণাটি এখনো চমৎকার।

1. **Dumb Components (Presentational):** 
   এদের নিজস্ব কোনো লজিক (API কল, State) থাকে না। এরা শুধু প্যারেন্ট থেকে ডেটা (Props) নেয় এবং UI রেন্ডার করে। যেমন: `Button`, `Card`, `Avatar`।
   এগুলো হাইলি রিইউজেবল।

2. **Smart Components (Container):** 
   এদের মূল কাজ হলো লজিক হ্যান্ডেল করা। এরা API থেকে ডেটা আনে, স্টেট ম্যানেজ করে এবং সেই ডেটা Dumb কম্পোনেন্টগুলোতে পাস করে দেয়।

---

## ৩. FAANG Pro-Tip: Component Interface Design

আপনি যখন একটি রিইউজেবল কম্পোনেন্ট (যেমন Button) তৈরি করবেন, তখন সেটি এমনভাবে ডিজাইন করতে হবে যেন অন্য ডেভেলপাররা সেটি সহজে ব্যবহার করতে পারে। একে বলা হয় API Design বা Interface Design।

১. **Native HTML Attributes সাপোর্ট করা:** আপনার `Button` কম্পোনেন্টটি যেন ডিফল্ট `<button>` এর মতই `onClick`, `disabled`, `type` প্রপসগুলো রিসিভ করতে পারে। এর জন্য রেস্ট অপারেটর (`...rest`) ব্যবহার করতে হয়।
২. **Variants এবং Sizes:** একটি অ্যাপে অনেক রকমের বাটন থাকতে পারে (Primary, Danger, Small, Large)। স্টাইলগুলো হার্ডকোড না করে প্রপস এর মাধ্যমে ডায়নামিকভাবে কন্ট্রোল করতে হবে।
৩. **Accessibility (A11y):** বাটনটি স্ক্রিন রিডার সাপোর্ট করে কিনা এবং কীবোর্ড দিয়ে নেভিগেট করা যায় কিনা তা নিশ্চিত করতে হবে।

(এর একটি লাইভ উদাহরণ `Button.tsx` ফাইলে দেওয়া হয়েছে)।

---

## ৪. Pure Components (অযথা রেন্ডার ঠেকানো)

React-এ যখন কোনো প্যারেন্ট কম্পোনেন্টের স্টেট চেঞ্জ হয়, তখন তার ভেতরের সব চাইল্ড কম্পোনেন্ট স্বয়ংক্রিয়ভাবে রি-রেন্ডার হয় (এমনকি চাইল্ডের কোনো ডেটা চেঞ্জ না হলেও!)। 

যদি কোনো চাইল্ড কম্পোনেন্ট ভারী (Heavy) হয়, তবে তাকে `React.memo()` দিয়ে মুড়ে (Wrap) দেওয়া হয়। এতে করে, যদি কম্পোনেন্টের প্রপস পরিবর্তন না হয়, তবে React সেটিকে পুনরায় রেন্ডার করবে না (ক্যাশড ভার্সন ব্যবহার করবে)।

```tsx
import { memo } from 'react';

const HeavyChart = memo(({ data }) => {
    console.log("Chart rendered!");
    return <div>...Extensive Math Operations...</div>;
});

export default HeavyChart;
```
*সতর্কতা: সব কম্পোনেন্টে `memo` লাগাবেন না, কারণ মেমোইজেশন নিজেও একটি এক্সপেনসিভ কাজ। শুধুমাত্র ভারী কম্পোনেন্টের ক্ষেত্রে এটি ব্যবহার করবেন।*
