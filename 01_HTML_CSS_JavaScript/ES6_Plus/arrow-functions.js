/**
 * FAANG-Level JavaScript: Arrow Functions vs Regular Functions
 * 
 * Arrow functions (=>) শুধু ছোট কোড লেখার জন্যই নয়, এর ইন্টারনাল 'this' বাইন্ডিং মেকানিজম 
 * রেগুলার ফাংশন থেকে সম্পূর্ণ আলাদা। 
 */

/* ==========================================================================
   1. Syntax & Concise Return (সিনট্যাক্স এবং রিটার্ন)
   ========================================================================== */

// Regular Function
function addReg(a, b) {
    return a + b;
}

// Arrow Function (Explicit Return)
const addArrow = (a, b) => {
    return a + b;
};

// FAANG Pro-Tip: Implicit Return (এক লাইনে রিটার্ন করার জন্য {} এবং return কিওয়ার্ড লাগে না)
const addImplicit = (a, b) => a + b;

// অবজেক্ট রিটার্ন করার সময় অবশ্যই ব্র্যাকেট () ব্যবহার করতে হবে, নাহলে {} কে ফাংশন ব্লক মনে করবে।
const getUser = name => ({ username: name, role: "Admin" });


/* ==========================================================================
   2. Lexical 'this' Binding (সবচেয়ে গুরুত্বপূর্ণ পার্থক্য)
   ========================================================================== */

// ❌ Regular Function: 'this' নির্ভর করে ফাংশনটি 'কীভাবে কল' করা হয়েছে তার উপর।
const userReg = {
    name: "Alice",
    skills: ["React", "Node", "AWS"],
    showSkills: function() {
        console.log(`Regular this context: ${this.name}`); // Alice
        
        // setTimeout এর ভেতরের রেগুলার ফাংশন 'this' হারিয়ে ফেলে (Global object কে পয়েন্ট করে)
        setTimeout(function() {
            console.log(`Inside setTimeout (Regular): ${this.name}`); // undefined
        }, 100);
    }
};
userReg.showSkills();


// ✅ Arrow Function: 'this' নির্ভর করে ফাংশনটি 'কোথায় তৈরি' হয়েছে তার উপর (Lexical Scope)।
const userArrow = {
    name: "Bob",
    skills: ["React", "Node", "AWS"],
    showSkills: function() {
        // Arrow function তার প্যারেন্ট স্কোপের (showSkills মেথডের) 'this' কে ধরে রাখে।
        setTimeout(() => {
            console.log(`Inside setTimeout (Arrow): ${this.name}`); // Bob
        }, 100);
    }
};
userArrow.showSkills();


/* ==========================================================================
   3. Where NOT to use Arrow Functions (কোথায় অ্যারো ফাংশন ব্যবহার নিষেধ)
   ========================================================================== */

// ❌ ১. Object Methods হিসেবে
const badObject = {
    name: "Charlie",
    // অ্যারো ফাংশনের নিজস্ব 'this' নেই, তাই এটি গ্লোবাল অবজেক্ট (window) কে পয়েন্ট করবে।
    greet: () => {
        console.log(`Hello, I am ${this.name}`); // undefined
    }
};
badObject.greet();

// ❌ ২. Constructor Functions হিসেবে (অ্যারো ফাংশন দিয়ে object instantiate করা যায় না)
const Person = (name) => {
    this.name = name;
};
// const p = new Person("David"); // TypeError: Person is not a constructor

// ❌ ৩. 'arguments' অবজেক্ট এক্সেস করার জন্য (অ্যারো ফাংশনে 'arguments' থাকে না)
const showArgs = () => {
    // console.log(arguments); // ReferenceError: arguments is not defined
};

// এর বদলে Rest Operator (...) ব্যবহার করতে হয়:
const showRestArgs = (...args) => {
    console.log("Rest arguments:", args); // [1, 2, 3]
};
showRestArgs(1, 2, 3);
