# ⚡ Node.js vs Edge Runtime

Next.js এ কোড রান করার জন্য দুটি আলাদা এনভায়রনমেন্ট (Runtime) আছে।

## ১. Node.js Runtime (ডিফল্ট)
এটি আমাদের পরিচিত রেগুলার Node.js পরিবেশ।
- **সুবিধা:** পুরো Node.js ইকোসিস্টেম (npm এর লক্ষ লক্ষ প্যাকেজ) সাপোর্ট করে। ফাইল সিস্টেম (`fs`), চাইল্ড প্রসেস (`child_process`) ইত্যাদি ব্যবহার করা যায়।
- **অসুবিধা:** সার্ভার স্টার্ট হতে (Cold start) একটু সময় লাগে।

## ২. Edge Runtime
Edge Runtime হলো V8 ইঞ্জিনের একটি খুব ছোট এবং অত্যন্ত দ্রুত ভার্সন, যা Cloudflare Workers বা Vercel Edge Network এ রান করে। এটি ইউজারের খুব কাছের সার্ভারে (Edge Node) এক্সিকিউট হয়।

- **সুবিধা:** 
  - **Zero Cold Start:** মিলি-সেকেন্ডের মধ্যে স্টার্ট হয়।
  - **Global Distribution:** কোড পৃথিবীর বিভিন্ন প্রান্তের সার্ভারে রান হয়, তাই লেটেন্সি (Latency) প্রায় শূন্য।
- **অসুবিধা:** 
  - Node.js এর অনেক নেটিভ API (যেমন `fs`, `crypto`) এখানে কাজ করে না।
  - অনেক থার্ড-পার্টি npm প্যাকেজ (যেগুলো Node.js এর ওপর নির্ভরশীল) এখানে কাজ করবে না।

## কখন Edge ব্যবহার করবেন?
Middleware (`middleware.ts`) সাধারণত প্রতিটি রিকোয়েস্টের আগে রান হয়। এটি ফাস্ট হওয়া অত্যন্ত জরুরি, তাই Next.js এ Middleware সব সময় Edge Runtime এ রান হয়।

আপনি চাইলে কোনো নির্দিষ্ট API Route বা Page কেও Edge এ রান করতে পারেন:
```tsx
export const runtime = 'edge'; // Node.js এর বদলে Edge এ রান হবে

export async function GET() {
  return new Response("Hello from the Edge!");
}
```
