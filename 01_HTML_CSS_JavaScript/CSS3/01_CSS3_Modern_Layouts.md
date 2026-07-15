# FAANG Level CSS3 Mastery: Modern Layouts and Styling

## ভূমিকা (Introduction)
HTML যদি কঙ্কাল হয়, তবে CSS হলো সেই শরীরের গঠন এবং সৌন্দর্য। আধুনিক ওয়েব ডেভেলপমেন্টে শুধুমাত্র পেজ সাজানোই যথেষ্ট নয়; সেই স্টাইলগুলো হতে হবে স্কেলেবল, পারফরম্যান্ট এবং মেনটেইনেবল। FAANG কোম্পানিগুলোতে CSS-in-JS বা TailwindCSS ব্যবহার করা হলেও, ভ্যানিলা CSS3 এর গভীর জ্ঞান থাকা অপরিহার্য।

## ১. CSS Box Model (The Foundation)
বক্স মডেল হলো CSS এর সবচেয়ে গুরুত্বপূর্ণ কনসেপ্ট। আপনি যাই স্টাইল করুন না কেন, তা একটি বক্সের ভেতরে থাকে।

### Components of Box Model:
1. **Content:** আসল টেক্সট বা ইমেজ।
2. **Padding:** কন্টেন্ট এবং বর্ডারের মাঝখানের ফাঁকা জায়গা।
3. **Border:** প্যাডিং এর চারপাশে থাকে।
4. **Margin:** বর্ডারের বাইরের ফাঁকা জায়গা যা অন্য এলিমেন্ট থেকে দূরত্ব বজায় রাখে।

**FAANG Standard Tip:** সব সময় `box-sizing: border-box;` ব্যবহার করবেন। এটি নিশ্চিত করে যে প্যাডিং এবং বর্ডার এলিমেন্টের মোট উইডথ (width) এর ভেতরেই থাকবে।

```css
* {
  box-sizing: border-box;
}

.box {
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}
```

## ২. CSS Specificity and Cascade
কখনো কি ভেবেছেন কেন আপনার লেখা CSS কাজ করছে না? এর কারণ হতে পারে **Specificity**।

**Specificity Hierarchy:**
1. Inline Styles (`style="..."`) - সর্বোচ্চ প্রায়োরিটি।
2. IDs (`#myID`)
3. Classes, Pseudo-classes, Attributes (`.myClass`)
4. Elements and Pseudo-elements (`h1`, `div`)

**Avoid `!important`:** FAANG লেভেলে `!important` ব্যবহার করা একটি বড় ভুল হিসেবে ধরা হয়। এটি কোড ডিবাগ করা অসম্ভব করে তোলে।

## ৩. Advanced CSS Units
পিক্সেল (`px`) এর বাইরেও অনেক আধুনিক ইউনিট আছে যা রেসপন্সিভ ডিজাইনে সাহায্য করে:
- **rem:** রুট এলিমেন্টের (সাধারণত `16px`) ওপর ভিত্তি করে সাইজ ঠিক করে।
- **em:** প্যারেন্ট এলিমেন্টের সাইজের ওপর ভিত্তি করে।
- **vw / vh:** ভিউপোর্ট উইডথ এবং হাইট (Viewport width/height)।
- **clamp():** এটি ডাইনামিকালি সাইজ কন্ট্রোল করার জন্য সেরা ফাংশন।

```css
h1 {
  /* ফ্রন্ট সাইজ মিনিমাম 2rem, আইডিয়াল 5vw, ম্যাক্সিমাম 8rem */
  font-size: clamp(2rem, 5vw, 8rem);
}
```

## ৪. CSS Custom Properties (Variables)
ভেরিয়েবল ব্যবহার করলে কোড অনেক বেশি মেনটেইনেবল হয়।

```css
:root {
  --primary-color: #1a73e8; /* Google Blue */
  --secondary-color: #ff9900; /* Amazon Orange */
  --spacing-unit: 8px;
}

.button {
  background-color: var(--primary-color);
  padding: calc(var(--spacing-unit) * 2);
}
```

## ৫. Pseudo-classes and Pseudo-elements
ইন্টারঅ্যাক্টিভ ডিজাইনের জন্য এগুলো অত্যন্ত শক্তিশালী টুল।

```css
/* Pseudo-class: এলিমেন্টের স্টেট অনুযায়ী স্টাইল */
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

/* Pseudo-element: এলিমেন্টের নির্দিষ্ট অংশ সাজানো */
.link::after {
  content: '';
  display: block;
  width: 100%;
  height: 2px;
  background: blue;
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.link:hover::after {
  transform: scaleX(1);
}
```

## সারাংশ (Summary)
১. সব সময় **Border-box** ব্যবহার করুন।
২. **Specificity** সম্পর্কে সচেতন থাকুন এবং **!important** এড়িয়ে চলুন।
৩. রেসপন্সিভনেসের জন্য **rem** এবং **clamp()** ব্যবহার করুন।
৪. থিমিং এর জন্য **CSS Variables** ব্যবহার করুন।

পরবর্তী পাঠে আমরা **Flexbox** নিয়ে বিস্তারিত আলোচনা করবো।
