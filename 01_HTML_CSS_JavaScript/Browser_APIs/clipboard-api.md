# 📋 The Async Clipboard API

আগেকার দিনে ওয়েব পেজ থেকে কোনো টেক্সট ক্লিপবোর্ডে কপি করার জন্য একটি ডামি ইনপুট ফিল্ড বানিয়ে `document.execCommand('copy')` ব্যবহার করতে হতো। এটি ছিল একটি হ্যাক (Hack) এবং সিঙ্ক্রোনাস প্রসেস।

মডার্ন ওয়েবে এর জন্য **Clipboard API** (`navigator.clipboard`) আনা হয়েছে। এটি পুরোপুরি অ্যাসিনক্রোনাস (Promise-based) এবং অত্যন্ত নিরাপদ।

---

## ১. কীভাবে কাজ করে?

Clipboard API এর দুটি প্রধান মেথড রয়েছে:
- **`writeText(text)`:** ক্লিপবোর্ডে টেক্সট কপি করে।
- **`readText()`:** ক্লিপবোর্ড থেকে টেক্সট পড়ে (পেস্ট করে)।

যেহেতু এগুলো Promise রিটার্ন করে, তাই `async/await` ব্যবহার করা সবচেয়ে ভালো উপায়।

---

## ২. 🔒 Security & Privacy (FAANG Standard)

ব্রাউজারগুলো ইউজারের প্রাইভেসি নিয়ে খুব কনসার্ন। তাই Clipboard API এর কিছু কড়াকড়ি নিয়ম আছে:

1. **Secure Context Only:** এই API টি শুধুমাত্র `HTTPS` ওয়েবসাইটে অথবা লোকালহোস্টে (`localhost`) কাজ করবে। সাধারণ `HTTP` তে `navigator.clipboard` undefined দেখাবে।
2. **User Interaction Required:** আপনি পেজ লোড হওয়ার সাথে সাথেই জাভাস্ক্রিপ্ট দিয়ে ইউজারের ক্লিপবোর্ডে কিছু কপি করে দিতে পারবেন না। এটি শুধুমাত্র ইউজারের কোনো সরাসরি ইন্টারঅ্যাকশনের (যেমন বাটনে ক্লিক করা) মাধ্যমেই ট্রিগার হতে হবে।
3. **Permissions API:** ক্লিপবোর্ড থেকে কিছু পড়ার (`readText`) আগে ব্রাউজার ইউজারের কাছে একটি পপ-আপ দেখিয়ে পারমিশন চাইবে। ইউজার "Allow" করলেই কেবল ডেটা পড়া যাবে।

---

## ৩. Fallback Strategy (লিগ্যাসি সাপোর্ট)

খুব রেয়ার কেইসে (যেমন খুব পুরোনো ব্রাউজারে) Clipboard API সাপোর্ট নাও করতে পারে। একজন ভালো ইঞ্জিনিয়ার হিসেবে আপনার কোডে সবসময় একটি "ফেইল-সেফ" (Fail-safe) লজিক থাকা উচিত।

```javascript
if (navigator.clipboard) {
    // Modern way
    await navigator.clipboard.writeText(text);
} else {
    // Legacy fallback (document.execCommand)
    // Create temp textarea, select text, execCommand('copy'), then remove textarea.
}
```
