/**
 * FAANG-Level JavaScript: DOM Manipulation
 * 
 * Document Object Model (DOM) হলো HTML ডকুমেন্টকে একটি ট্রি (Tree) স্ট্রাকচার 
 * হিসেবে রিপ্রেজেন্ট করা, যাতে জাভাস্ক্রিপ্ট এর সাথে ইন্টারঅ্যাক্ট করতে পারে।
 */

/* ==========================================================================
   1. Selecting Elements (এলিমেন্ট সিলেক্ট করা)
   ========================================================================== */
// ❌ Old Ways (Avoid in modern code if possible)
// const header = document.getElementById("main-header");
// const items = document.getElementsByClassName("list-item"); // Returns HTMLCollection

// ✅ Modern Ways (FAANG Standard)
// querySelector CSS সিলেক্টরের মত কাজ করে এবং প্রথম ম্যাচটি রিটার্ন করে।
const header = document.querySelector("#main-header");
const firstItem = document.querySelector(".list-item");

// querySelectorAll সবগুলো ম্যাচিং এলিমেন্ট রিটার্ন করে (Returns Static NodeList)
// NodeList এর উপর সরাসরি .forEach() চালানো যায়, যা HTMLCollection এ যায় না।
const allItems = document.querySelectorAll(".list-item");
allItems.forEach(item => console.log(item.textContent));


/* ==========================================================================
   2. Modifying Elements (এলিমেন্ট পরিবর্তন করা)
   ========================================================================== */

// Text and HTML change
// textContent শুধুমাত্র টেক্সট পরিবর্তন করে এবং এটি সিকিউর (XSS অ্যাটাক প্রতিরোধ করে)
header.textContent = "Welcome to FAANG Dashboard";

// innerHTML ব্যবহার করলে HTML ট্যাগ পার্স হবে। 
// ⚠️ WARNING: ইউজার ইনপুট (User Input) সরাসরি innerHTML এ বসালে XSS (Cross-Site Scripting) অ্যাটাক হতে পারে।
const container = document.querySelector(".container");
container.innerHTML = `<p>This is a <strong>dangerous</strong> operation if not sanitized.</p>`;

// Changing Classes
header.classList.add("highlight");     // ক্লাস যুক্ত করা
header.classList.remove("hidden");     // ক্লাস মুছে ফেলা
header.classList.toggle("active");     // থাকলে মুছবে, না থাকলে যুক্ত করবে
const hasClass = header.classList.contains("active"); // চেক করা (true/false)

// Changing Styles directly (Inline CSS)
header.style.backgroundColor = "#2563eb";
header.style.fontSize = "2rem";


/* ==========================================================================
   3. Creating & Appending Elements (নতুন এলিমেন্ট তৈরি করা)
   ========================================================================== */

// মেমোরিতে একটি নতুন এলিমেন্ট তৈরি করা
const newDiv = document.createElement("div");
newDiv.classList.add("card");
newDiv.textContent = "I am a newly created card!";

// DOM এ যুক্ত করা
// appendChild এলিমেন্টটিকে সবার শেষে যুক্ত করে
container.appendChild(newDiv); 

// insertAdjacentHTML (High Performance DOM manipulation)
// এটি innerHTML এর চেয়ে ফাস্ট, কারণ এটি পুরো কন্টেইনারকে রি-রেন্ডার করে না।
container.insertAdjacentHTML('beforeend', '<p>Added efficiently at the end</p>');
// অপশনসমূহ: 'beforebegin', 'afterbegin', 'beforeend', 'afterend'


/* ==========================================================================
   4. DOM Traversing (DOM ট্রি ধরে চলাচল করা)
   ========================================================================== */

const listItem = document.querySelector(".list-item");

// Parent (প্যারেন্ট এলিমেন্টে যাওয়া)
const parentList = listItem.parentElement;

// Children (চাইল্ড এলিমেন্টগুলো পাওয়া)
const children = parentList.children; // Returns HTMLCollection

// Sibling (আশেপাশের এলিমেন্টে যাওয়া)
const nextItem = listItem.nextElementSibling;
const prevItem = listItem.previousElementSibling;

// FAANG Pro-Tip: closest()
// এটি নিজের থেকে শুরু করে উপরের দিকে (প্যারেন্ট বরাবর) খুঁজতে থাকে, যতক্ষণ না নির্দিষ্ট সিলেক্টর পায়।
// ইভেন্ট ডেলিগেশনের ক্ষেত্রে এটি ব্যাপকভাবে ব্যবহৃত হয়।
const closestSection = listItem.closest("section");
