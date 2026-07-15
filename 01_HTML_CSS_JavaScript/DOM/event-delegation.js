/**
 * FAANG-Level JavaScript: Event Propagation & Event Delegation
 * 
 * ইভেন্ট ডেলিগেশন জাভাস্ক্রিপ্টের অন্যতম পাওয়ারফুল একটি প্যাটার্ন। 
 * একাধিক এলিমেন্টে আলাদা আলাদা ইভেন্ট লিসেনার অ্যাড না করে, তাদের প্যারেন্ট 
 * এলিমেন্টে একটি মাত্র লিসেনার অ্যাড করার মেকানিজমকেই Event Delegation বলে।
 */

/* ==========================================================================
   1. Event Bubbling (ইভেন্ট উপরের দিকে ওঠা)
   ========================================================================== */
/*
   ধরি আমাদের একটি স্ট্রাকচার আছে: <div class="parent"> <button class="child">Click</button> </div>
   যখন আমরা বাটনে ক্লিক করি, তখন ক্লিক ইভেন্টটি শুধু বাটনেই ফায়ার হয় না, 
   বরং এটি বুদবুদের (Bubble) মতো উপরের দিকে তার প্যারেন্ট (div), তারপর বডি, তারপর উইন্ডো পর্যন্ত ফায়ার হতে থাকে।
*/

const parentDiv = document.querySelector("#parent");
const childBtn = document.querySelector("#child-btn");

// Parent Listener
parentDiv.addEventListener("click", () => {
    console.log("Parent DIV clicked!");
});

// Child Listener
childBtn.addEventListener("click", (e) => {
    console.log("Child BUTTON clicked!");
    
    // 🛑 e.stopPropagation()
    // এটি ইভেন্টকে উপরের দিকে (Bubble up) যেতে বাধা দেয়।
    // ফলে প্যারেন্টের ক্লিক লিসেনার আর ফায়ার হবে না।
    // FAANG Rule: খুব প্রয়োজন ছাড়া stopPropagation ব্যবহার করা উচিত নয়, এটি অন্যান্য লজিক ভেঙে দিতে পারে।
    // e.stopPropagation(); 
});


/* ==========================================================================
   2. The Magic of Event Delegation
   ========================================================================== */
/*
   সমস্যা: আমাদের একটি লিস্টে ১০০টি <li> আইটেম আছে এবং আমরা প্রতিটি আইটেমে ক্লিক লিসেনার চাই।
   খারাপ পদ্ধতি: ১০০টি আলাদা addEventListener অ্যাড করা (পারফরম্যান্স ড্রপ এবং মেমোরি বেশি খাবে)।
   ভালো পদ্ধতি: শুধু প্যারেন্ট <ul> এ একটি addEventListener অ্যাড করা (Event Delegation)।
*/

const ulList = document.querySelector("#todo-list");

// আমরা চাইল্ডে (li) নয়, বরং প্যারেন্টে (ul) ইভেন্ট যুক্ত করছি
ulList.addEventListener("click", function(e) {
    
    // e.target হলো সেই নির্দিষ্ট এলিমেন্ট যেটাতে ইউজার ঠিক ক্লিক করেছে
    const clickedElement = e.target;

    // আমরা চেক করছি যে, যেটাতে ক্লিক পড়েছে সেটা কি আসলেই <li> কিনা
    // FAANG Pro-Tip: .closest() ব্যবহার করা বেস্ট, কারণ <li> এর ভেতর যদি <span> থাকে 
    // এবং ইউজার স্প্যানে ক্লিক করে, তবে .closest() সঠিকভাবে প্যারেন্ট <li> কেই সিলেক্ট করবে।
    const listItem = clickedElement.closest("li.todo-item");

    // যদি ক্লিক করা অংশে কোনো <li> না থাকে (যেমন <ul> এর ফাঁকা জায়গায় ক্লিক), তবে রিটার্ন করে দেব
    if (!listItem) return;

    console.log("You clicked on list item with text:", listItem.textContent);
    
    // আইটেম রিমুভ করার লজিক
    if (clickedElement.classList.contains("delete-btn")) {
        listItem.remove();
        console.log("Item deleted!");
    }
});


/* ==========================================================================
   3. Why Event Delegation is necessary for Dynamic Elements?
   ========================================================================== */
// আপনি যদি জাভাস্ক্রিপ্ট দিয়ে পরে (Dynamically) নতুন কোনো <li> অ্যাড করেন, 
// তবে আগের লিসেনারগুলো নতুন <li> এ কাজ করবে না (যদি আপনি সরাসরি li তে লিসেনার অ্যাড করতেন)।
// কিন্তু Event Delegation (প্যারেন্টে লিসেনার) ব্যবহার করলে, নতুন আইটেম অ্যাড হলেও কোনো সমস্যা নেই, 
// কারণ ইভেন্ট তো প্যারেন্টে ফায়ার হচ্ছে!

const addBtn = document.querySelector("#add-new-btn");

addBtn.addEventListener("click", () => {
    const newLi = document.createElement("li");
    newLi.className = "todo-item";
    newLi.innerHTML = `New Task <button class="delete-btn">X</button>`;
    
    // শুধু প্যারেন্টে অ্যাপেন্ড করে দিলেই হবে, আলাদা কোনো ইভেন্ট লিসেনার অ্যাড করতে হবে না!
    ulList.appendChild(newLi); 
});
