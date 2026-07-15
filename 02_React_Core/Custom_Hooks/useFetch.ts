/**
 * FAANG-Level React: Custom Hook (useFetch)
 * 
 * কাস্টম হুক হলো সাধারণ জাভাস্ক্রিপ্ট ফাংশন, যার নাম 'use' দিয়ে শুরু হয় 
 * এবং এর ভেতরে React এর অন্যান্য হুক ব্যবহার করা যায়। 
 * 
 * এটি কোড রিইউজেবিলিটি (Reusability) নিশ্চিত করে।
 */

import { useState, useEffect } from 'react';

// টাইপস্ক্রিপ্ট জেনেরিকস (<T>) ব্যবহার করে আমরা এটিকে যেকোনো ডেটা টাইপের জন্য রিইউজেবল বানাচ্ছি।
interface FetchState<T> {
    data: T | null;
    isLoading: boolean;
    error: Error | null;
}

export function useFetch<T>(url: string, options?: RequestInit) {
    const [state, setState] = useState<FetchState<T>>({
        data: null,
        isLoading: true, // শুরুতে লোডিং ট্রু থাকবে
        error: null,
    });

    useEffect(() => {
        // ১. AbortController তৈরি (Component Unmount হলে রিকোয়েস্ট ক্যানসেল করার জন্য)
        const controller = new AbortController();
        const { signal } = controller;

        const fetchData = async () => {
            // লোডিং স্টেট সেট করা (যদি পরে আবার একই হুক কল হয়)
            setState(prev => ({ ...prev, isLoading: true, error: null }));

            try {
                const response = await fetch(url, { ...options, signal });

                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }

                const result = await response.json();
                
                // ডেটা সফলভাবে আসলে স্টেট আপডেট করা
                setState({
                    data: result,
                    isLoading: false,
                    error: null,
                });
            } catch (error: any) {
                // Abort Error হলে সেটি ইগনোর করা, কারণ সেটি ইউজার ক্যানসেল করেছে
                if (error.name === 'AbortError') {
                    console.log('Fetch aborted:', url);
                    return;
                }
                
                // অন্যান্য এরর হলে স্টেট আপডেট করা
                setState({
                    data: null,
                    isLoading: false,
                    error: error as Error,
                });
            }
        };

        if (url) {
            fetchData();
        }

        // 🧹 Cleanup Function
        // যদি ডেটা আসার আগেই ইউজার অন্য পেজে চলে যায়, তবে রিকোয়েস্টটি ক্যানসেল করে দেওয়া হবে।
        return () => {
            controller.abort();
        };
    }, [url]); // url পরিবর্তন হলে আবার ফেচ করবে (options অবজেক্ট রাখলে infinite loop হতে পারে যদি সেটি মেমোইজড না থাকে)

    // হুকটি তিনটি জিনিস রিটার্ন করবে
    return state;
}

/*
  =========================================
  Usage Example:
  =========================================
  
  import { useFetch } from './hooks/useFetch';

  interface User {
      id: number;
      name: string;
  }

  const UserProfile = () => {
      const { data: user, isLoading, error } = useFetch<User>('https://api.example.com/user/1');

      if (isLoading) return <Spinner />;
      if (error) return <ErrorMessage message={error.message} />;
      
      return <div>{user?.name}</div>;
  };
*/
