/**
 * FAANG-Level React: Custom Hook (useDebounce)
 * 
 * ইউজার যখন সার্চ বক্সে দ্রুত টাইপ করে, তখন প্রতি কিস্ট্রোকে API কল করা সার্ভারের জন্য মারাত্মক।
 * Debouncing এর কাজ হলো ইউজারের টাইপিং থামা পর্যন্ত একটি নির্দিষ্ট সময় (যেমন 500ms) অপেক্ষা করা, 
 * এবং তারপরই কেবল ভ্যালুটি আপডেট করা।
 */

import { useState, useEffect } from 'react';

/**
 * useDebounce Hook
 * @param value যে ভ্যালুটিকে ডিবাইন্স করতে হবে (যেমন সার্চ ইনপুট)
 * @param delay কতক্ষণ অপেক্ষা করতে হবে (মিলি-সেকেন্ডে)
 * @returns ডিবাইন্সড ভ্যালু
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
    // এটি হলো সেই স্টেট যা আমরা রিটার্ন করব
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // একটি টাইমার সেট করা হলো যা `delay` সময় পর স্টেট আপডেট করবে
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // 🧹 Cleanup Function (The Magic!)
        // ইউজার যদি delay সময় পার হওয়ার আগেই আবার টাইপ করে (value পরিবর্তন হয়), 
        // তবে এই ক্লিনআপ ফাংশনটি রান করে আগের টাইমারটি ক্যানসেল করে দেবে। 
        // ফলে শুধু ইউজারের টাইপিং পুরোপুরি থামলেই টাইমারটি শেষ পর্যন্ত রান করতে পারবে।
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]); // value বা delay পরিবর্তন হলেই এটি রান করবে

    return debouncedValue;
}

/*
  =========================================
  Usage Example (Search API Optimization):
  =========================================
  
  const SearchComponent = () => {
      const [searchTerm, setSearchTerm] = useState('');
      
      // ডিবাইন্সড ভ্যালু (এটি ৫০০ms পর পর আপডেট হবে)
      const debouncedSearchTerm = useDebounce(searchTerm, 500);

      // আমরা সাধারণ searchTerm এর বদলে debouncedSearchTerm এর ওপর ভিত্তি করে API কল করব
      useEffect(() => {
          if (debouncedSearchTerm) {
              console.log("Calling API with:", debouncedSearchTerm);
              // fetchResults(debouncedSearchTerm);
          }
      }, [debouncedSearchTerm]);

      return (
          <input 
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
          />
      );
  };
*/
