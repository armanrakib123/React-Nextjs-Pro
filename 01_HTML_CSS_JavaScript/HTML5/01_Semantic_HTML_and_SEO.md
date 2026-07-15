# FAANG Level HTML5 Mastery: Semantic HTML & SEO

## ভূমিকা (Introduction)
স্বাগতম FAANG লেভেল Fullstack Engineering কোর্সের প্রথম মডিউলে! HTML5 শুধুমাত্র ওয়েবপেজের স্ট্রাকচার তৈরি করার জন্যই নয়, বরং একটি স্কেলেবল, এক্সেসিবল এবং SEO ফ্রেন্ডলি অ্যাপ্লিকেশন তৈরি করার মূল ভিত্তি। FAANG (Facebook, Amazon, Apple, Netflix, Google) এর মত কোম্পানিতে ইন্টারভিউ এবং প্রজেক্টে HTML এর সঠিক ব্যবহার (Semantic markup) অত্যন্ত গুরুত্বের সাথে দেখা হয়।

## ১. Semantic HTML কি এবং কেন এটি FAANG এ এত গুরুত্বপূর্ণ?
Semantic HTML বলতে বোঝায় HTML ট্যাগগুলোর এমন ব্যবহার যা ব্রাউজার এবং ডেভেলপার উভয়কেই ট্যাগের ভেতরের কন্টেন্ট সম্পর্কে একটি স্পষ্ট ধারণা দেয়।

**কেন এটি গুরুত্বপূর্ণ:**
1. **SEO (Search Engine Optimization):** Google এর ক্রলারগুলো Semantic ট্যাগ (যেমন `<article>`, `<header>`, `<footer>`) দেখে পেজের কন্টেন্ট বুঝতে পারে এবং সঠিকভাবে র‍্যাংক করে।
2. **Accessibility (a11y):** স্ক্রিন রিডার (Screen Readers) যারা চোখে দেখতে পান না তাদের জন্য Semantic ট্যাগগুলো ব্যবহার করে কন্টেন্ট পড়ে শোনায়।
3. **Maintainability:** বড় কোডবেসে (যা FAANG কোম্পানিতে থাকে) `<div>` এর সাগরের (Div Soup) চেয়ে `<nav>`, `<main>`, `<section>` পড়া এবং বোঝা অনেক সহজ।

### Code Example: Non-Semantic vs Semantic

**ভুল পদ্ধতি (Non-Semantic - Div Soup):**
```html
<div class="header">
    <div class="nav">
        <ul>
            <li>Home</li>
            <li>About</li>
        </ul>
    </div>
</div>
<div class="content">
    <div class="article">
        <h1>Understanding DOM</h1>
        <p>DOM is...</p>
    </div>
</div>
<div class="footer">
    <p>Copyright 2026</p>
</div>
```
*ব্যাখ্যা:* এখানে সবকিছু `<div>` দিয়ে তৈরি করা হয়েছে। ব্রাউজার বা স্ক্রিন রিডার বুঝতে পারবে না কোনটা হেডার, কোনটা মূল কন্টেন্ট আর কোনটা ফুটার।

**সঠিক পদ্ধতি (FAANG Standard Semantic HTML):**
```html
<header>
    <nav aria-label="Main Navigation">
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
        </ul>
    </nav>
</header>

<main>
    <article>
        <header>
            <h1>Understanding DOM</h1>
            <time datetime="2026-05-11">May 11, 2026</time>
        </header>
        <p>DOM is Document Object Model...</p>
    </article>
</main>

<footer>
    <p>&copy; 2026 FAANG Engineer</p>
</footer>
```
*লাইন-বাই-লাইন ব্যাখ্যা:*
- `<header>`: পেজের বা সেকশনের হেডার অংশ নির্দেশ করে।
- `<nav>`: নেভিগেশন লিংকগুলোর জন্য। `aria-label` স্ক্রিন রিডারদের বলে দেয় যে এটি Main Navigation।
- `<main>`: পেজের প্রধান কন্টেন্ট। একটি পেজে একটিই `<main>` ট্যাগ থাকা উচিত।
- `<article>`: সম্পূর্ণ স্বাধীন একটি কন্টেন্ট যা নিজে নিজেই অর্থবহ (যেমন একটি ব্লগ পোস্ট)।
- `<time>`: সময় বা তারিখ বোঝাতে ব্যবহৃত হয়, যা মেশিন রিডেবল (`datetime` এট্রিবিউট)।
- `<footer>`: পেজের ফুটার অংশ।

## ২. Advanced SEO Techniques with HTML5
FAANG লেভেল প্রজেক্টে শুধুমাত্র ট্যাগ ব্যবহার করলেই হয় না, কিছু মেটা ডেটা এবং স্ট্রাকচারাল ডেটা ব্যবহার করতে হয়।

### Meta Tags for SEO and Social Sharing
```html
<head>
    <!-- Primary Meta Tags -->
    <title>FAANG Fullstack Roadmap | Master Web Development</title>
    <meta name="description" content="Master fullstack engineering with our deep dive roadmap covering React, NextJS, Node, and System Design.">
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://faang-engineer.com/">
    <meta property="og:title" content="FAANG Fullstack Roadmap">
    <meta property="og:description" content="Master fullstack engineering with our deep dive roadmap.">
    <meta property="og:image" content="https://faang-engineer.com/meta-image.png">

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="https://faang-engineer.com/">
    <meta property="twitter:title" content="FAANG Fullstack Roadmap">
    <meta property="twitter:description" content="Master fullstack engineering with our deep dive roadmap.">
    <meta property="twitter:image" content="https://faang-engineer.com/meta-image.png">
</head>
```
*ব্যাখ্যা:*
- `title` এবং `description`: গুগল সার্চে আপনার পেজ কিভাবে দেখাবে তা নিয়ন্ত্রণ করে।
- `og:` ট্যাগ: ফেসবুক বা লিঙ্কডইনে লিঙ্ক শেয়ার করলে পেজটি কেমন দেখাবে তা নির্ধারণ করে।
- `twitter:` ট্যাগ: টুইটারে শেয়ারিং এর জন্য।

## ৩. JSON-LD (Structured Data)
গুগল সার্চে "Rich Snippets" (যেমন স্টার রেটিং বা রেসিপি কার্ড) দেখানোর জন্য JSON-LD ব্যবহার করা হয়।

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Fullstack FAANG Engineer Mastery",
  "description": "Comprehensive roadmap to become a high-level fullstack engineer.",
  "provider": {
    "@type": "Organization",
    "name": "FAANG Academy",
    "sameAs": "https://faang-academy.com"
  }
}
</script>
```
এটি গুগলকে পেজের কন্টেন্ট সম্পর্কে টেকনিক্যাল ডেটা প্রদান করে।

## সারাংশ (Summary)
১. সব সময় Semantic ট্যাগ ব্যবহার করবেন।
২. SEO এর জন্য সঠিক Meta Tags নিশ্চিত করবেন।
৩. Accessibility এর জন্য `aria-label` এবং সঠিক হেয়ারার্কি (`h1` থেকে `h6`) মেনে চলবেন।

পরবর্তী পাঠে আমরা **Accessibility (a11y)** নিয়ে বিস্তারিত জানবো।
