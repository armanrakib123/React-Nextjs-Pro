/**
 * FAANG-Level React: Reusable Component Architecture
 * 
 * প্রোডাকশন-গ্রেড অ্যাপ্লিকেশনগুলোতে কম্পোনেন্টগুলো হাইলি রিইউজেবল, 
 * এক্সেসিবল এবং ফ্লেক্সিবল হতে হয়। এখানে একটি স্ট্যান্ডার্ড Button কম্পোনেন্ট তৈরি করা হলো।
 */

import React from 'react';

// টাইপস্ক্রিপ্ট ব্যবহার করলে এটি একটি ইন্টারফেস হতো, 
// যেহেতু এটি `.tsx` ফাইল, আমরা টাইপগুলো ডিফাইন করে দিচ্ছি।
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    children: React.ReactNode;
}

/**
 * @component Button
 * @description A highly reusable and accessible button component
 */
export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    children,
    className = '',
    disabled,
    ...rest // Button এর বাকি সব ডিফল্ট প্রপস (onClick, type, aria-label ইত্যাদি)
}) => {

    // বেস স্টাইলস এবং ডায়নামিক স্টাইলস জেনারেট করা
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
    
    // ভ্যারিয়েন্টের উপর ভিত্তি করে ক্লাস
    const variantStyles = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
        secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
        ghost: "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900",
    };

    // সাইজের উপর ভিত্তি করে ক্লাস
    const sizeStyles = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
    };

    // যদি বাটন ডিজেবল থাকে বা লোডিং স্টেটে থাকে
    const disabledStyles = (disabled || isLoading) ? "opacity-60 cursor-not-allowed" : "cursor-pointer";

    // সবগুলো ক্লাসকে একত্রিত করা (প্রোডাকশনে classnames বা clsx লাইব্রেরি ব্যবহার করা হয়)
    const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles} ${className}`;

    return (
        <button
            className={combinedClasses}
            disabled={disabled || isLoading}
            // aria-disabled অ্যাক্সেসিবিলিটির জন্য খুবই গুরুত্বপূর্ণ
            aria-disabled={disabled || isLoading}
            {...rest}
        >
            {/* লোডিং স্পিনার (যদি isLoading true হয়) */}
            {isLoading && (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            )}
            
            {/* Left Icon */}
            {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
            
            {/* Main Content */}
            <span>{children}</span>
            
            {/* Right Icon */}
            {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
        </button>
    );
};
