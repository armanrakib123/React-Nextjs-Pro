/**
 * FAANG-Level JavaScript: Let vs Const vs Var
 * 
 * JavaScript-এ ভ্যারিয়েবল ডিক্লেয়ার করার ৩টি উপায় আছে: var, let, এবং const.
 * মডার্ন ওয়েব ডেভেলপমেন্টে (ES6+), 'var' এর ব্যবহার সম্পূর্ণ নিষিদ্ধ (Deprecated in practice)।
 * কেন? নিচের উদাহরণগুলো থেকে আমরা এর ইন্টারনাল মেকানিজম বুঝব।
 */

/* ==========================================================================
   1. Scope (স্কোপ)
   ========================================================================== */

// ❌ var: Function Scoped (অথবা Globally Scoped)
// var ব্লক ({}) স্কোপ মেনে চলে না। এটি খুব সহজেই মেমোরি লিক বা বাগ তৈরি করতে পারে।
function varScopingProblem() {
    if (true) {
        var x = 10;
    }
    console.log("var value outside block:", x); // 10 (এটি একটি বাগ, কারণ x ব্লকের বাইরেও এক্সেস করা যাচ্ছে)
}
varScopingProblem();


// ✅ let & const: Block Scoped
// let এবং const শুধুমাত্র সেই ব্লকের ({}) ভেতরেই জীবিত থাকে যেখানে তাদের ডিক্লেয়ার করা হয়েছে।
function letScopingSolution() {
    if (true) {
        let y = 20;
        const z = 30;
    }
    // console.log(y); // ReferenceError: y is not defined
    // console.log(z); // ReferenceError: z is not defined
}
letScopingSolution();


/* ==========================================================================
   2. Hoisting & Temporal Dead Zone (TDZ)
   ========================================================================== */

// ❌ var: Hoisted and Initialized with 'undefined'
// var কে ডিক্লেয়ার করার আগেই এক্সেস করা যায়, যা লজিক্যাল এরর তৈরি করে।
console.log(hoistedVar); // undefined
var hoistedVar = "I am hoisted";

// ✅ let & const: Hoisted but NOT Initialized (TDZ)
// let এবং const মেমোরিতে যায় (Hoisted), কিন্তু এগুলোতে মান বসানোর আগ পর্যন্ত এক্সেস করা যায় না।
// এই সময়কালকে Temporal Dead Zone (TDZ) বলে।
try {
    console.log(tdzVar); // ReferenceError: Cannot access 'tdzVar' before initialization
    let tdzVar = "I am in TDZ";
} catch (error) {
    console.log("TDZ Error Caught!");
}


/* ==========================================================================
   3. Re-declaration & Re-assignment
   ========================================================================== */

// ❌ var: Re-declaration is allowed
var a = 1;
var a = 2; // কোনো এরর দেবে না! (খুবই বিপদজনক বড় কোডবেসে)

// ✅ let: Re-assignment allowed, Re-declaration NOT allowed
let b = 1;
b = 2; // Allowed
// let b = 3; // SyntaxError: Identifier 'b' has already been declared

// ✅ const: NO Re-assignment, NO Re-declaration
const c = 1;
// c = 2; // TypeError: Assignment to constant variable.


/* ==========================================================================
   4. Mutable Constants (The FAANG Gotcha!)
   ========================================================================== */

// ইন্টারভিউ প্রশ্ন: const দিয়ে ডিক্লেয়ার করা ভ্যারিয়েবল কি পরিবর্তন করা যায়?
// উত্তর: আদি ডেটা টাইপ (String, Number, Boolean) পরিবর্তন করা যায় না। 
// কিন্তু অবজেক্ট বা অ্যারে (Reference Types) এর ভেতরের প্রপার্টি পরিবর্তন করা যায়!

const user = {
    name: "John",
    role: "Engineer"
};

// এটি বৈধ (Valid), কারণ আমরা user এর মেমোরি রেফারেন্স পরিবর্তন করছি না, শুধু ভেতরের ভ্যালু চেঞ্জ করছি।
user.name = "Alice"; 
console.log("Mutated Object:", user.name); // Alice

// এটি অবৈধ (Invalid), কারণ আমরা নতুন অবজেক্ট অ্যাসাইন করে মেমোরি রেফারেন্স চেঞ্জ করতে চাচ্ছি।
// user = { name: "Bob", role: "Manager" }; // TypeError

// FAANG Pro-Tip: অবজেক্টকে পুরোপুরি অপরিবর্তনযোগ্য (Immutable) করতে হলে Object.freeze() ব্যবহার করতে হবে।
const frozenUser = Object.freeze({
    name: "John",
    role: "Engineer"
});
frozenUser.name = "Alice"; // এটি নীরবে ফেইল করবে (Strict mode এ এরর দেবে)
console.log("Frozen Object:", frozenUser.name); // John (পরিবর্তন হয়নি)
