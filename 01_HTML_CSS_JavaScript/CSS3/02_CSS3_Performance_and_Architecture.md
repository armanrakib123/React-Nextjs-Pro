# FAANG Level CSS3 Mastery: Performance & Architecture

## ভূমিকা (Introduction)
যখন আপনি লক্ষ লক্ষ ইউজারের জন্য একটি অ্যাপ তৈরি করবেন, তখন CSS এর পারফরম্যান্স অনেক গুরুত্বপূর্ণ হয়ে দাঁড়ায়। বড় বড় প্রজেক্টে CSS কিভাবে ম্যানেজ করা হয় এবং ব্রাউজার কিভাবে সেই স্টাইলগুলো রেন্ডার করে, তা নিয়ে আজ আমরা আলোচনা করবো।

## ১. Browser Rendering Pipeline (How CSS works)
ব্রাউজার যখন একটি পেজ রেন্ডার করে, তখন সেটি কয়েকটি ধাপ পার করে:
1. **DOM Construction:** HTML থেকে DOM ট্রি তৈরি।
2. **CSSOM Construction:** CSS থেকে CSS Object Model তৈরি।
3. **Render Tree:** DOM এবং CSSOM মিলে রেন্ডার ট্রি তৈরি।
4. **Layout:** প্রতিটি এলিমেন্ট কোথায় বসবে তা হিসাব করা (Reflow)।
5. **Paint:** পিক্সেলগুলো স্ক্রিনে আঁকা (Repaint)।
6. **Composite:** লেয়ারগুলোকে একসাথে সাজানো।

**FAANG Standard Tip:** সব সময় চেষ্টা করবেন **Layout** এবং **Paint** ধাপগুলো এড়িয়ে সরাসরি **Composite** ধাপে কাজ করতে। এর জন্য `transform` এবং `opacity` ব্যবহার করা সেরা উপায়।

```css
/* খারাপ পারফরম্যান্স (Layout trigger করে) */
.box:hover {
  left: 100px;
}

/* ভালো পারফরম্যান্স (Composite trigger করে) */
.box:hover {
  transform: translateX(100px);
}
```

## ২. BEM Methodology (Block Element Modifier)
বড় প্রজেক্টে CSS ক্লাস নেম ম্যানেজ করার জন্য BEM একটি জনপ্রিয় মেথড। এটি কোডকে পরিষ্কার এবং মডিউলার রাখে।

- **Block:** একটি স্বাধীন কম্পোনেন্ট (যেমন: `card`)
- **Element:** ব্লকের ভেতরের অংশ (যেমন: `card__title`)
- **Modifier:** ব্লকের ভেরিয়েশন (যেমন: `card--featured`)

```html
<div class="card card--featured">
  <h2 class="card__title">Pro Member</h2>
  <button class="card__button">Join Now</button>
</div>
```

## ৩. CSS Architecture Patterns
বড় কোডবেস সাজানোর জন্য কয়েকটি জনপ্রিয় প্যাটার্ন আছে:
- **7-1 Pattern:** ৭টি আলাদা ফোল্ডারে CSS ফাইলগুলো রাখা (Sass এ বেশি ব্যবহৃত হয়)।
- **SMACSS:** Scalable and Modular Architecture for CSS.
- **Utility-First:** যেমন Tailwind CSS।

## ৪. CSS Specificity and Refactoring
বড় প্রজেক্টে অনেক সময় অপ্রয়োজনীয় CSS বা **Dead Code** জমা হয়। এগুলো রিমুভ করার জন্য Chrome DevTools এর **Coverage** ট্যাব ব্যবহার করা যায়।

**Refactoring Rule:**
- ক্লাস নেম জেনেরিক রাখবেন না (যেমন: `.btn` এর বদলে `.header-action-btn`)।
- নেস্টিং (Nesting) ৩ লেভেলের বেশি করবেন না।

## ৫. Modern CSS Selectors for Productivity
```css
/* :is() selector: কোড ছোট করতে সাহায্য করে */
:is(header, footer, aside) a:hover {
  color: red;
}

/* :has() selector: প্যারেন্টকে সিলেক্ট করা (খুবই পাওয়ারফুল) */
.card:has(.card__image) {
  padding: 0;
}

/* :where() selector: জিরো স্পেসিফিসিটি (Zero Specificity) */
:where(section) p {
  margin-top: 10px;
}
```

## সারাংশ (Summary)
১. পারফরম্যান্সের জন্য `left`/`top` এর বদলে `transform` ব্যবহার করুন।
২. মডিউলার কোডের জন্য **BEM** ফলো করুন।
৩. অপ্রয়োজনীয় CSS ক্লিন করার জন্য **Coverage** টুল ব্যবহার করুন।
৪. আধুনিক সিলেক্টর যেমন `:is()` এবং `:has()` এর ব্যবহার শিখুন।

পরবর্তী পাঠে আমরা **Flexbox** এর গভীরে প্রবেশ করবো।
