/**
 * FAANG-Level JavaScript: Clipboard API
 * 
 * Clipboard API দিয়ে ইউজারের ক্লিপবোর্ডে টেক্সট কপি করা বা সেখান থেকে 
 * পেস্ট করা (Read/Write) সম্ভব। এটি প্রমিজ (Promise) রিটার্ন করে।
 */

/* ==========================================================================
   1. Copying Text to Clipboard (কপি করা)
   ========================================================================== */

async function copyToClipboard(text) {
    try {
        // মডার্ন ব্রাউজারে এটি নেটিভ সাপোর্ট করে
        if (!navigator.clipboard) {
            throw new Error("Clipboard API not supported in this browser.");
        }

        // ক্লিপবোর্ডে টেক্সট রাইট করা
        await navigator.clipboard.writeText(text);
        
        console.log("Text copied successfully!");
        return true;

    } catch (error) {
        console.error("Failed to copy text:", error.message);
        
        // ⚠️ FAANG Fallback Strategy:
        // খুব পুরোনো ব্রাউজারের জন্য document.execCommand('copy') ব্যবহার করতে হয়, 
        // তবে মডার্ন প্রোজেক্টে এটি এড়িয়ে চলা হয়।
        return false;
    }
}

// ব্যবহার (সাধারণত বাটনে ক্লিক করলে এটি কল করা হয়):
// document.querySelector("#copy-btn").addEventListener("click", () => {
//     copyToClipboard("https://faangpro.com/invite/123xyz");
// });


/* ==========================================================================
   2. Reading Text from Clipboard (পেস্ট করা)
   ========================================================================== */

async function readFromClipboard() {
    try {
        if (!navigator.clipboard) {
            throw new Error("Clipboard API not supported.");
        }

        // ক্লিপবোর্ড থেকে টেক্সট রিড করা
        // ব্রাউজার এখানে ইউজারের কাছে পারমিশন চাইবে (Privacy Concern)
        const text = await navigator.clipboard.readText();
        
        console.log("Pasted Text:", text);
        return text;

    } catch (error) {
        console.error("Failed to read from clipboard:", error.message);
        // ইউজার যদি পারমিশন ডিনাই (Deny) করে দেয়, তবে এখানে এরর আসবে
        return null;
    }
}
