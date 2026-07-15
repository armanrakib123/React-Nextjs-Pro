# 🌳 The Document Object Model (DOM) Manipulation

যখন কোনো ব্রাউজার একটি HTML ফাইল লোড করে, তখন সে এটিকে একটি অবজেক্টের ট্রি (Tree of Objects) তে রূপান্তর করে। এই ট্রি-টিকেই **DOM (Document Object Model)** বলা হয়। জাভাস্ক্রিপ্ট সরাসরি HTML বোঝে না, এটি এই DOM এর মাধ্যমে ওয়েব পেজের কন্টেন্ট, স্ট্রাকচার এবং স্টাইল পরিবর্তন করে।

React বা Vue-এর মতো ফ্রেমওয়ার্কগুলো ভেতরে ভেতরে এই DOM ম্যানিপুলেশনই করে (Virtual DOM এর মাধ্যমে)। একজন সলিড ইঞ্জিনিয়ার হতে হলে নেটিভ (Vanilla) DOM ম্যানিপুলেশন জানা অপরিহার্য।

---

## ১. DOM Selecting (এলিমেন্ট খুঁজে বের করা)

জাভাস্ক্রিপ্ট দিয়ে পেজের কোনো কিছু পরিবর্তন করতে হলে আগে তাকে সিলেক্ট করতে হবে।

### মডার্ন পদ্ধতি: `querySelector` এবং `querySelectorAll`
আগে `getElementById` বা `getElementsByClassName` প্রচুর ব্যবহৃত হতো। কিন্তু বর্তমানে FAANG স্ট্যান্ডার্ড হলো CSS সিলেক্টর ইঞ্জিন ব্যবহার করা।

- **`document.querySelector('selector')`**: এটি CSS সিলেক্টরের মতো কাজ করে এবং পুরো ডকুমেন্ট খুঁজে **প্রথম** যে এলিমেন্টটির সাথে মিল পাবে, সেটি রিটার্ন করবে।
  ```javascript
  const btn = document.querySelector('#submit-btn'); // ID সিলেক্ট
  const card = document.querySelector('.product-card'); // Class সিলেক্ট
  const firstInput = document.querySelector('input[type="text"]'); // Attribute সিলেক্ট
  ```

- **`document.querySelectorAll('selector')`**: এটি ম্যাচ করা **সবগুলো** এলিমেন্টের একটি `NodeList` রিটার্ন করে। `NodeList` এর বড় সুবিধা হলো আপনি সরাসরি এর ওপর `.forEach()` লুপ চালাতে পারেন।
  ```javascript
  const allButtons = document.querySelectorAll('.btn');
  allButtons.forEach(button => button.style.color = 'blue');
  ```

---

## ২. DOM Modifying (এলিমেন্ট পরিবর্তন করা)

### ২.১ Text and HTML
- **`textContent`**: এটি একটি এলিমেন্টের ভেতরের শুধুমাত্র টেক্সট পরিবর্তন করে। এটি সিকিউর এবং পারফরম্যান্সে ভালো।
- **`innerHTML`**: এটি টেক্সটের পাশাপাশি HTML ট্যাগকেও রেন্ডার করে।
  
> [!WARNING]
> **Security Risk:** ইউজারের ইনপুট (যেমন কমেন্ট বা সার্চ কোয়েরি) সরাসরি `innerHTML` এ বসালে **XSS (Cross-Site Scripting)** অ্যাটাক হতে পারে। হ্যাকাররা ইনপুটে ক্ষতিকর জাভাস্ক্রিপ্ট কোড ঢুকিয়ে দিতে পারে যা ব্রাউজারে এক্সিকিউট হয়ে যাবে।

### ২.২ Classes and Attributes
ক্লাস ম্যানিপুলেশনের জন্য `classList` API হলো বেস্ট প্র্যাকটিস।
```javascript
const box = document.querySelector('.box');
box.classList.add('visible'); // ক্লাস যুক্ত করে
box.classList.remove('hidden'); // ক্লাস মুছে দেয়
box.classList.toggle('active'); // থাকলে মুছে দেয়, না থাকলে যুক্ত করে
```

অ্যাট্রিবিউট পরিবর্তন করার জন্য:
```javascript
const img = document.querySelector('img');
img.setAttribute('src', 'new-image.jpg');
const currentSrc = img.getAttribute('src');
```

---

## ৩. DOM Creating & Appending (নতুন এলিমেন্ট তৈরি করা)

মেমোরিতে একটি নতুন HTML এলিমেন্ট তৈরি করে তারপর তাকে পেজে যুক্ত করা যায়।

```javascript
// ১. মেমোরিতে এলিমেন্ট তৈরি (পেজে এখনো দেখাবে না)
const newHeading = document.createElement('h2');
newHeading.textContent = 'Hello World';
newHeading.classList.add('title');

// ২. পেজের নির্দিষ্ট প্যারেন্টের ভেতরে যুক্ত করা
const section = document.querySelector('.content');
section.appendChild(newHeading); // সবার শেষে যুক্ত করবে
```

### ⚡ High Performance DOM Insertion (`insertAdjacentHTML`)
যদি আপনি একটি স্ট্রিং HTML কে সরাসরি DOM এ যুক্ত করতে চান, তবে `innerHTML += '...'` ব্যবহার করবেন না, কারণ এটি পুরো প্যারেন্টকে রি-পার্স করে। এর বদলে `insertAdjacentHTML` ব্যবহার করুন।
```javascript
section.insertAdjacentHTML('beforeend', '<p>Fast rendering text</p>');
```

---

## ৪. DOM Traversing (DOM ট্রি ধরে চলাচল)

অনেক সময় আমরা সরাসরি এলিমেন্ট সিলেক্ট না করে, একটি এলিমেন্ট থেকে তার আশেপাশের এলিমেন্টে (Parent, Child, Sibling) যাই।

- **Parent:** `element.parentElement`
- **Children:** `element.children` (রিটার্ন করে HTMLCollection)
- **Siblings:** `element.nextElementSibling`, `element.previousElementSibling`

### 💡 The Powerful `closest()` Method
এটি ইভেন্ট ডেলিগেশন (যা আমরা পরের মডিউলে শিখব) এর জন্য জাদুর মতো কাজ করে। এটি নির্দিষ্ট এলিমেন্ট থেকে শুরু করে উপরের দিকে (Parent এর দিকে) খুঁজতে থাকে, যতক্ষণ না নির্দিষ্ট CSS সিলেক্টর পায়।

```javascript
const span = document.querySelector('.icon');
// span এর প্যারেন্টদের মধ্যে যেটির ক্লাস 'card', তাকে খুঁজে বের করবে
const parentCard = span.closest('.card'); 
```

## সারসংক্ষেপ
- সিলেক্ট করার জন্য `querySelector` ব্যবহার করুন।
- সিকিউরিটির জন্য `innerHTML` এড়িয়ে `textContent` ব্যবহার করুন।
- ক্লাস ম্যানেজ করতে `classList` ব্যবহার করুন।
- ভারী DOM অপারেশনের জন্য DocumentFragment অথবা `insertAdjacentHTML` ব্যবহার করুন।
