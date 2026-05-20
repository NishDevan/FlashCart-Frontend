'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function CheckoutPage() {
    const router = useRouter();
    const [cartItems, setCartItems] = useState([]);
    const [products, setProducts] = useState({});
    const [loading, setLoading] = useState(true);
    const [placing, setPlacing] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    useEffect(() => {
        async function loadData() {
            try {
                const cartRes = await fetch(`${API_BASE}/carts/redis`, {
                    credentials: 'include',
                });
                if (cartRes.status === 401) {
                    router.push('/login');
                    return;
                }
                if (!cartRes.ok) throw new Error('Failed to load cart');
                const cartData = await cartRes.json();
                const items = cartData.payload || [];
                setCartItems(items);

                const prodRes = await fetch(`${API_BASE}/products`, {
                    credentials: 'include',
                });
                if (!prodRes.ok) throw new Error('Failed to load products');
                const prodData = await prodRes.json();
                const prodMap = {};
                (prodData.payload || []).forEach((p) => {
                    prodMap[p.id] = p;
                });
                setProducts(prodMap);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [router]);

    const formatRupiah = (num) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);

    const subtotal = cartItems.reduce((acc, item) => {
        const price = products[item.product_id]?.price || 0;
        return acc + price * item.quantity;
    }, 0);

    const serviceFee = 2000;
    const total = subtotal + serviceFee;

    const handleCheckout = async () => {
        setPlacing(true);
        setError(null);
        try {
            const res = await fetch(`${API_BASE}/carts/redis/checkout`, {
                method: 'POST',
                credentials: 'include',
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Checkout failed');
            setSuccess(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setPlacing(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Order Placed!</h2>
                    <p className="text-gray-500 mb-1">{success.message}</p>
                    <p className="text-sm text-gray-400 mb-8">
                        {success.payload?.items_saved} item{success.payload?.items_saved !== 1 ? 's' : ''} saved to your order history.
                    </p>
                    <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-8 text-left space-y-2">
                        {(success.payload?.items || []).map((item) => (
                            <div key={item.id || item.product_id} className="flex justify-between text-sm">
                                <span className="text-gray-600 truncate mr-2">
                                    {products[item.product_id]?.name || item.product_id}
                                </span>
                                <span className="font-semibold text-gray-800 shrink-0">× {item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <Link href="/" className="block w-full bg-red-600 hover:bg-orange-500 text-white font-bold py-3 rounded-xl transition-colors">
                        Continue Shopping ⚡
                    </Link>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-red-200 border-t-red-600 rounded-full animate-spin" />
                    <p className="text-gray-500 text-sm">Loading your cart…</p>
                </div>
            </div>
        );
    }

    if (!loading && cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="text-center">
                    <p className="text-6xl mb-4">🛒</p>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
                    <p className="text-gray-500 mb-6">Add some items before checking out.</p>
                    <Link href="/" className="bg-red-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-500 transition-colors">
                        Shop Now
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white border-b border-gray-100 py-4 px-4">
                <div className="max-w-5xl mx-auto flex items-center gap-3">
                    <Link href="/cart" className="text-gray-400 hover:text-red-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h1 className="text-xl font-extrabold text-gray-900">Checkout</h1>
                    <span className="ml-auto text-sm text-gray-400">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</span>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">Order Summary</h2>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
                        {cartItems.map((item, idx) => {
                            const product = products[item.product_id];
                            return (
                                <div key={item.product_id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                                    <div className="shrink-0 w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 font-bold text-sm">
                                        {idx + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-gray-800 truncate">
                                            {product?.name || item.product_id}
                                        </p>
                                        <p className="text-sm text-gray-400">
                                            {formatRupiah(product?.price || 0)} × {item.quantity}
                                        </p>
                                    </div>
                                    <div className="shrink-0 text-right">
                                        <p className="font-bold text-gray-900">
                                            {formatRupiah((product?.price || 0) * item.quantity)}
                                        </p>
                                        <span className="inline-block bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full mt-1">
                                            qty: {item.quantity}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex gap-3">
                        <span className="text-2xl">📦</span>
                        <div>
                            <p className="font-semibold text-orange-800 text-sm">Flash Delivery</p>
                            <p className="text-orange-600 text-xs mt-0.5">Items will be processed immediately after checkout. Orders are final.</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">Payment Detail</h2>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-3">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal ({cartItems.length} items)</span>
                            <span className="font-medium text-gray-800">{formatRupiah(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Service fee</span>
                            <span className="font-medium text-gray-800">{formatRupiah(serviceFee)}</span>
                        </div>
                        <hr className="border-gray-100" />
                        <div className="flex justify-between">
                            <span className="font-bold text-gray-900">Total</span>
                            <span className="font-extrabold text-red-600 text-lg">{formatRupiah(total)}</span>
                        </div>
                    </div>
                    <div className="bg-gray-900 rounded-2xl px-4 py-3 flex items-center gap-2">
                        <span className="text-green-400 text-lg">⚡</span>
                        <div>
                            <p className="text-white text-xs font-bold">Powered by Redis</p>
                            <p className="text-gray-400 text-xs">Ultra-fast cart via key-value store</p>
                        </div>
                    </div>
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700 flex items-start gap-2">
                            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}
                    <button
                        onClick={handleCheckout}
                        disabled={placing}
                        className="w-full bg-red-600 hover:bg-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold py-4 rounded-2xl transition-colors text-base flex items-center justify-center gap-2 shadow-lg shadow-red-100"
                    >
                        {placing ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Placing Order…
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                Place Order · {formatRupiah(total)}
                            </>
                        )}
                    </button>
                    <p className="text-center text-xs text-gray-400">
                        By placing your order, you agree to FlashCart's terms.
                    </p>
                </div>
            </div>
        </div>
    );
}