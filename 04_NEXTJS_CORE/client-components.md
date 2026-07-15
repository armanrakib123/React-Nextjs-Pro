# 💻 Client Components

Server Components চমৎকার হলেও, একটি ইন্টারঅ্যাক্টিভ ওয়েব অ্যাপ্লিকেশনে ইউজারের ক্লিক, টাইপিং বা অ্যানিমেশন হ্যান্ডেল করার জন্য ক্লায়েন্ট কম্পোনেন্ট অপরিহার্য।

## ১. Client Component কীভাবে তৈরি করবেন?
Next.js App Router এ কোনো কম্পোনেন্টকে ক্লায়েন্ট কম্পোনেন্ট বানাতে হলে ফাইলের একদম উপরে (সব ইমপোর্টের আগে) `'use client';` ডিরেক্টিভ লিখতে হয়।

```tsx
'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

## ২. একটি কমন ভুল (The RSC Interleaving Error)
FAANG ইন্টারভিউতে এই প্যাটার্নটি প্রায়ই জিজ্ঞেস করা হয়।
আপনি একটি **Client Component এর ভেতর সরাসরি Server Component ইমপোর্ট করে রেন্ডার করতে পারবেন না**। কারণ ক্লায়েন্ট কম্পোনেন্ট ব্রাউজারে রেন্ডার হতে চায়, আর সার্ভার কম্পোনেন্টের কাছে ব্রাউজারে যাওয়ার মতো কোনো জাভাস্ক্রিপ্ট নেই!

**ভুল পদ্ধতি:**
```tsx
'use client';
import ServerComponent from './ServerComponent'; // Error!

export default function ClientWrapper() {
  return <div><ServerComponent /></div>;
}
```

**সঠিক পদ্ধতি (Passing as Children):**
সার্ভার কম্পোনেন্টকে চাইল্ড প্রপস (Children prop) হিসেবে পাস করতে হবে। এতে রিয়্যাক্ট বুঝতে পারে যে সার্ভার কম্পোনেন্টটি আগেই সার্ভারে রেন্ডার হয়ে গেছে, এখন শুধু তার রেজাল্ট ক্লায়েন্ট কম্পোনেন্টের ভেতর বসাতে হবে।

```tsx
// layout.tsx (Server Component)
import ClientWrapper from './ClientWrapper';
import ServerComponent from './ServerComponent';

export default function Layout() {
  return (
    <ClientWrapper>
      <ServerComponent /> {/* Valid! Passed as children */}
    </ClientWrapper>
  );
}
```

## ৩. Best Practice: Push Client Components Down
পুরো পেজকে `'use client'` বানাবেন না। পেজের যে অংশে (যেমন শুধু একটি বাটন বা ফর্ম) ইন্টারঅ্যাক্টিভিটি দরকার, শুধু সেই অংশটুকুকে আলাদা কম্পোনেন্ট বানিয়ে সেটিকে ক্লায়েন্ট কম্পোনেন্ট করুন। বাকি পুরো পেজ সার্ভার কম্পোনেন্ট হিসেবে রাখুন।
