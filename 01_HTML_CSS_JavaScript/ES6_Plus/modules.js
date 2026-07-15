/**
 * FAANG-Level JavaScript: ES6 Modules (import / export)
 * 
 * মডিউল আর্কিটেকচার বড় প্রোজেক্টকে ছোট ছোট, ম্যানেজেবল এবং রিইউজেবল অংশে 
 * ভাগ করতে সাহায্য করে। React এবং Next.js এর সম্পূর্ণ আর্কিটেকচার এর উপর নির্ভরশীল।
 */

/* ==========================================================================
   1. Named Exports (একাধিক জিনিস এক্সপোর্ট করা)
   ========================================================================== */
// Named export এর ক্ষেত্রে ভ্যারিয়েবল বা ফাংশনের নামের আগে export কিওয়ার্ড বসাতে হয়।

export const API_URL = "https://api.faangpro.com/v1";
export const MAX_RETRIES = 3;

export function formatDate(date) {
    return new Intl.DateTimeFormat('en-US').format(date);
}

// অথবা ফাইল শেষে একসাথে এক্সপোর্ট করা যায়:
const helper1 = () => {};
const helper2 = () => {};
export { helper1, helper2 };


/* ==========================================================================
   2. Default Export (প্রতি ফাইলে মাত্র একটি)
   ========================================================================== */
// একটি মডিউল বা ফাইল থেকে প্রধান একটি জিনিস (যেমন React Component) এক্সপোর্ট করতে এটি ব্যবহৃত হয়।

class UserService {
    getUser(id) {
        return fetch(`${API_URL}/users/${id}`);
    }
}

export default UserService;

// FAANG Pro-Tip: আপনি চাইলে একই ফাইলে Named এবং Default এক্সপোর্ট একসাথে রাখতে পারেন।
export const utilFunc = () => console.log("Utility");


/* ==========================================================================
   3. Importing the Modules (অন্য ফাইলে ব্যবহার করা)
   ========================================================================== */
/* 
   বিঃদ্রঃ এই অংশটি অন্য একটি ফাইলে থাকার কথা, কিন্তু উদাহরণের জন্য এখানে দেখানো হচ্ছে।
   আপনার ব্রাউজার বা Node.js এনভায়রনমেন্টে মডিউল সাপোর্ট (type="module") থাকতে হবে।
*/

// ✅ Default Import (ব্র্যাকেট {} লাগে না, এবং যেকোনো নাম দেওয়া যায়)
import UserServiceConfig from './modules.js'; 
// import MyService from './modules.js'; // এটিও কাজ করবে

// ✅ Named Import (ব্র্যাকেট {} অবশ্যই লাগবে, এবং নাম হুবহু এক হতে হবে)
import { API_URL, formatDate } from './modules.js';

// ✅ Named Import with Alias (আসল নাম পরিবর্তন করে অন্য নামে ব্যবহার করা)
import { MAX_RETRIES as RETRY_LIMIT } from './modules.js';

// ✅ Import All (একটি অবজেক্টের ভেতরে ওই ফাইলের সবকিছু ইম্পোর্ট করা)
import * as Utils from './modules.js';
// ব্যবহার: Utils.formatDate(), Utils.API_URL, Utils.default (UserService)


/* ==========================================================================
   4. Dynamic Imports (Code Splitting & Lazy Loading)
   ========================================================================== */
// পুরো ফাইল প্রথমে লোড না করে, যখন দরকার তখন লোড করার জন্য ডায়নামিক ইম্পোর্ট ব্যবহৃত হয়।
// এটি প্রমিজ (Promise) রিটার্ন করে। Next.js এ পারফরম্যান্স বাড়াতে এটি প্রচুর ব্যবহৃত হয়।

const loadMathModule = async () => {
    try {
        // ফাইলটি নেটওয়ার্ক থেকে ডাউনলোড হবে এবং এক্সিকিউট হবে
        const math = await import('./mathUtils.js');
        console.log(math.add(5, 10));
    } catch (error) {
        console.error("Failed to load module", error);
    }
};

// কোনো বাটনে ক্লিক করলে তখন loadMathModule() কল করা যেতে পারে।
