# 📦 React Props: The Data Pipeline

React কম্পোনেন্টগুলো একা একা কোনো কাজ করতে পারে না, তাদের বাইরের পৃথিবীর সাথে যোগাযোগের জন্য একটি মাধ্যমের প্রয়োজন হয়। **Props** (Properties এর সংক্ষিপ্ত রূপ) হলো সেই মাধ্যম।

Props কে আপনি একটি সাধারণ ফাংশনের **আর্গুমেন্ট (Argument)** এর সাথে তুলনা করতে পারেন।

---

## ১. Props এর মূল বৈশিষ্ট্য

1. **Read-Only (Immutable):** চাইল্ড কম্পোনেন্ট কখনোই তার রিসিভ করা প্রপসকে সরাসরি পরিবর্তন বা মডিফাই করতে পারে না। React এর নিয়ম হলো, প্রপস হলো পিওর (Pure)।
2. **One-Way Data Flow:** প্রপস সবসময় উপর থেকে নিচে (Parent থেকে Child) প্রবাহিত হয়। চাইল্ড থেকে প্যারেন্টে সরাসরি প্রপস পাঠানো যায় না (তবে ফাংশন পাস করে এই সমস্যার সমাধান করা হয়)।

```tsx
// প্যারেন্ট কম্পোনেন্ট
<Profile name="Alex" age={25} isPremium={true} />

// চাইল্ড কম্পোনেন্ট
const Profile = (props) => {
    // ❌ Error: props.name = "John"; (Read-only)
    return <h1>{props.name}</h1>;
}
```

---

## ২. Destructuring Props (FAANG Standard)

`props.name`, `props.age` বারবার লেখা বিরক্তিকর এবং কোড বড় করে তোলে। মডার্ন ডেভেলপমেন্টে ফাংশনের প্যারামিটারেই ES6 ডেস্ট্রাকচারিং ব্যবহার করা হয়। এর সাথে ডিফল্ট ভ্যালুও (Default Values) দেওয়া যায়।

```tsx
// Destructuring with default value
const Profile = ({ name, age, isPremium = false }) => {
    return <h1>{name} is {age} years old.</h1>;
}
```

---

## ৩. Callback Props (Lifting State Up)

যেহেতু ডেটা নিচ থেকে উপরে যায় না, তাই চাইল্ড কম্পোনেন্টে যদি কোনো ইভেন্ট ঘটে (যেমন বাটন ক্লিক), তবে প্যারেন্টকে তা জানানোর জন্য প্যারেন্ট একটি ফাংশন প্রপস হিসেবে চাইল্ডকে দিয়ে দেয়। ચাইল্ড কাজ শেষে সেই ফাংশনটি কল করে প্যারেন্টকে আপডেট জানায়। এই মেকানিজমকেই **Lifting State Up** বলা হয়।

```tsx
const Parent = () => {
    const handleChildClick = (dataFromChild) => {
        console.log(dataFromChild); // "Button was clicked"
    }
    return <Child onUserAction={handleChildClick} />
}

const Child = ({ onUserAction }) => {
    return <button onClick={() => onUserAction("Button was clicked")}>Click Me</button>
}
```

---

## ৪. The `children` Prop (Composition)

React এর অন্যতম পাওয়ারফুল প্যাটার্ন হলো **Component Composition**। আপনি যখন কোনো কম্পোনেন্টের ওপেনিং এবং ক্লোজিং ট্যাগের মাঝখানে কিছু লিখেন, React সেগুলোকে স্বয়ংক্রিয়ভাবে `children` নামক একটি স্পেশাল প্রপে ঢুকিয়ে দেয়।

এটি লেআউট (Layout), কার্ড (Card), বা মোডাল (Modal) কম্পোনেন্ট তৈরিতে প্রচুর ব্যবহৃত হয়।

```tsx
// Card Component
const Card = ({ children }) => {
    return <div className="shadow-lg p-5 rounded">{children}</div>;
}

// ব্যবহার
<Card>
    <h2>Title Here</h2>
    <p>Content goes here...</p>
</Card>
```

---

## 🚫 ৫. Prop Drilling (The Nightmare)

যখন আপনার কম্পোনেন্ট ট্রি (Tree) অনেক বড় হয়ে যায়, তখন একটি সমস্যা দেখা দেয়। 

ধরি, আপনার কাছে একটি ডেটা আছে `App` (Parent) কম্পোনেন্টে, আর সেই ডেটাটি দরকার `Button` (Great-Grandchild) কম্পোনেন্টে।
মাঝখানে `Navbar` এবং `UserMenu` নামে দুটি লেয়ার আছে।

`App` ➡️ `Navbar` ➡️ `UserMenu` ➡️ `Button`

যেহেতু প্রপস সরাসরি লাফ দিয়ে যেতে পারে না, তাই আপনাকে ওই ডেটাটি `Navbar` এবং `UserMenu` এর ভেতর দিয়ে পাস করতে হবে, যদিও তাদের ওই ডেটার কোনো দরকার নেই! এই অহেতুক প্রপস পাস করাকেই **Prop Drilling** বলা হয়।

**সমাধান কী?**
Prop Drilling থেকে বাঁচার জন্য React এ **Context API** (যা আমরা পরে শিখব) অথবা থার্ড-পার্টি স্টেট ম্যানেজমেন্ট টুল (যেমন Redux, Zustand) ব্যবহার করা হয়।
