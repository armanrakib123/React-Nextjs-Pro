import React from 'react';

export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8 text-center mt-auto">
            <p className="text-sm">
                &copy; {new Date().getFullYear()} FAANG Engineering Mastery. Built with Next.js App Router.
            </p>
        </footer>
    );
};
