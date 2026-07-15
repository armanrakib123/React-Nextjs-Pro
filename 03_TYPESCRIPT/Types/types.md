# 🛡️ TypeScript Basics & Types

জাভাস্ক্রিপ্ট হলো ডাইনামিকালি টাইপড (Dynamically Typed) ভাষা। অর্থাৎ, একটি ভেরিয়েবলে প্রথমে স্ট্রিং রেখে পরে সেখানে নাম্বার রাখা যায়। এতে কোড লেখার সময় কোনো এরর দেখায় না, কিন্তু প্রোডাকশনে গিয়ে অ্যাপ ক্র্যাশ করে।

টাইপস্ক্রিপ্ট (TypeScript) হলো জাভাস্ক্রিপ্টের একটি সুপারসেট, যা স্ট্যাটিক টাইপিং (Static Typing) যোগ করে। এটি কোড রান করার আগেই (Compile time) এরর ধরে ফেলে। FAANG লেভেলের যেকোনো ফ্রন্টএন্ড বা ব্যাকএন্ড প্রোজেক্টে বর্তমানে টাইপস্ক্রিপ্ট ব্যবহার করা বাধ্যতামূলক।

## ১. Basic Types (বেসিক টাইপসমূহ)
```typescript
let isDone: boolean = false;
let age: number = 25;
let firstName: string = "Anisul";
```

## ২. Type Inference (ম্যাজিক!)
টাইপস্ক্রিপ্ট অনেক স্মার্ট। আপনি যদি টাইপ বলে না দেন, তবুও সে ভ্যালু দেখে টাইপ বুঝে নিতে পারে।
```typescript
let city = "Dhaka"; // TS নিজে থেকেই ধরে নেবে এটি string
// city = 123; // Error! Type 'number' is not assignable to type 'string'.
```

## ৩. Arrays & Tuples
অ্যারে ডিক্লেয়ার করার দুটি উপায় আছে:
```typescript
let scores: number[] = [85, 90, 95];
let names: Array<string> = ["Alice", "Bob"]; // Generic syntax
```

**Tuple (টাপল):**
টাপল হলো ফিক্সড লেন্থ (Fixed length) এবং ফিক্সড টাইপের অ্যারে।
```typescript
let user: [number, string] = [1, "Anis"];
// user[0] অবশ্যই number এবং user[1] অবশ্যই string হতে হবে।
```

## ৪. Union Types (`|`)
যখন একটি ভেরিয়েবল একাধিক টাইপের হতে পারে।
```typescript
let id: string | number;
id = 101; // Valid
id = "202A"; // Valid
```

## ৫. Type Aliases (টাইপ অ্যালিয়াস)
নিজেদের কাস্টম টাইপ তৈরি করার জন্য `type` কীওয়ার্ড ব্যবহার করা হয়।
```typescript
type ID = string | number;
type User = {
  id: ID;
  name: string;
  isActive?: boolean; // ? মানে হলো এটি Optional (থাকতেও পারে, নাও থাকতে পারে)
};

const myUser: User = { id: 1, name: "Alif" };
```

## ৬. `any` বনাম `unknown`
- `any`: টাইপস্ক্রিপ্টকে পুরোপুরি বন্ধ করে দেয়। এটি ব্যবহার করা একটি জঘন্য প্র্যাকটিস (FAANG এ নিষিদ্ধ)।
- `unknown`: এটি `any` এর একটি সেফ (Safe) ভার্সন। `unknown` টাইপের ডেটা নিয়ে কাজ করার আগে অবশ্যই চেক (Type checking/narrowing) করে নিতে হয় যে সেটি আসলে কোন টাইপের।
