/**
 * FAANG-Level JavaScript: Promises (In-Depth Async Flow)
 * 
 * এই ফাইলটিতে আমরা প্রমিজের ইন্টারনাল অ্যাসিনক্রোনাস ফ্লো এবং Microtask Queue 
 * কীভাবে কাজ করে তা দেখব।
 */

/* ==========================================================================
   1. The Promise Execution Flow (Macrotask vs Microtask)
   ========================================================================== */
// FAANG ইন্টারভিউতে এই কোডটির আউটপুট সিরিয়াল প্রায়ই জিজ্ঞেস করা হয়।

console.log("1. Script start (Synchronous)");

// setTimeout একটি Macrotask, তাই এটি সবার শেষে (Macrotask Queue তে) যাবে।
setTimeout(() => {
    console.log("4. setTimeout executed (Macrotask)");
}, 0);

// Promise একটি Microtask। Microtask Queue সবসময় Macrotask Queue এর আগে এক্সিকিউট হয়।
Promise.resolve()
    .then(() => {
        console.log("3. Promise resolved (Microtask)");
    });

console.log("2. Script end (Synchronous)");

// আউটপুট: 1 -> 2 -> 3 -> 4
// ব্যাখ্যা: প্রথমে সিঙ্ক্রোনাস কোড, এরপর প্রমিজ (মাইক্রোটাস্ক), এরপর সেটটাইমআউট (ম্যাক্রোটাস্ক)।


/* ==========================================================================
   2. Promisifying a Callback (কলব্যাককে প্রমিজে রূপান্তর)
   ========================================================================== */
// অনেক পুরানো লাইব্রেরি বা Node.js এর কোর মডিউলে (যেমন fs) এখনো কলব্যাক ব্যবহৃত হয়।
// সেগুলোকে প্রমিজে রূপান্তর করা একজন সিনিয়র ইঞ্জিনিয়ারের অন্যতম কাজ।

// পুরানো স্টাইল (Callback)
function legacyGetData(id, callback) {
    setTimeout(() => {
        if (id > 0) callback(null, { data: "Valid User" });
        else callback(new Error("Invalid ID"), null);
    }, 1000);
}

// Promisification (FAANG Standard)
function promisifiedGetData(id) {
    return new Promise((resolve, reject) => {
        legacyGetData(id, (error, result) => {
            if (error) {
                reject(error);
            } else {
                resolve(result);
            }
        });
    });
}

// ব্যবহার:
promisifiedGetData(1)
    .then(data => console.log("Promisified Success:", data))
    .catch(err => console.error("Promisified Error:", err));


/* ==========================================================================
   3. Sequential vs Parallel Execution
   ========================================================================== */
// প্রমিজ দিয়ে আমরা কাজগুলো সিরিয়ালি (একের পর এক) বা প্যারালালি (একসাথে) করতে পারি।

const task1 = () => new Promise(res => setTimeout(() => res("Task 1 Done"), 1000));
const task2 = () => new Promise(res => setTimeout(() => res("Task 2 Done"), 1000));

// ❌ Sequential Execution (২ সেকেন্ড সময় লাগবে)
task1().then(res1 => {
    console.log(res1);
    task2().then(res2 => console.log("Sequential:", res2));
});

// ✅ Parallel Execution (১ সেকেন্ড সময় লাগবে, কারণ দুটি কাজ একসাথেই শুরু হয়েছে)
Promise.all([task1(), task2()]).then(results => {
    console.log("Parallel Execution (Promise.all):", results);
});
