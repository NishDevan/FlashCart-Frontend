export default function Home() {
  const flashSaleProducts = [
    { id: 1, name: "Headphone Wireless Pro", originalPrice: "Rp 2.500.000", price: "Rp 999.000", stock: 15, imageUrl: "https://via.placeholder.com/300x300" },
    { id: 2, name: "Smartwatch Gen 5", originalPrice: "Rp 3.200.000", price: "Rp 1.499.000", stock: 5, imageUrl: "https://via.placeholder.com/300x300" },
    { id: 3, name: "Mechanical Keyboard RGB", originalPrice: "Rp 1.500.000", price: "Rp 650.000", stock: 20, imageUrl: "https://via.placeholder.com/300x300" },
    { id: 4, name: "Gaming Mouse Superlight", originalPrice: "Rp 1.800.000", price: "Rp 850.000", stock: 8, imageUrl: "https://via.placeholder.com/300x300" },
    { id: 5, name: "Monitor 144Hz Gaming", originalPrice: "Rp 4.000.000", price: "Rp 2.200.000", stock: 12, imageUrl: "https://via.placeholder.com/300x300" },
    { id: 6, name: "Powerbank 20000mAh", originalPrice: "Rp 500.000", price: "Rp 199.000", stock: 50, imageUrl: "https://via.placeholder.com/300x300" },
    { id: 7, name: "Earbuds TWS Bass Plus", originalPrice: "Rp 800.000", price: "Rp 299.000", stock: 3, imageUrl: "https://via.placeholder.com/300x300" },
    { id: 8, name: "Webcam 1080p AutoFocus", originalPrice: "Rp 1.200.000", price: "Rp 450.000", stock: 25, imageUrl: "https://via.placeholder.com/300x300" },
  ];

  return (
    <>
      {/* Hero Banner Flash Sale */}
      <section className="bg-gradient-to-r from-red-600 to-orange-500 py-16 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-md">
            MEGA FLASH SALE!
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Discount up to 80% for these hot items. Don't miss out!
          </p>
          
          {/* Dummy Countdown (Ini bisa dibuat dinamis nanti) */}
          <div className="flex justify-center space-x-4 text-3xl font-bold">
            <div className="bg-white text-red-600 rounded-lg p-3 w-20 shadow-lg">02<span className="text-sm block text-gray-500 font-normal">Hour</span></div>
            <div className="text-4xl mt-2">:</div>
            <div className="bg-white text-red-600 rounded-lg p-3 w-20 shadow-lg">45<span className="text-sm block text-gray-500 font-normal">Minutes</span></div>
            <div className="text-4xl mt-2">:</div>
            <div className="bg-white text-red-600 rounded-lg p-3 w-20 shadow-lg">30<span className="text-sm block text-gray-500 font-normal">Seconds</span></div>
          </div>
        </div>
      </section>

      {/* 2. Daftar Produk (Product Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Now Live!</h2>
            <p className="text-gray-500 mt-1">Limited time offer!</p>
          </div>
          <button className="text-red-600 font-semibold hover:underline">See All</button>
        </div>

        {/* Grid Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashSaleProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg border border-gray-100 overflow-hidden flex flex-col transition-all duration-300">
              
              {/* Gambar Produk */}
              <div className="relative">
                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
                  SALE!
                </span>
                <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover object-center" />
              </div>
              
              {/* Detail Produk */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xl font-bold text-red-600">{product.price}</span>
                  <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                </div>
                
                {/* Indikator Stok (Sangat penting karena Backend mengintegrasikan Redis) */}
                <div className="mt-auto mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Sisa stok: <span className="font-bold text-red-600">{product.stock}</span></span>
                  </div>
                  {/* Progress Bar (Maksimal anggaplah 50) */}
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: `${(product.stock / 50) * 100}%` }}></div>
                  </div>
                </div>

                {/* Tombol Add to Cart */}
                <button className="w-full bg-red-600 hover:bg-orange-500 text-white font-bold py-2 px-4 rounded transition-colors flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                  </svg>
                  Add to cart
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>
    </>
  );
}