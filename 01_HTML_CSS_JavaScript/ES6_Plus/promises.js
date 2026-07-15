/**
 * FAANG-Level JavaScript: Promises (ES6)
 * 
 * অ্যাসিনক্রোনাস (Asynchronous) জাভাস্ক্রিপ্ট হ্যান্ডেল করার জন্য ES6 এ Promise আনা হয়।
 * এর আগে আমরা Callbacks ব্যবহার করতাম, যা "Callback Hell" তৈরি করত।
 */

/* ==========================================================================
   1. Creating a Promise (প্রমিজ তৈরি করা)
   ========================================================================== */
// একটি প্রমিজ মূলত একটি অবজেক্ট যা ভবিষ্যতের কোনো একটি ভ্যালুকে রিপ্রেজেন্ট করে।
// এর ৩টি স্টেট থাকে: Pending, Fulfilled, এবং Rejected.

const checkServerStatus = new Promise((resolve, reject) => {
    console.log("Checking server...");
    
    setTimeout(() => {
        const isServerUp = true; // সিমুলেশন
        
        if (isServerUp) {
            resolve({ status: 200, message: "Server is fully operational" }); // সফল হলে
        } else {
            reject(new Error("Server is down! 500 Internal Error")); // ব্যর্থ হলে
        }
    }, 1500);
});


/* ==========================================================================
   2. Consuming a Promise (.then, .catch, .finally)
   ========================================================================== */

checkServerStatus
    .then((response) => {
        // resolve() কল হলে এই ব্লক এক্সিকিউট হয়
        console.log("Success:", response.message);
        return response.status; // চেইনিং করার জন্য রিটার্ন করা
    })
    .then((statusCode) => {
        // Promise Chaining: আগের .then থেকে যা রিটার্ন হবে, তা এখানে প্যারামিটার হিসেবে আসবে
        console.log("Status Code Processed:", statusCode);
    })
    .catch((error) => {
        // reject() কল হলে বা পুরো চেইনের কোথাও কোনো এরর (Throw Error) হলে এই ব্লক রান হয়
        console.error("Failed:", error.message);
    })
    .finally(() => {
        // প্রমিজ সফল হোক বা ব্যর্থ হোক, এই ব্লকটি সবসময় রান করবে (যেমন: লোডিং স্পিনার বন্ধ করা)
        console.log("Check complete. Removing loader...");
    });


/* ==========================================================================
   3. Advanced Promise Combinators (FAANG Favorites)
   ========================================================================== */
// যখন একাধিক প্রমিজ নিয়ে একসাথে কাজ করতে হয়।

const fetchUser = new Promise(res => setTimeout(() => res("User Data"), 1000));
const fetchPosts = new Promise(res => setTimeout(() => res("Posts Data"), 2000));
const fetchComments = new Promise((res, rej) => setTimeout(() => rej("Comments Failed!"), 1500));

// ১. Promise.all()
// সবগুলো প্রমিজ সফল হলে একটি অ্যারে রিটার্ন করে। যেকোনো একটি ফেইল করলে পুরোটা ফেইল করে।
Promise.all([fetchUser, fetchPosts])
    .then(data => console.log("Promise.all Success:", data)) // ["User Data", "Posts Data"]
    .catch(err => console.error("Promise.all Error:", err));

// ২. Promise.allSettled() (ES2020)
// সবগুলো প্রমিজ শেষ হওয়ার জন্য অপেক্ষা করে, সফল হোক বা ফেইল করুক। ক্র্যাশ করে না।
Promise.allSettled([fetchUser, fetchComments])
    .then(results => console.log("Promise.allSettled:", results));
    // [{status: "fulfilled", value: "User Data"}, {status: "rejected", reason: "Comments Failed!"}]

// ৩. Promise.race()
// যে প্রমিজটি সবার আগে শেষ হবে (resolve বা reject), শুধু সেটির রেজাল্ট দেবে।
Promise.race([fetchUser, fetchPosts])
    .then(data => console.log("Promise.race Winner:", data)) // User Data (কারণ এটি দ্রুত শেষ হয়েছে)

// ৪. Promise.any() (ES2021)
// সবার আগে যে প্রমিজটি 'সফল' (resolve) হবে, তার ভ্যালু দেবে। ফেইল করাগুলোকে ইগনোর করবে।
Promise.any([fetchComments, fetchUser])
    .then(data => console.log("Promise.any Winner:", data)); // User Data
