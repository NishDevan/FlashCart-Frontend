import Link from 'next/link';

export default function Navbar() {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo Sementara */}
                    <div className="shrink-0 flex items-center cursor-pointer">
                        <Link href="/" className="text-2xl font-extrabold text-red-600 tracking-tight">
                            ⚡FlashCart
                        </Link>
                    </div>

                    {/* Search Bar */}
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

                    {/* User & Cart Icon */}
                    <div className="flex items-center space-x-6">
                        <Link href="/login" className="text-gray-600 hover:text-red-600 font-medium">
                            Login
                        </Link>

                        <Link href="/cart" className="relative p-2 text-gray-600 hover:text-red-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {/* Badge Cart (Sementara hardcode angka 0) */}
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                                0
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}