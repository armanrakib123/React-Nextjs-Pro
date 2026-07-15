# FAANG Level JavaScript Mastery: ES6+ Advanced Concepts

## ভূমিকা (Introduction)
Modern JavaScript (ES6+) হলো একজন Fullstack ডেভেলপারের জন্য সবচেয়ে শক্তিশালী অস্ত্র। FAANG কোম্পানিগুলোতে React, Next.js বা Node.js এ কাজ করার জন্য JavaScript এর আধুনিক ফিচারগুলোর ওপর অগাধ দখল থাকা প্রয়োজন। শুধুমাত্র `var` এর বদলে `let` ব্যবহার করাই ES6 নয়, এর গভীরে অনেক কনসেপ্ট আছে যা আমরা আজ শিখবো।

## ১. Scoping: Var vs Let vs Const
JavaScript এ স্কোপিং (Scoping) বোঝা ইন্টারভিউতে পাস করার প্রথম ধাপ।

- **var:** এটি Function-scoped এবং Hoisting এর শিকার হয়। এটি ব্যবহার করা বর্তমানে অনুচিত।
- **let / const:** এগুলো Block-scoped (যেমন: `{ }` এর ভেতরে)। `const` ব্যবহার করা হয় যখন ভ্যালু পরিবর্তন করার প্রয়োজন হয় না।

```javascript
if (true) {
  var x = 10;
  let y = 20;
}
console.log(x); // 10 (পাওয়া যাবে)
console.log(y); // ReferenceError (পাওয়া যাবে না)
```

## ২. Arrow Functions and `this` Keyword
Arrow function শুধু কোড ছোট করে না, এটি `this` কীওয়ার্ডের ব্যবহারকেও সহজ করে। Arrow function এ নিজস্ব কোনো `this` নেই; এটি তার প্যারেন্ট স্কোপ থেকে `this` ধার করে (Lexical this)।

```javascript
const user = {
  name: 'Antigravity',
  skills: ['React', 'Node'],
  showSkills() {
    this.skills.forEach((skill) => {
      console.log(`${this.name} knows ${skill}`);
    });
  }
};
user.showSkills();
```
*নোট:* এখানে সাধারণ ফাংশন ব্যবহার করলে `this.name` আনডিফাইনড (undefined) আসতো।

## ৩. Destructuring (Object and Array)
ডেটা ম্যানিপুলেশনের জন্য ডেস্ট্রাকচারিং খুবই জনপ্রিয়।

```javascript
const profile = { name: 'Sabbir', age: 25, country: 'BD' };

// Object Destructuring
const { name, country } = profile;

// Array Destructuring
const colors = ['red', 'green', 'blue'];
const [firstColor, secondColor] = colors;
```

## ৪. Spread and Rest Operators (`...`)
- **Spread:** কোনো অ্যারে বা অবজেক্টকে "ছড়িয়ে" দেয়।
- **Rest:** একাধিক এলিমেন্টকে একটি অ্যারেতে "জমা" করে।

```javascript
// Spread
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]

// Rest
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4)); // 10
```

## ৫. Template Literals and Enhanced Object Literals
ব্যাকটিক (`` ` ``) ব্যবহার করে ডাইনামিক স্ট্রিং তৈরি করা অনেক সহজ।

```javascript
const name = 'Antigravity';
console.log(`Hello, my name is ${name}`);

// Enhanced Object Literal
const age = 25;
const user = { name, age }; // { name: 'Antigravity', age: 25 } এর শর্টকাট
```

## ৬. Map, Filter, and Reduce (Functional Programming)
FAANG লেভেলে লুপ (`for`, `while`) এর বদলে এই হায়ার অর্ডার ফাংশনগুলো বেশি ব্যবহৃত হয়।

```javascript
const nums = [1, 2, 3, 4, 5];

// Filter: ইভেন নম্বরগুলো আলাদা করা
const evens = nums.filter(n => n % 2 === 0);

// Map: সব নম্বরকে দ্বিগুণ করা
const doubled = nums.map(n => n * 2);

// Reduce: সব নম্বরের যোগফল বের করা
const total = nums.reduce((acc, curr) => acc + curr, 0);
```

## ৭. Classes and Inheritance
JavaScript এ ক্লাস আসলে একটি "Syntactic Sugar" (এর পেছনে আসলে প্রোটোটাইপ কাজ করে)।

```javascript
class Engineer {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }
  work() {
    console.log(`${this.name} is working as a ${this.role}`);
  }
}

class Fullstack extends Engineer {
  constructor(name) {
    super(name, 'Fullstack Developer');
  }
}

const dev = new Fullstack('Sabbir');
dev.work();
```

## সারাংশ (Summary)
১. সব সময় `let` এবং `const` ব্যবহার করুন।
২. `this` এর সমস্যা এড়াতে **Arrow Functions** ব্যবহার করুন।
৩. কোড পরিষ্কার রাখতে **Destructuring** এবং **Spread** ব্যবহার করুন।
৪. ডাটা প্রসেসিং এর জন্য **Map/Filter/Reduce** শিখুন।

পরবর্তী পাঠে আমরা **DOM Manipulation and Virtual DOM** এর পার্থক্য এবং কাজ শিখবো।
