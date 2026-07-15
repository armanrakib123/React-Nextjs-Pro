# 🚀 Advanced TypeScript Patterns

সিনিয়র/স্টাফ ইঞ্জিনিয়ারিং লেভেলে টাইপস্ক্রিপ্টের কিছু অ্যাডভান্সড কনসেপ্ট জানা থাকা আবশ্যক।

## ১. Mapped Types (ম্যাপড টাইপস)
Utility types (যেমন Partial, Readonly) মূলত Mapped Types দিয়েই তৈরি। এটি একটি টাইপের প্রপার্টিগুলোর ওপর লুপ (Loop) চালিয়ে নতুন টাইপ তৈরি করে।

```typescript
type AppConfig = {
  apiEndpoint: string;
  timeout: number;
  retries: number;
};

// AppConfig এর সব প্রপার্টিকে boolean এ কনভার্ট করার একটি Mapped Type
type ConfigFlags = {
  [Key in keyof AppConfig]: boolean;
};
// রেজাল্ট: { apiEndpoint: boolean; timeout: boolean; retries: boolean; }
```

## ২. Conditional Types (কন্ডিশনাল টাইপস)
এটি টাইপের জগতে `if-else` এর মতো কাজ করে!
```typescript
// যদি T টাইপটি string হয়, তবে TrueType রিটার্ন করো, নাহলে FalseType
// T extends U ? TrueType : FalseType;

type IsString<T> = T extends string ? "Yes" : "No";

type Test1 = IsString<"Hello">; // "Yes"
type Test2 = IsString<123>;     // "No"
```

## ৩. Template Literal Types
জাভাস্ক্রিপ্টের টেমপ্লেট লিটারেল (`${}`) এর কনসেপ্ট টাইপস্ক্রিপ্ট টাইপের জন্যও ব্যবহার করা যায়। এটি স্ট্রিং ম্যানিপুলেশনের জন্য অসাধারণ!

```typescript
type Color = "red" | "blue";
type Size = "sm" | "md" | "lg";

// দুই টাইপের কম্বিনেশন!
type ButtonClass = `btn-${Color}-${Size}`;
// রেজাল্ট: "btn-red-sm" | "btn-red-md" | "btn-red-lg" | "btn-blue-sm" | "btn-blue-md" | "btn-blue-lg"
```
Tailwind CSS এর মতো লাইব্রেরিগুলো এভাবেই টাইপ জেনারেট করে।

## ৪. `infer` Keyword (টাইপ ডিটেকটিভ)
`infer` কীওয়ার্ড কন্ডিশনাল টাইপের ভেতরে ব্যবহার করা হয়। এটি টাইপস্ক্রিপ্টকে বলে, "তুমি নিজে নিজে এই টাইপটি বের করে (Infer) আনো।"

```typescript
// একটি ফাংশন টাইপ থেকে তার রিটার্ন টাইপটি বের করে আনার ম্যাজিক!
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function doSomething() { return "FAANG"; }
type Result = MyReturnType<typeof doSomething>; // string
```
