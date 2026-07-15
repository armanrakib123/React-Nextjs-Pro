# 🧬 Generics (জেনেরিক্স)

জেনেরিক্স হলো টাইপস্ক্রিপ্টের সবচেয়ে পাওয়ারফুল এবং অ্যাডভান্সড ফিচার। এটি ব্যবহার করে আমরা এমন ফাংশন, ইন্টারফেস বা ক্লাস তৈরি করতে পারি যা যেকোনো ডেটা টাইপের সাথে কাজ করতে পারে, কিন্তু টাইপ সেফটি (Type Safety) হারায় না। 

জেনেরিক্স অনেকটা "টাইপের জন্য ভেরিয়েবল" হিসেবে কাজ করে।

## ১. কেন জেনেরিক্স প্রয়োজন?
ধরা যাক, আমাদের একটি ফাংশন আছে যা ইনপুট হিসেবে যা নেয়, তা-ই রিটার্ন করে।

**ভুল পদ্ধতি (any ব্যবহার করা):**
```typescript
function echo(arg: any): any {
  return arg;
}
const result = echo("Hello"); 
// result এর টাইপ এখন any হয়ে গেছে! আমরা স্ট্রিং ফাংশন (যেমন .toUpperCase()) ব্যবহার করতে গেলে TS সাহায্য করবে না।
```

**সঠিক পদ্ধতি (Generics ব্যবহার করা):**
```typescript
function echo<T>(arg: T): T {
  return arg;
}
const result = echo<string>("Hello"); 
// এখন TS জানে result হলো string!
```
এখানে `<T>` হলো জেনেরিক টাইপ ভেরিয়েবল (Type Variable)। `T` এর বদলে যেকোনো নাম দেওয়া যায়, তবে সাধারণত `T` (Type), `K` (Key), `V` (Value) ব্যবহার করা হয়।

## ২. Generics in Arrays and Promises
আমরা প্রতিদিন না জেনেই জেনেরিক্স ব্যবহার করি!
```typescript
// Array জেনেরিক
const numbers: Array<number> = [1, 2, 3];

// Promise জেনেরিক
const fetchUser = async (): Promise<{ name: string }> => {
  return { name: "Anis" };
};
```

## ৩. Generic Interfaces
ইন্টারফেসে জেনেরিক্স ব্যবহার করে রিউজেবল ডেটা স্ট্রাকচার তৈরি করা যায়।
```typescript
interface APIResponse<T> {
  status: number;
  data: T; // data এর টাইপ ডাইনামিক
  error?: string;
}

const userRes: APIResponse<{ name: string }> = {
  status: 200,
  data: { name: "Anis" }
};

const postRes: APIResponse<string[]> = {
  status: 200,
  data: ["Post 1", "Post 2"]
};
```

## ৪. Generic Constraints (শর্ত জুড়ে দেওয়া)
কখনো কখনো আমরা চাই জেনেরিক টাইপটি যেকোনো কিছু না হোক, বরং নির্দিষ্ট কিছু প্রপার্টি তার মধ্যে থাকতেই হবে। এর জন্য `extends` কীওয়ার্ড ব্যবহার করা হয়।

```typescript
interface HasLength {
  length: number;
}

function printLength<T extends HasLength>(arg: T): void {
  console.log(arg.length);
}

printLength("Hello"); // কাজ করবে, কারণ স্ট্রিং এর length আছে।
printLength([1, 2, 3]); // কাজ করবে, কারণ অ্যারের length আছে।
// printLength(100); // Error! নাম্বারের length প্রপার্টি নেই।
```
