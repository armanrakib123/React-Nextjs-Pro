/**
 * FAANG-Level JavaScript: Destructuring & Spread/Rest Operators
 * 
 * ডেস্ট্রাকচারিং ব্যবহার করে অবজেক্ট বা অ্যারে থেকে ডেটা বের করে আনা খুব সহজ।
 * এটি React এবং Next.js এর অন্যতম প্রধান পিলার।
 */

/* ==========================================================================
   1. Object Destructuring (অবজেক্ট ডেস্ট্রাকচারিং)
   ========================================================================== */

const user = {
    id: 101,
    name: "Alex",
    role: "Senior Engineer",
    address: {
        city: "Seattle",
        zip: "98101"
    }
};

// ❌ Old Way (এস৬ এর আগে)
// const name = user.name;
// const city = user.address.city;

// ✅ Modern Way (এস৬)
const { name, role } = user;
console.log(name, role); // Alex Senior Engineer

// Nested Destructuring (ভেতরের অবজেক্ট থেকে ডেটা আনা)
const { address: { city, zip } } = user;
console.log(city); // Seattle

// Aliasing (ভ্যারিয়েবলের নাম পরিবর্তন করা)
// API থেকে অনেক সময় লম্বা বা অদ্ভুত নামের কি (Key) আসে, তখন এটি খুব কাজে লাগে।
const { name: fullName } = user;
console.log(fullName); // Alex

// Default Values (যদি ডেটা না থাকে তবে ডিফল্ট ভ্যালু বসানো)
const { status = "Active" } = user;
console.log(status); // Active (কারণ অবজেক্টে status ছিল না)


/* ==========================================================================
   2. Array Destructuring (অ্যারে ডেস্ট্রাকচারিং)
   ========================================================================== */
// অ্যারে ডেস্ট্রাকচারিং পজিশন বা ইনডেক্সের উপর ভিত্তি করে কাজ করে (নামের উপর নয়)।

const colors = ["Red", "Green", "Blue", "Yellow"];

// প্রথম ও দ্বিতীয় আইটেম নেওয়া
const [primary, secondary] = colors;
console.log(primary, secondary); // Red Green

// আইটেম স্কিপ (Skip) করা (মাঝখানের আইটেম বাদ দেওয়া)
const [first, , third] = colors;
console.log(first, third); // Red Blue

// Variable Swapping (কোনো টেম্পোরারি ভ্যারিয়েবল ছাড়া মান অদলবদল করা)
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(`a: ${a}, b: ${b}`); // a: 2, b: 1


/* ==========================================================================
   3. The Spread Operator (...) - Expanding
   ========================================================================== */
// স্প্রেড অপারেটর অবজেক্ট বা অ্যারের ভেতরের আইটেমগুলোকে বের করে ছড়িয়ে (Spread) দেয়।

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// অ্যারে জোড়া লাগানো (Concatenation)
const combinedArray = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]

// অ্যারে কপি করা (Shallow Copy)
// FAANG Pro-Tip: State immutability এর জন্য এটি খুব গুরুত্বপূর্ণ।
const arrCopy = [...arr1]; 
arrCopy.push(4); // arr1 পরিবর্তন হবে না

const obj1 = { x: 1, y: 2 };
const obj2 = { z: 3 };

// অবজেক্ট জোড়া লাগানো এবং নতুন প্রপার্টি যুক্ত করা
const combinedObj = { ...obj1, ...obj2, w: 4 }; 
console.log(combinedObj); // { x: 1, y: 2, z: 3, w: 4 }

// প্রপার্টি ওভাররাইড করা (পরে থাকা অবজেক্ট আগের ভ্যালুকে ওভাররাইট করে)
const updatedObj = { ...obj1, y: 99 }; 
console.log(updatedObj); // { x: 1, y: 99 }


/* ==========================================================================
   4. The Rest Operator (...) - Collecting
   ========================================================================== */
// রেস্ট অপারেটর স্প্রেডের উল্টো কাজ করে। এটি একাধিক ডেটাকে একটি অ্যারে বা অবজেক্টে গুছিয়ে (Collect) রাখে।
// দেখতে একই রকম (...) হলেও ব্যবহারের জায়গার ওপর নাম নির্ভর করে।

// ফাংশনের প্যারামিটারে (যেকোনো সংখ্যক আর্গুমেন্ট রিসিভ করতে)
function calculateTotal(...prices) {
    return prices.reduce((sum, price) => sum + price, 0);
}
console.log(calculateTotal(10, 20, 30)); // 60

// ডেস্ট্রাকচারিং এর সময় বাকি আইটেমগুলো নিতে
const [winner, runnerUp, ...others] = ["Team A", "Team B", "Team C", "Team D"];
console.log(winner); // Team A
console.log(others); // ["Team C", "Team D"]

const { id, ...userInfo } = user;
console.log(userInfo); // id বাদে user এর বাকি সব প্রপার্টি এখানে থাকবে (name, role, address)
