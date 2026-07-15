/**
 * FAANG-Level React: Card Component (Composition Pattern)
 * 
 * প্রোডাকশন-গ্রেড অ্যাপ্লিকেশনে Card কম্পোনেন্টগুলো হাইলি কাস্টমাইজযোগ্য হতে হয়।
 * এর জন্য React এর "Composition Pattern" (children prop) প্রচুর ব্যবহৃত হয়।
 */

import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

// Main Wrapper Component
export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
    return (
        <div 
            className={`bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
};

// Sub-components (Composition)
// ডট নোটেশন (Card.Header) ব্যবহার করার জন্য এই সাব-কম্পোনেন্টগুলো তৈরি করা হলো।

Card.Header = function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return <div className={`px-6 py-4 border-b border-gray-100 font-semibold text-lg text-gray-800 ${className}`}>{children}</div>;
};

Card.Body = function CardBody({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return <div className={`p-6 text-gray-600 ${className}`}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return <div className={`px-6 py-4 bg-gray-50 flex items-center justify-between ${className}`}>{children}</div>;
};

/* 
  =========================================
  Usage Example (কীভাবে ব্যবহার করবেন):
  =========================================

  <Card onClick={() => console.log('Card clicked')}>
      <Card.Header>User Profile</Card.Header>
      
      <Card.Body>
          <img src="user.jpg" alt="User" className="rounded-full w-16 h-16" />
          <p className="mt-4">Frontend Engineer at Tech Corp.</p>
      </Card.Body>
      
      <Card.Footer>
          <Button variant="secondary">Message</Button>
          <Button variant="primary">Connect</Button>
      </Card.Footer>
  </Card>
*/
