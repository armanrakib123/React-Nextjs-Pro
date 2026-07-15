# FAANG Level CSS3 Mastery: Responsive Design Principles

## ভূমিকা (Introduction)
বর্তমানে ইউজাররা শুধুমাত্র ডেস্কটপ থেকে আপনার ওয়েবসাইট ব্যবহার করে না। মোবাইল, ট্যাবলেট, ল্যাপটপ এমনকি বড় টিভি থেকেও তারা সাইটটি ভিজিট করতে পারে। **Responsive Design** এর মানে হলো আপনার ডিজাইন স্ক্রিন সাইজ অনুযায়ী নিজেকে মানিয়ে নিবে। FAANG কোম্পানিতে যখন কোনো প্রোডাক্ট রিলিজ করা হয়, তখন সেটি সব ধরণের ডিভাইসে নিখুঁতভাবে কাজ করতে হয়।

## ১. Viewport Meta Tag
রেসপন্সিভ ডিজাইনের প্রথম শর্ত হলো ব্রাউজারকে জানানো যে পেজটি ডিভাইসের উইডথ অনুযায়ী স্কেল হবে। এর জন্য HTML এ এই মেটা ট্যাগটি থাকা বাধ্যতামূলক।

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

## ২. Mobile-First Approach
আগে মানুষ ডেস্কটপের জন্য ডিজাইন করতো এবং পরে মোবাইলের জন্য ঠিক করতো। আধুনিক পদ্ধতি হলো **Mobile-First**। অর্থাৎ, প্রথমে আপনি মোবাইলের জন্য স্টাইল লিখবেন, তারপর মিডিয়া কোয়েরি ব্যবহার করে ডেস্কটপের জন্য অ্যাডজাস্ট করবেন।

**সুবিধা:**
- মোবাইলে কোড কম লোড হয় (Performance)।
- ডিজাইনে ক্ল্যারিটি থাকে।

```css
/* মোবাইল স্টাইল (Default) */
.card { width: 100%; }

/* বড় স্ক্রিনের জন্য (Tablet/Desktop) */
@media (min-width: 768px) {
  .card { width: 50%; }
}
```

## ৩. Media Queries (Advanced)
মিডিয়া কোয়েরি হলো রেসপন্সিভনেসের প্রাণ। এটি ব্রাউজারকে বলে দেয় কোন সাইজে কোন স্টাইল অ্যাপ্লাই হবে।

### Breakpoints Selection
FAANG কোম্পানিগুলোতে সাধারণত জেনেরিক ব্রেকপয়েন্ট ব্যবহার করা হয়:
- `600px` (Mobile)
- `768px` (Tablet)
- `1024px` (Laptop)
- `1200px` (Large Desktop)

### Using Logical Operators
```css
/* শুধুমাত্র ৮০০পিএক্স থেকে ১২০০পিএক্স এর মধ্যে থাকলে */
@media (min-width: 800px) and (max-width: 1200px) {
  .sidebar { display: none; }
}

/* ডার্ক মোড সাপোর্ট চেক করা */
@media (prefers-color-scheme: dark) {
  body { background-color: #333; color: white; }
}
```

## ৪. Fluid Layouts vs Fixed Layouts
- **Fixed:** যেখানে পিক্সেল (`px`) ব্যবহার করে উইডথ দেওয়া হয়। এটি স্ক্রিন ছোট হলে ভেঙে যায়।
- **Fluid:** যেখানে পার্সেন্টেজ (`%`), `vw`, `rem` ব্যবহার করা হয়। এটি স্ক্রিনের সাথে ছোট-বড় হয়।

```css
.container {
  max-width: 1200px; /* ডেস্কটপে এর বেশি বড় হবে না */
  width: 90%;       /* মোবাইলে দুই পাশে ৫% গ্যাপ থাকবে */
  margin: 0 auto;
}
```

## ৫. Responsive Images and Typography
ইমেজ এবং টেক্সটও রেসপন্সিভ হওয়া জরুরি।

### Images:
```css
img {
  max-width: 100%;
  height: auto;
}
```

### Typography:
সব সময় `rem` ব্যবহার করুন যাতে ব্রাউজারের ফন্ট সাইজ চেঞ্জ করলে আপনার সাইটের ফন্টও চেঞ্জ হয় (Accessibility)।

```css
html { font-size: 16px; }
body { font-size: 1rem; } /* ১৬ পিক্সেল */
```

## ৬. Aspect Ratio (Modern CSS)
ভিডিও বা কার্ডের জন্য আসপেক্ট রেশিও বজায় রাখা এখন অনেক সহজ।

```css
.video-box {
  aspect-ratio: 16 / 9;
  width: 100%;
}
```

## সারাংশ (Summary)
১. সব সময় **Mobile-First** পদ্ধতি অনুসরণ করুন।
২. সঠিক **Viewport** ট্যাগ ব্যবহার নিশ্চিত করুন।
৩. পিক্সেলের বদলে রিলেটিভ ইউনিট (**rem, %, fr**) ব্যবহার করুন।
৪. **Media Queries** ব্যবহার করে বড় স্ক্রিনের লেআউট ঠিক করুন।

পরবর্তী পাঠে আমরা **CSS Animations** নিয়ে আলোচনা করবো যা আপনার সাইটকে অনেক বেশি ডাইনামিক করবে।
