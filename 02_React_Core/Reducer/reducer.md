# 📦 useReducer: State Management on Steroids

যখন একটি কম্পোনেন্টের ভেতরে অনেকগুলো `useState` তৈরি হয়ে যায় এবং একটি স্টেট চেঞ্জ করার সময় অন্য আরেকটি স্টেটও ম্যানুয়ালি আপডেট করতে হয় (যেমন: `isLoading` false করা, `data` সেট করা, এবং `error` null করা), তখন কোডটি খুব দ্রুত নোংরা (Messy) হয়ে যায়।

এই জটিল স্টেট লজিকগুলোকে সুন্দরভাবে হ্যান্ডেল করার জন্য React এ **`useReducer`** হুক ব্যবহৃত হয়। এটি মূলত **Redux** এর মূল কনসেপ্টের ওপর ভিত্তি করে তৈরি।

---

## ১. `useReducer` বনাম `useState`

ইন্টারভিউয়ের একটি কমন প্রশ্ন: *"কখন `useState` ব্যবহার করবেন এবং কখন `useReducer`?"*

**`useState` ব্যবহার করবেন:**
- সাধারণ ডেটার জন্য (Number, String, Boolean)।
- যখন স্টেটগুলো একে অপরের ওপর নির্ভরশীল নয়।
- যেমন: Toggle button, Form input, Counter।

**`useReducer` ব্যবহার করবেন:**
- যখন স্টেটের ডেটা স্ট্রাকচার অনেক বড় বা জটিল (Complex Object)।
- যখন পরবর্তী স্টেট আগের স্টেটের ওপর ব্যাপকভাবে নির্ভরশীল।
- যখন একাধিক স্টেটকে একসাথে আপডেট করতে হয় (যেমন Fetch API: loading, data, error)।

---

## ২. The Core Concepts

`useReducer` এর তিনটি প্রধান অংশ রয়েছে:

### ২.১ The State (বর্তমান অবস্থা)
এটি আপনার অ্যাপ্লিকেশনের বর্তমান ডেটা। এটি একটি অবজেক্ট বা অ্যারে হতে পারে।
```tsx
const initialState = { count: 0, error: null };
```

### ২.২ The Action (নির্দেশনা)
অ্যাকশন হলো একটি সাধারণ জাভাস্ক্রিপ্ট অবজেক্ট, যা Reducer কে বলে যে **"কী করতে হবে"**।
এর সাধারণত দুটি প্রপার্টি থাকে:
- `type`: এটি একটি স্ট্রিং (যেমন: `'INCREMENT'`, `'DECREMENT'`), যা নির্দেশ করে কী কাজ করতে হবে।
- `payload`: (অপশনাল) এটি হলো সেই ডেটা যা কাজ করার জন্য দরকার।
```tsx
// Action Object Example
{ type: 'SET_ERROR', payload: 'Something went wrong!' }
```

### ২.৩ The Reducer (The Brain)
এটি একটি **Pure Function**। এর কাজ হলো বর্তমান State এবং Action রিসিভ করা এবং এই দুটির ওপর ভিত্তি করে একটি সম্পূর্ণ **নতুন State** তৈরি করে রিটার্ন করা।

**FAANG Rule:** Reducer ফাংশন কখনোই মূল স্টেটকে মিউটেট (Mutate) করবে না। এটি সবসময় অবজেক্ট স্প্রেড (`...state`) করে নতুন অবজেক্ট রিটার্ন করবে। 

```tsx
function reducer(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { ...state, count: state.count + 1 };
        case 'SET_ERROR':
            return { ...state, error: action.payload };
        default:
            return state; // অজানা অ্যাকশন আসলে আগের স্টেটই রিটার্ন করবে
    }
}
```

---

## ৩. `dispatch` ফাংশন

`useReducer` হুকটি কল করলে সেটি `[state, dispatch]` রিটার্ন করে।
- `state`: এটি হলো আপনার বর্তমান ডেটা, যা আপনি UI তে দেখাবেন।
- `dispatch`: এটি হলো সেই ফাংশন যার মাধ্যমে আপনি Reducer এর কাছে **Action** পাঠিয়ে দেন।

```tsx
// 컴পোনেন্টের ভেতরে:
const [state, dispatch] = useReducer(reducer, initialState);

// বাটন ক্লিকে:
<button onClick={() => dispatch({ type: 'INCREMENT' })}>
   Add
</button>
```

---

## ৪. Reducer এর শক্তি (The Power of Predictability)

`useReducer` এর সবচেয়ে বড় সুবিধা হলো **Predictability (ভবিষ্যদ্বাণী করার ক্ষমতা)**।
যেহেতু স্টেট চেঞ্জ করার সমস্ত লজিক কম্পোনেন্টের বাইরে একটি নির্দিষ্ট Reducer ফাংশনে থাকে, তাই কোড টেস্ট করা (Unit Testing) খুব সহজ হয়। আপনি জাস্ট একটি স্টেট এবং একটি অ্যাকশন পাঠাবেন, এবং চেক করবেন যে আউটপুট ঠিক আসছে কিনা (UI রেন্ডার করার কোনো প্রয়োজন নেই)।

এছাড়া, Context API এর সাথে `useReducer` মিলিয়ে আপনি থার্ড-পার্টি লাইব্রেরি (যেমন Redux) ছাড়াই আপনার নিজের একটি গ্লোবাল স্টেট ম্যানেজমেন্ট সিস্টেম তৈরি করে ফেলতে পারেন!
