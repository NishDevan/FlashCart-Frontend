"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    const BASE_URL = 'http://localhost:4000';

    // Check login state and fetch real-time cart quantity from Redis
    const checkUserStatus = async () => {
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);

        if (token) {
            try {
                const response = await fetch(`${BASE_URL}/cart/redis`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                if (response.ok) {
                    const data = await response.json();
                    const items = data.items || data || [];
                    // Calculate total quantity across all item variations
                    const totalItems = items.reduce((acc, item) => acc + (item.quantity || 0), 0);
                    setCartCount(totalItems);
                }
            } catch (error) {
                console.error("Error updating navbar cart badge:", error);
            }
        } else {
            setCartCount(0);
        }
    };

    useEffect(() => {
        checkUserStatus();

        // Listen for storage changes or custom events to keep navbar badge fresh
        window.addEventListener('storage', checkUserStatus);
        return () => window.removeEventListener('storage', checkUserStatus);
    }, []);

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to log out?")) {
            localStorage.removeItem('token');
            setIsLoggedIn(false);
            setIsDropdownOpen(false);
            setCartCount(0);
            window.location.href = '/login'; // Redirect to login page
        }
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    
                    {/* Logo Section */}
                    <div className="shrink-0 flex items-center cursor-pointer">
                        <Link href="/" className="text-2xl font-extrabold text-red-600 tracking-tight">
                            FlashCart
                        </Link>
                    </div>

                    {/* Search Bar Section */}
                    <div className="hidden md:flex flex-1 max-w-lg mx-8">
                        <input
                            type="text"
                            placeholder="Search your products..."
                            className="text-gray-700 w-full border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                        <button className="bg-red-600 text-white px-4 py-2 rounded-r-md hover:bg-red-700 transition">
                            Search
                        </button>
                    </div>

                    {/* Navigation Menu Controls */}
                    <div className="flex items-center space-x-6">
                        
                        {/* Dynamic User Authentication UI State */}
                        {isLoggedIn ? (
                            <div className="relative">
                                <button 
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="flex items-center space-x-2 text-gray-700 hover:text-red-600 font-medium focus:outline-none transition"
                                >
                                    {/* User Avatar Circle */}
                                    <span className="hidden sm:inline">My Account</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transform transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Profile Dropdown Menu Options */}
                                {isDropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-1 z-50">
                                        <hr className="my-1 border-gray-100" />
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-semibold transition"
                                        >
                                            Log Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link href="/login" className="text-gray-600 hover:text-red-600 font-medium transition">
                                Login
                            </Link>
                        )}

                        {/* Cart Icon Section */}
                        <Link href="/cart" className="relative p-2 text-gray-600 hover:text-red-600 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {/* Live Badge Display */}
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full animate-pulse">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>

                </div>
            </div>
        </header>
    );
}