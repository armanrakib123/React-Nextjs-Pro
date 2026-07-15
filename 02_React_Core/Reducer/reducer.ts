/**
 * FAANG-Level React: useReducer Hook
 * 
 * যখন স্টেট লজিক খুব জটিল হয়ে যায় বা একাধিক সাব-স্টেট একে অপরের ওপর নির্ভরশীল হয়, 
 * তখন useState এর বদলে useReducer ব্যবহার করা হয়। এটি Redux এর core principle ফলো করে।
 */

import React, { useReducer } from 'react';

/* ==========================================================================
   1. State & Action Types Definition
   ========================================================================== */

// স্টেটের স্ট্রাকচার
interface CartState {
    items: { id: number; name: string; price: number }[];
    total: number;
    discount: number;
}

// ইনিশিয়াল স্টেট
const initialState: CartState = {
    items: [],
    total: 0,
    discount: 0
};

// অ্যাকশনগুলোর ধরন (Discriminated Unions in TypeScript)
type CartAction = 
    | { type: 'ADD_ITEM'; payload: { id: number; name: string; price: number } }
    | { type: 'REMOVE_ITEM'; payload: { id: number } }
    | { type: 'APPLY_DISCOUNT'; payload: { discount: number } }
    | { type: 'CLEAR_CART' };


/* ==========================================================================
   2. The Reducer Function (Pure Function)
   ========================================================================== */
// Reducer হলো একটি পিওর ফাংশন যা বর্তমান স্টেট এবং একটি অ্যাকশন রিসিভ করে 
// এবং সম্পূর্ণ নতুন একটি স্টেট রিটার্ন করে। এটি কখনো মূল স্টেটকে মিউটেট (Mutate) করে না।

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD_ITEM':
            return {
                ...state,
                items: [...state.items, action.payload],
                total: state.total + action.payload.price
            };

        case 'REMOVE_ITEM':
            const itemToRemove = state.items.find(item => item.id === action.payload.id);
            if (!itemToRemove) return state;
            
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload.id),
                total: state.total - itemToRemove.price
            };

        case 'APPLY_DISCOUNT':
            return {
                ...state,
                discount: action.payload.discount
            };

        case 'CLEAR_CART':
            return initialState;

        default:
            return state;
    }
}

/* ==========================================================================
   3. Using the Hook
   ========================================================================== */

export default function ReducerExample() {
    // useReducer দুটি জিনিস রিটার্ন করে: 
    // ১. বর্তমান স্টেট 
    // ২. dispatch ফাংশন (যাকে কল করে আমরা অ্যাকশন পাঠাই)
    const [state, dispatch] = useReducer(cartReducer, initialState);

    const handleAddItem = () => {
        const newItem = { id: Date.now(), name: "React Course", price: 99 };
        // dispatch এ আমরা একটি অ্যাকশন অবজেক্ট (type এবং payload) পাঠাই
        dispatch({ type: 'ADD_ITEM', payload: newItem });
    };

    const handleApplyDiscount = () => {
        dispatch({ type: 'APPLY_DISCOUNT', payload: { discount: 20 } });
    };

    // Calculate final price
    const finalPrice = state.total - state.discount;

    return (
        <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md mt-10">
            <h1 className="text-2xl font-bold mb-4 border-b pb-2">Shopping Cart</h1>
            
            <div className="mb-6 space-y-2">
                <p>Items in Cart: <span className="font-bold">{state.items.length}</span></p>
                <p>Subtotal: <span className="font-bold">${state.total}</span></p>
                <p className="text-green-600">Discount: -${state.discount}</p>
                <p className="text-xl font-bold text-blue-600 mt-2 border-t pt-2">
                    Total: ${finalPrice > 0 ? finalPrice : 0}
                </p>
            </div>

            <div className="flex flex-wrap gap-2">
                <button 
                    onClick={handleAddItem}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Add Item ($99)
                </button>
                <button 
                    onClick={handleApplyDiscount}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Apply $20 Discount
                </button>
                <button 
                    onClick={() => dispatch({ type: 'CLEAR_CART' })}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 w-full mt-2"
                >
                    Clear Cart
                </button>
            </div>
            
            <ul className="mt-6 space-y-2">
                {state.items.map(item => (
                    <li key={item.id} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                        <span>{item.name}</span>
                        <div className="flex items-center gap-4">
                            <span className="font-medium">${item.price}</span>
                            <button 
                                onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id } })}
                                className="text-red-500 text-sm hover:underline"
                            >
                                Remove
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
