/**
 * FAANG-Level React: Virtual DOM Simulation
 * 
 * রিয়্যাক্ট কীভাবে কাজ করে তা ইন্টারনালি বোঝার জন্য এই ফাইলে আমরা ভ্যানিলা 
 * জাভাস্ক্রিপ্ট দিয়ে একটি বেসিক Virtual DOM ইঞ্জিন সিমুলেট (Simulate) করেছি।
 */

/* ==========================================================================
   1. The Virtual Node Structure (The Object)
   ========================================================================== */
// React.createElement() মূলত এরকম একটি অবজেক্ট রিটার্ন করে।

function createElement(type, props, ...children) {
    return {
        type,      // HTML tag ('div', 'h1') বা Component
        props: {
            ...props,
            children: children.map(child =>
                // যদি চাইল্ড কোনো স্ট্রিং বা নাম্বার হয়, তবে তাকে টেক্সট নোড বানানো
                typeof child === "object"
                    ? child
                    : createTextElement(child)
            ),
        },
    };
}

function createTextElement(text) {
    return {
        type: "TEXT_ELEMENT",
        props: {
            nodeValue: text,
            children: [],
        },
    };
}

/* ==========================================================================
   2. Render to Real DOM (The Initial Mount)
   ========================================================================== */
// Virtual DOM (vDOM) অবজেক্টকে নিয়ে ব্রাউজারের আসল DOM এ রূপান্তর করা।
// ReactDOM.createRoot(container).render(element) এর ইন্টারনাল কাজ।

function render(vDomNode, container) {
    // ১. Create DOM Element
    const dom =
        vDomNode.type === "TEXT_ELEMENT"
            ? document.createTextNode("")
            : document.createElement(vDomNode.type);

    // ২. Assign Props (Attributes and Event Listeners)
    const isProperty = key => key !== "children";
    Object.keys(vDomNode.props)
        .filter(isProperty)
        .forEach(name => {
            // যদি ইভেন্ট লিসেনার হয় (যেমন onClick)
            if (name.startsWith("on")) {
                const eventType = name.toLowerCase().substring(2);
                dom.addEventListener(eventType, vDomNode.props[name]);
            } else {
                dom[name] = vDomNode.props[name];
            }
        });

    // ৩. Recursively Render Children
    vDomNode.props.children.forEach(child => {
        render(child, dom);
    });

    // ৪. Append to Parent Container
    container.appendChild(dom);
}


/* ==========================================================================
   Simulation Execution (কীভাবে এটি ব্যবহার হয়)
   ========================================================================== */

// ১. আমরা একটি Virtual DOM Tree তৈরি করছি (যা JSX কম্পাইল হওয়ার পর তৈরি হয়)
const myVirtualDOM = createElement(
    "div",
    { id: "app-container", className: "p-4 bg-gray-100" },
    createElement("h1", { className: "text-2xl font-bold" }, "Virtual DOM Explained"),
    createElement(
        "button", 
        { 
            onClick: () => console.log("Clicked!"),
            className: "mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        }, 
        "Click Me"
    )
);

console.log("Virtual DOM Object Representation:");
console.log(JSON.stringify(myVirtualDOM, null, 2));

// ২. এটিকে আসল DOM এ রেন্ডার করা
// (এটি চালানোর জন্য একটি ব্রাউজার এনভায়রনমেন্ট লাগবে যেখানে <div id="root"></div> আছে)
// const root = document.getElementById("root");
// render(myVirtualDOM, root);

/*
   নোট: এটি একটি অতি সাধারণ (Basic) সিমুলেশন। 
   আসল React এ Reconciliation, Diffing Algorithm, এবং Fiber আর্কিটেকচার থাকে 
   যাতে পুরো DOM রি-রেন্ডার না করে শুধুমাত্র পরিবর্তিত অংশটুকু আপডেট করা যায়।
*/
