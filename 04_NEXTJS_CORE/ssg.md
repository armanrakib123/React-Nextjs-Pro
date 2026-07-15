# 📄 Static Site Generation (SSG)

SSG হলো পারফরম্যান্সের রাজা। এখানে সার্ভার রিকোয়েস্টের জন্য অপেক্ষা করে না। বরং, প্রোজেক্ট **Build** করার সময়ই (ডেভেলপারের পিসি বা CI/CD সার্ভারে) সব ডেটা ফেচ করে HTML পেজ জেনারেট করে রাখা হয়।

## কীভাবে কাজ করে?
1. আপনি যখন `npm run build` কমান্ড দেন, Next.js সব রাউটের ডেটা ফেচ করে HTML তৈরি করে ফেলে।
2. এই HTML ফাইলগুলো Vercel বা AWS CloudFront এর মতো CDN (Content Delivery Network) এ ক্যাশ করে রাখা হয়।
3. ইউজার রিকোয়েস্ট করলে সরাসরি CDN থেকে পেজ সার্ভ করা হয় (সার্ভারে কোনো প্রসেসিং হয় না)।

## সুবিধা (Pros):
- **Blazing Fast:** সার্ভার থেকে সরাসরি HTML আসে, কোনো ক্যালকুলেশন বা API কল নেই।
- **Cheap Hosting:** স্ট্যাটিক ফাইল হোস্ট করতে সার্ভার লাগে না, CDN ই যথেষ্ট।
- **Perfect for SEO:** এসইও এর জন্য সেরা।

## অসুবিধা (Cons):
- **Stale Data:** ডেটাবেসে কিছু পরিবর্তন হলে ইউজার তা দেখতে পাবে না। নতুন ডেটা দেখাতে হলে পুরো সাইট আবার রিবিল্ড (Rebuild) করতে হবে।
- **Slow Build Time:** যদি আপনার ই-কমার্সে ১ লক্ষ প্রোডাক্ট থাকে, তবে বিল্ড হতে কয়েক ঘণ্টা সময় লাগতে পারে!

## Next.js (App Router) এ SSG:
App Router এ ডিফল্টভাবেই সব `fetch` রিকোয়েস্ট ক্যাশ (Cache) করা হয়, যা SSG এর মতো কাজ করে।
```tsx
// এই পেজটি বিল্ড টাইমে রেন্ডার হবে এবং ক্যাশ করা থাকবে (SSG)
async function Page() {
  // 'force-cache' is the default
  const res = await fetch('https://api.example.com/data', { cache: 'force-cache' });
  const data = await res.json();
  return <div>{data.title}</div>;
}
```
