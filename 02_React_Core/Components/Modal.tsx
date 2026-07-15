/**
 * FAANG-Level React: Modal Component (React Portals)
 * 
 * Modal, Tooltip, বা Dropdown এর মতো ওভারলে (Overlay) UI গুলো 
 * মূল DOM ট্রিতে রাখলে z-index এবং CSS overflow জনিত সমস্যা তৈরি হয়। 
 * এর সমাধান হলো React Portals।
 */

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    // SSR (Next.js) এর ক্ষেত্রে ডকুমেন্ট/উইন্ডো এভেইলেবল থাকে না, তাই মাউন্টেড স্টেট চেক করা
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        
        // Escape বাটন চাপলে মোডাল ক্লোজ করা (A11y Standard)
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            // বডিতে স্ক্রল বন্ধ করা যাতে পেজ ফ্রিজ থাকে
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEscape);
        }

        // Cleanup Function (Component Unmount বা isOpen false হলে)
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen || !mounted) return null;

    // মোডালের কন্টেন্ট
    const modalContent = (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop (কালো আবছা ব্যাকগ্রাউন্ড) */}
            <div 
                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose} 
                aria-hidden="true"
            />
            
            {/* Modal Dialog */}
            <div 
                className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 z-10 animate-fade-in-up"
                role="dialog" 
                aria-modal="true"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
                    <button 
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md p-1"
                        aria-label="Close modal"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                {/* Body */}
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );

    // createPortal ব্যবহার করে এই কন্টেন্টটিকে মূল #root div এর বাইরে 
    // সরাসরি <body> ট্যাগের শেষে রেন্ডার করা হচ্ছে।
    return createPortal(modalContent, document.body);
};
