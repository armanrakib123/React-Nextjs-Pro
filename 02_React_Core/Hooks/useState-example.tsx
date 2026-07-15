/**
 * FAANG-Level React: useState Hook in Action
 * 
 * useState হলো সবচেয়ে বেশি ব্যবহৃত রিয়্যাক্ট হুক।
 * এখানে ফর্ম হ্যান্ডলিং এবং টগল স্টেটের প্রোডাকশন-লেভেল উদাহরণ দেখানো হলো।
 */

import React, { useState } from 'react';

export default function UseStateExample() {
    // ১. Simple Toggle State (Boolean)
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    // ২. Complex Form State (Object)
    // একাধিক ইনপুটের জন্য আলাদা আলাদা useState না বানিয়ে, একটি অবজেক্ট ব্যবহার করা বেস্ট প্র্যাকটিস।
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    // ফর্ম ইনপুট চেঞ্জ হ্যান্ডলার
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // ইভেন্ট অবজেক্ট থেকে name এবং value বের করে নেওয়া
        const { name, value } = e.target;
        
        // Computed Property Names (ES6) ব্যবহার করে ডায়নামিকভাবে স্টেট আপডেট করা
        setFormData(prev => ({
            ...prev,        // আগের সব ডেটা কপি
            [name]: value   // শুধুমাত্র যে ইনপুটটি চেঞ্জ হয়েছে, তার ভ্যালু ওভাররাইট
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); // পেজ রিলোড বন্ধ করা
        console.log("Submitting Data:", formData);
        
        // API কল করার পর ফর্ম রিসেট করা
        setFormData({ username: '', email: '', password: '' });
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Registration Form</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Username</label>
                    <input 
                        type="text" 
                        name="username" 
                        value={formData.username} 
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                        required
                    />
                </div>

                {/* Email Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                        required
                    />
                </div>

                {/* Password Input with Toggle */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <div className="relative mt-1">
                        <input 
                            type={isPasswordVisible ? "text" : "password"} 
                            name="password" 
                            value={formData.password} 
                            onChange={handleChange}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border pr-10"
                            required
                        />
                        {/* Toggle Button */}
                        <button
                            type="button"
                            onClick={() => setIsPasswordVisible(prev => !prev)}
                            className="absolute inset-y-0 right-0 px-3 flex items-center text-sm text-gray-600 hover:text-gray-900"
                        >
                            {isPasswordVisible ? 'Hide' : 'Show'}
                        </button>
                    </div>
                </div>

                {/* Submit Button */}
                <button 
                    type="submit" 
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                    Register
                </button>
            </form>
        </div>
    );
}
