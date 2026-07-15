# FAANG Level HTML5 Mastery: Accessibility (a11y) Deep Dive

## ভূমিকা (Introduction)
ওয়েব এক্সেসিবিলিটি বা **a11y** (A + 11 characters + Y) মানে হলো এমনভাবে ওয়েবসাইট তৈরি করা যাতে সবাই, বিশেষ করে শারীরিক প্রতিবন্ধকতা সম্পন্ন ব্যক্তিরাও আপনার ওয়েবসাইটটি সহজে ব্যবহার করতে পারেন। FAANG কোম্পানিগুলোতে (যেমন Apple বা Google) এক্সেসিবিলিটি একটি অত্যন্ত উচ্চমানের প্রয়োজনীয়তা। যদি আপনার অ্যাপ এক্সেসিবল না হয়, তবে বড় বড় কোম্পানিতে আপনার কোড রিজেক্ট হতে পারে।

## ১. কেন Accessibility গুরুত্বপূর্ণ?
- **Inclusivity:** এটি সবার জন্য সমান সুযোগ তৈরি করে।
- **Legal Compliance:** অনেক দেশে (যেমন USA তে ADA) ওয়েবসাইট এক্সেসিবল না হলে আইনি ব্যবস্থার সম্মুখীন হতে হয়।
- **SEO Benefits:** এক্সেসিবল কোড সাধারণত সার্চ ইঞ্জিনের কাছেও বেশি পরিষ্কার হয়।

## ২. ARIA (Accessible Rich Internet Applications)
যখন সাধারণ HTML ট্যাগগুলো যথেষ্ট হয় না, তখন আমরা **ARIA Roles and Attributes** ব্যবহার করি।

### ARIA Roles
রোলস ব্রাউজারকে বলে দেয় একটি এলিমেন্ট আসলে কি কাজ করে।
```html
<div role="button" onclick="submitForm()" tabindex="0">Submit</div>
```
*ব্যাখ্যা:* এখানে একটি `div` কে বাটনের মতো কাজ করানো হচ্ছে। `role="button"` স্ক্রিন রিডারকে বলবে এটি একটি বাটন। `tabindex="0"` এটি নিশ্চিত করে যে কীবোর্ড ব্যবহারকারীরাও ট্যাব কী চেপে এখানে পৌঁছাতে পারবেন।

### ARIA Attributes (aria-label, aria-hidden, aria-expanded)
```html
<!-- aria-label: যখন বাটনে কোন টেক্সট থাকে না (যেমন আইকন বাটন) -->
<button aria-label="Close Modal">X</button>

<!-- aria-hidden: ভিজ্যুয়াল এলিমেন্ট যা স্ক্রিন রিডারের দরকার নেই -->
<div aria-hidden="true">
  <i class="fas fa-decorative-icon"></i>
</div>

<!-- aria-expanded: যখন ড্রপডাউন ওপেন বা ক্লোজ থাকে -->
<button aria-expanded="false" aria-controls="dropdown-menu">Menu</button>
<ul id="dropdown-menu" hidden>
  <li>Home</li>
  <li>Profile</li>
</ul>
```

## ৩. Semantic vs ARIA
সব সময় মনে রাখবেন: **"The best ARIA is no ARIA."** অর্থাৎ, যদি আপনি সাধারণ `<button>` ট্যাগ ব্যবহার করে কাজ করতে পারেন, তবে `<div role="button">` ব্যবহার করবেন না।

**ভুল পদ্ধতি:**
```html
<div onclick="handleClick()">Click Me</div>
```
*সমস্যা:* এটি কীবোর্ড দিয়ে কাজ করবে না এবং স্ক্রিন রিডার বুঝবে না এটি একটি বাটন।

**সঠিক পদ্ধতি:**
```html
<button type="button">Click Me</button>
```

## ৪. Focus Management
FAANG লেভেল অ্যাপ্লিকেশনে ফোকাস ম্যানেজমেন্ট খুবই গুরুত্বপূর্ণ। ইউজার যখন একটি মডেল (Modal) ওপেন করে, তখন ফোকাস সেই মডেলের ভেতর থাকতে হবে।

```javascript
// একটি মডেল ওপেন হলে ফোকাস প্রথম ইনপুট ফিল্ডে নিয়ে যাওয়া
const openModal = () => {
  const modal = document.getElementById('myModal');
  modal.style.display = 'block';
  const firstInput = modal.querySelector('input');
  firstInput.focus();
}
```

## ৫. Color Contrast and Text Size
- **Contrast Ratio:** টেক্সট এবং ব্যাকগ্রাউন্ডের মধ্যে অন্তত ৪.৫:১ রেশিও থাকতে হবে (WCAG AA standard)।
- **Zooming:** ইউজার যদি ২০০% জুম করে, তাও যেন আপনার ওয়েবসাইট ভেঙে না যায়।

## ৬. ALT Text for Images
ছবি কেন ব্যবহার করা হয়েছে তা স্ক্রিন রিডারকে বোঝানোর জন্য `alt` এট্রিবিউট ব্যবহার করা বাধ্যতামূলক।

```html
<!-- বর্ণনামূলক ALT টেক্সট -->
<img src="user-profile.jpg" alt="A smiling woman with glasses wearing a professional blazer.">

<!-- ডেকোরেটিভ ইমেজ (যা কোনো তথ্য দেয় না) -->
<img src="border-line.png" alt="">
```
*নোট:* ডেকোরেটিভ ইমেজের ক্ষেত্রে `alt=""` (খালি) রাখা হয় যাতে স্ক্রিন রিডার এটি এড়িয়ে যায়।

## সারাংশ (Summary)
১. সব সময় Semantic HTML প্রথম পছন্দ হিসেবে রাখুন।
২. কীবোর্ড নেভিগেশন (Tab, Enter, Space) নিশ্চিত করুন।
৩. ARIA ব্যবহার করে কাস্টম কম্পোনেন্টগুলোকে এক্সেসিবল করুন।
৪. ছবির জন্য অর্থবহ `alt` টেক্সট লিখুন।

পরবর্তী পাঠে আমরা **HTML5 Canvas and Media** নিয়ে আলোচনা করবো।
