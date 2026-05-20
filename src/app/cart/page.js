"use client"

import { useState, useEffect } from 'react';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Configure your Backend API URL here
  const BASE_URL = 'http://localhost:4000/api'; 

  // Helper to get login token
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token'); 
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  // 1. Load cart items on page load
  const fetchCartData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      console.warn("User is not logged in.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/cart/redis`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      if (!response.ok) throw new Error("Failed to load cart");

      const data = await response.json();
      setCartItems(data.items || data || []);
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartData();
  }, []);

  // 2. Update item quantity (Plus / Minus)
  const handleUpdateQuantity = async (productId, currentQty, delta) => {
    const newQuantity = currentQty + delta;
    if (newQuantity < 1) return; 

    try {
      const response = await fetch(`${BASE_URL}/cart/redis/${productId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ quantity: newQuantity })
      });

      if (response.ok) {
        fetchCartData(); // Refresh cart view
      }
    } catch (error) {
      alert("Could not update item quantity. Please try again.");
    }
  };

  // 3. Remove an item from the cart
  const handleRemoveItem = async (productId) => {
    if (!window.confirm("Are you sure you want to remove this item from your cart?")) return;

    try {
      const response = await fetch(`${BASE_URL}/cart/redis/${productId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        fetchCartData();
      }
    } catch (error) {
      alert("Could not remove item. Please try again.");
    }
  };

  // 4. Process the Checkout
  const handleCheckout = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/cart/redis/checkout`, {
        method: 'POST',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        alert("🎉 CHECKOUT SUCCESSFUL! Your order has been placed successfully.");
        setCartItems([]); // Clear the cart view
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Checkout failed. Flash Sale items might be out of stock!");
      }
    } catch (error) {
      alert("A network error occurred. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // Calculations for order summary
  const totalHarga = cartItems.reduce((acc, item) => acc + ((item.price || 0) * item.quantity), 0);
  const totalBarang = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* Hero Banner (Matches the Home Page style) */}
      <section className="bg-gradient-to-r from-red-600 to-orange-500 py-16 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-md tracking-tight">
            YOUR FLASH CART
          </h1>
          <p className="text-xl opacity-90">
            Review your items and checkout before the deals go away!
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {loading && cartItems.length === 0 ? (
          /* Loading State */
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
            <p className="text-gray-500 mt-4 font-semibold">Loading your cart...</p>
          </div>
        ) : cartItems.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 bg-white border border-gray-100 rounded-xl shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-800">Your Cart is Empty</h3>
            <p className="text-gray-500 mt-1 mb-6">Go back to the homepage to discover hot discounts!</p>
            <a href="/" className="bg-red-600 hover:bg-orange-500 text-white font-bold py-3 px-6 rounded transition-colors duration-300">
              Continue Shopping
            </a>
          </div>
        ) : (
          /* Cart Display Grid */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Side: Product List */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.productId} className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-4 flex flex-col sm:flex-row items-center justify-between transition-all duration-300 gap-4">
                  
                  {/* Image & Item details */}
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <div className="w-20 h-20 bg-gray-50 rounded-lg flex-shrink-0 border border-gray-100 flex items-center justify-center font-bold text-xs text-gray-400">
                      FLASH ITEM
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-gray-800 truncate">{item.name || `Product #${item.productId}`}</h3>
                      <p className="text-xl font-bold text-red-600 mt-1">
                        Rp {(item.price || 0).toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Counter & Delete Action */}
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0">
                    <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 p-1">
                      <button 
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, -1)}
                        className="px-3 py-1 text-gray-600 font-extrabold hover:bg-white rounded transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 font-bold text-gray-800 text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, 1)}
                        className="px-3 py-1 text-gray-600 font-extrabold hover:bg-white rounded transition-colors"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal & Delete Button */}
                    <div className="flex items-center space-x-4">
                      <p className="text-lg font-bold text-gray-900 hidden sm:block">
                        Rp {((item.price || 0) * item.quantity).toLocaleString('id-ID')}
                      </p>
                      <button 
                        onClick={() => handleRemoveItem(item.productId)}
                        className="text-gray-400 hover:text-red-600 transition-colors duration-200"
                        title="Remove item"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Right Side: Order Summary */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm h-fit">
              <h3 className="text-xl font-bold text-gray-900 border-b pb-4 mb-4">Order Summary</h3>
              
              <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Total Items</span>
                  <span className="font-bold text-gray-800">{totalBarang} Items</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Delivery Speed</span>
                  <span className="text-xs font-bold uppercase bg-red-50 px-2 py-1 rounded text-red-600 border border-red-100">
                    ⚡ Instant Checkout
                  </span>
                </div>
                <div className="border-t pt-4 flex justify-between items-end">
                  <span className="text-base font-bold text-gray-900">Total Price</span>
                  <span className="text-2xl font-black text-red-600">
                    Rp {totalHarga.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Primary Action Checkout Button */}
              <button 
                onClick={handleCheckout}
                disabled={loading}
                className="w-full text-white font-bold py-3 px-4 rounded bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-md shadow-red-100 transition-all duration-300 flex items-center justify-center"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
                    </svg>
                    PROCEED TO CHECKOUT
                  </>
                )}
              </button>
            </div>

          </div>
        )}
      </section>
    </>
  );
}