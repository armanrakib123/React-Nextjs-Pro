/**
 * FAANG-Level React: Context API (Global State)
 * 
 * Context API ব্যবহৃত হয় গ্লোবাল স্টেট (যেমন: ইউজার অথেন্টিকেশন, থিম) 
 * পুরো অ্যাপ্লিকেশনে শেয়ার করার জন্য, যাতে Prop Drilling এড়ানো যায়।
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';

/* ==========================================================================
   1. Context & Types Definition
   ========================================================================== */

type Theme = 'light' | 'dark';

// Context এর ডেটার টাইপ
interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

// 1. Context তৈরি করা (প্রাথমিক ভ্যালু undefined রাখা বেস্ট প্র্যাকটিস)
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/* ==========================================================================
   2. Context Provider Component
   ========================================================================== */
// এই কম্পোনেন্টটি পুরো অ্যাপ্লিকেশন বা নির্দিষ্ট অংশকে র‍্যাপ (Wrap) করবে 
// এবং ডেটা প্রোভাইড করবে।

interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>('light');

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    // value প্রপসের মাধ্যমে আমরা স্টেট এবং ফাংশনগুলো চিলড্রেনদের কাছে পাঠাচ্ছি
    const value = { theme, toggleTheme };

    return (
        <ThemeContext.Provider value={value}>
            <div className={theme === 'dark' ? 'bg-gray-900 text-white min-h-screen' : 'bg-white text-black min-h-screen'}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

/* ==========================================================================
   3. Custom Hook for Context (FAANG Standard)
   ========================================================================== */
// সরাসরি useContext(ThemeContext) ব্যবহার না করে, একটি কাস্টম হুক তৈরি করা বেস্ট প্র্যাকটিস।
// এটি টাইপ-সেফটি নিশ্চিত করে এবং এরর হ্যান্ডলিং সহজ করে।

export const useTheme = (): ThemeContextType => {
    const context = useContext(ThemeContext);
    
    // যদি কেউ Provider এর বাইরে থেকে এই হুক কল করে, তবে এরর থ্রো করবে
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    
    return context;
};

/* ==========================================================================
   Usage Example:
   =========================================
   // App.tsx
   <ThemeProvider>
       <Navbar />
       <Dashboard />
   </ThemeProvider>

   // Navbar.tsx
   const Navbar = () => {
       const { theme, toggleTheme } = useTheme();
       return <button onClick={toggleTheme}>Switch to {theme === 'light' ? 'Dark' : 'Light'}</button>;
   }
*/
