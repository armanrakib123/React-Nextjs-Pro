# 🛠️ Utility Types (ম্যাজিক টাইপস)

টাইপস্ক্রিপ্টে কিছু বিল্ট-ইন "Utility Types" আছে, যেগুলো দিয়ে আপনি এক্সিস্টিং টাইপকে ম্যানিপুলেট (পরিবর্তন) করে নতুন টাইপ তৈরি করতে পারবেন। FAANG এর মতো বড় কোডবেসে DRY (Don't Repeat Yourself) প্রিন্সিপল বজায় রাখার জন্য এগুলো অত্যন্ত জরুরি।

ধরা যাক আমাদের একটি বেস ইন্টারফেস আছে:
```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}
```

## ১. `Partial<T>` (সব প্রপার্টি অপশনাল করা)
যখন আমরা কোনো ইউজারকে আপডেট (PATCH request) করতে চাই, তখন সব ডেটা পাঠানোর দরকার নেই, শুধু যা চেঞ্জ হবে তা পাঠালেই হয়।
```typescript
type UpdateUserDto = Partial<User>;
// এখন UpdateUserDto এর সব প্রপার্টি অপশনাল (?). 
// { id?: number; name?: string; email?: string; age?: number; }
```

## ২. `Required<T>` (সব প্রপার্টি রিকোয়ার্ড করা)
`Partial` এর ঠিক উল্টো। যদি কোনো টাইপে অপশনাল প্রপার্টি থাকে, সেগুলোকে জোরপূর্বক রিকোয়ার্ড (বাধ্যতামূলক) করে দেয়।

## ৩. `Omit<T, Keys>` (কিছু প্রপার্টি বাদ দেওয়া)
একটি টাইপ থেকে এক বা একাধিক প্রপার্টি বাদ দিয়ে নতুন টাইপ তৈরি করে। এটি সবচেয়ে বেশি ব্যবহৃত হয়।
```typescript
// নতুন ইউজার তৈরি করার সময় ID থাকে না, ডেটাবেস ID জেনারেট করে।
type CreateUserDto = Omit<User, "id">;
// { name: string; email: string; age: number; }
```

## ৪. `Pick<T, Keys>` (কিছু প্রপার্টি বেছে নেওয়া)
`Omit` এর ঠিক উল্টো। অনেকগুলো প্রপার্টি থেকে শুধু নিজের প্রয়োজনীয় প্রপার্টিগুলো নিয়ে নতুন টাইপ তৈরি করে।
```typescript
type UserPreview = Pick<User, "id" | "name">;
// { id: number; name: string; }
```

## ৫. `Record<Keys, Type>` (ডিকশনারি তৈরি করা)
এটি দিয়ে খুব সহজেই একটি অবজেক্ট/ডিকশনারি টাইপ তৈরি করা যায়।
```typescript
type UserRoles = Record<string, boolean>;

const roles: UserRoles = {
  admin: true,
  editor: false,
  // 123: true // Error: keys must be strings
};
```

## ৬. `ReturnType<Type>` (ফাংশনের রিটার্ন টাইপ নেওয়া)
একটি ফাংশন কী টাইপের ডেটা রিটার্ন করবে, তা বের করে আনে। এটি Redux বা অ্যাডভান্সড প্যাটার্নে প্রচুর ব্যবহৃত হয়।
```typescript
function getUser() {
  return { name: "Anis", role: "admin" };
}

type UserType = ReturnType<typeof getUser>; 
// { name: string, role: string }
```
