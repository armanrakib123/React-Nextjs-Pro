/**
 * FAANG-Level JavaScript: localStorage API
 * 
 * ব্রাউজারের localStorage পারসিস্টেন্ট (স্থায়ী) ডেটা সেভ করার জন্য ব্যবহৃত হয়।
 */

// ইউজার থিম প্রেফারেন্স সেভ করার একটি উদাহরণ
function saveThemePreference(theme) {
    if (theme !== "light" && theme !== "dark") return;
    
    // localStorage এ ডেটা সেভ করা
    localStorage.setItem("user-theme", theme);
    document.body.className = theme; // UI আপডেট করা
    console.log(`Theme saved as: ${theme}`);
}

function loadThemePreference() {
    // localStorage থেকে ডেটা রিড করা
    const savedTheme = localStorage.getItem("user-theme");
    
    if (savedTheme) {
        document.body.className = savedTheme;
        console.log(`Loaded saved theme: ${savedTheme}`);
    } else {
        // যদি আগে সেভ করা না থাকে, তবে সিস্টেম প্রেফারেন্স চেক করা
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.body.className = prefersDark ? "dark" : "light";
    }
}

// 초기 로드 (Initial load)
// loadThemePreference();

// Clear specific item
function resetTheme() {
    localStorage.removeItem("user-theme");
    console.log("Theme preference removed.");
}
