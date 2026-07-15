# 🤝 TypeScript Interfaces

অবজেক্টের স্ট্রাকচার বা আকৃতি (Shape) ডিফাইন করার জন্য টাইপস্ক্রিপ্টে **Interface** ব্যবহার করা হয়। এটি অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং (OOP) এর ইন্টারফেসের মতোই কাজ করে।

## ১. Interface বনাম Type
`type` এবং `interface` দিয়ে প্রায় একই কাজ করা যায়, কিন্তু এদের মধ্যে সূক্ষ্ম কিছু পার্থক্য আছে:
- `type` দিয়ে যেকোনো কিছুর টাইপ (Primitive, Union, Tuple) বানানো যায়।
- `interface` শুধুমাত্র অবজেক্ট (Object) এর স্ট্রাকচার ডিফাইন করার জন্য ব্যবহৃত হয়।
- **FAANG Standard:** অবজেক্ট এবং ক্লাসের স্ট্রাকচার ডিফাইন করার জন্য সব সময় `interface` ব্যবহার করবেন। আর Union বা অন্যান্য কমপ্লেক্স টাইপের জন্য `type` ব্যবহার করবেন।

## ২. Interface ডিক্লেয়ারেশন
```typescript
interface User {
  id: number;
  name: string;
  email?: string; // Optional property
  readonly createdAt: Date; // Readonly property (পরে আর চেঞ্জ করা যাবে না)
}

const newUser: User = {
  id: 1,
  name: "Alif",
  createdAt: new Date()
};

// newUser.createdAt = new Date(); // Error! Cannot assign to 'createdAt' because it is a read-only property.
```

## ৩. Extending Interfaces (ইনহেরিটেন্স)
একটি ইন্টারফেস অন্য একটি ইন্টারফেসের বৈশিষ্ট্যগুলো ইনহেরিট (Extend) করতে পারে।

```typescript
interface Animal {
  name: string;
  makeSound(): void;
}

interface Dog extends Animal {
  breed: string;
}

const myDog: Dog = {
  name: "Rex",
  breed: "German Shepherd",
  makeSound: () => console.log("Woof!")
};
```

## ৪. Interface Declaration Merging (অ্যাডভান্সড)
ইন্টারফেসের একটি দারুণ বৈশিষ্ট্য হলো "Declaration Merging"। আপনি যদি একই নামে দুটি ইন্টারফেস লেখেন, টাইপস্ক্রিপ্ট সেগুলোকে মার্চ (Merge) করে একটি বানিয়ে ফেলবে। (এটি থার্ড-পার্টি লাইব্রেরির টাইপ এক্সটেন্ড করার সময় খুব কাজে লাগে)।

```typescript
interface Window {
  myCustomGlobalVariable: string;
}
// এখন window.myCustomGlobalVariable লিখলে TS আর এরর দেবে না!
```
