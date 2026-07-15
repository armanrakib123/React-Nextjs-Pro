# FAANG Level CSS3 Mastery: Flexbox Deep Dive

## ভূমিকা (Introduction)
Modern Layout তৈরি করার জন্য Flexbox হলো বর্তমানে সবচেয়ে শক্তিশালী এবং বহুল ব্যবহৃত টুল। আগে ফ্লোট (`float`) বা টেবিল লেআউট ব্যবহার করে অনেক কষ্ট করে যা করা হতো, Flexbox তা কয়েক লাইন কোডেই করে দেয়। FAANG লেভেলে ইন্টারভিউতে লেআউট রিলেটেড প্রশ্নে Flexbox এর দক্ষতা প্রায়ই যাচাই করা হয়।

## ১. Flex Container vs Flex Items
Flexbox কাজ করে মূলত দুইটি লেয়ারে:
- **Flex Container:** প্যারেন্ট এলিমেন্ট যাতে `display: flex;` দেওয়া হয়।
- **Flex Items:** প্যারেন্ট এলিমেন্টের সরাসরি চিলড্রেনগুলো।

```css
.container {
  display: flex; /* এটি প্যারেন্টকে ফ্লেক্স কন্টেইনার বানিয়ে ফেলে */
}
```

## ২. The Axis System (Main Axis vs Cross Axis)
Flexbox বুঝতে হলে এক্সিস (Axis) সিস্টেম বোঝা অত্যন্ত জরুরি।
- **Main Axis:** ডিফল্টভাবে এটি বাম থেকে ডানে (Horizontal)। এটি নির্ভর করে `flex-direction` এর ওপর।
- **Cross Axis:** এটি মেইন এক্সিসের সাথে লম্বভাবে (Vertical) থাকে।

## ৩. Parent (Container) Properties

### flex-direction
আইটেমগুলো কোন দিকে সাজানো থাকবে তা নির্ধারণ করে।
- `row` (Default): বাম থেকে ডানে।
- `column`: ওপর থেকে নিচে।

### justify-content (Aligning on Main Axis)
- `flex-start`: শুরুতে।
- `center`: মাঝখানে।
- `space-between`: প্রথম এবং শেষ আইটেম দুই কোণায় থাকবে, বাকিরা সমান দূরত্বে।
- `space-around`: সবার চারপাশে সমান জায়গা থাকবে।

### align-items (Aligning on Cross Axis)
- `stretch` (Default): পুরো হাইট দখল করবে।
- `center`: মাঝখানে।
- `flex-end`: নিচে।

## ৪. Child (Items) Properties

### flex-grow
কোনো আইটেম ফাঁকা জায়গা কতটুকু দখল করবে। ডিফল্ট মান `0`।
```css
.item-1 { flex-grow: 1; }
.item-2 { flex-grow: 2; } /* এটি আইটেম ১ এর দ্বিগুণ জায়গা নিবে */
```

### flex-shrink
স্ক্রিন ছোট হলে কোনো আইটেম কতটুকু ছোট হবে। ডিফল্ট মান `1`।

### flex-basis
আইটেমটির প্রাথমিক সাইজ কত হবে (উইডথ বা হাইট নির্ধারণের আগে)।

**Short-hand Property:** `flex: grow shrink basis;` (যেমন: `flex: 1 1 200px;`)

## ৫. Advanced Flexbox: Center Anything
যেকোনো কিছু একদম মাঝখানে (Horizontal + Vertical) আনা এখন এক মিনিটের কাজ।

```css
.parent {
  display: flex;
  justify-content: center; /* Horizontal center */
  align-items: center;     /* Vertical center */
  height: 100vh;           /* পুরো স্ক্রিন জুড়লে ভালো বোঝা যায় */
}
```

## ৬. Flexbox Performance and Reflow
Flexbox পারফরম্যান্সে অনেক ভালো, কিন্তু খুব বেশি নেস্টেড ফ্লেক্স (Flex inside Flex inside Flex...) অনেক সময় ব্রাউজারে রেন্ডারিং স্লো করে দিতে পারে। বিশেষ করে যখন হাজার হাজার এলিমেন্ট থাকে। FAANG লেভেলে আমরা সাধারণত ২-৩ লেভেলের বেশি নেস্টিং এড়িয়ে চলি।

## সারাংশ (Summary)
১. সব সময় মনে রাখবেন কোনটি **Container** আর কোনটি **Item**।
২. **Main Axis** এবং **Cross Axis** এর ধারণা পরিষ্কার রাখুন।
৩. `justify-content` মেইন এক্সিসে এবং `align-items` ক্রস এক্সিসে কাজ করে।
৪. **Short-hand `flex`** প্রপার্টি ব্যবহার করার অভ্যাস করুন।

পরবর্তী পাঠে আমরা **CSS Grid** নিয়ে আলোচনা করবো যা আরও জটিল লেআউট তৈরিতে সাহায্য করে।
