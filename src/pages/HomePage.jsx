// src/pages/HomePage.jsx
import { Link } from "react-router";
import {
  MdShoppingBag,
  MdStar,
  MdLocalShipping,
  MdPayment,
  MdSecurity,
} from "react-icons/md";

function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-amber-50 to-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2 text-5xl font-bold text-slate-900">
              <span>JUMIA</span>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-white animate-pulse">
                <MdStar className="text-3xl" />
              </span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-amber-600">Jumia</span>
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover amazing deals on thousands of products across electronics,
            fashion, groceries, and more. Shop smart, fast, and secure with
            Jumia.
          </p>

          <Link to="/products">
            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-amber-500 rounded-full hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <MdShoppingBag className="mr-2 text-2xl" />
              Start Shopping
              <span className="absolute inset-0 overflow-hidden rounded-full">
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              </span>
            </button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Shop With Us?
            </h2>
            <p className="text-gray-600 text-lg">
              We provide the best shopping experience with these amazing
              benefits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 hover:shadow-lg transition-shadow rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <MdLocalShipping className="text-3xl text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">
                Free shipping on all orders over $50. Fast and reliable
                delivery.
              </p>
            </div>

            <div className="text-center p-6 hover:shadow-lg transition-shadow rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <MdPayment className="text-3xl text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">
                Multiple secure payment options. Your money is always safe.
              </p>
            </div>

            <div className="text-center p-6 hover:shadow-lg transition-shadow rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <MdSecurity className="text-3xl text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Our customer support team is here to help you anytime.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Preview Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-gray-600 text-lg">
              Check out our most popular items
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Product Card 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <div className="text-6xl">🛍️</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Electronics
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  Latest gadgets and devices
                </p>
                <p className="text-amber-600 font-bold">Shop Now →</p>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <div className="text-6xl">👕</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Fashion</h3>
                <p className="text-gray-600 text-sm mb-2">
                  Trendy clothing and accessories
                </p>
                <p className="text-amber-600 font-bold">Shop Now →</p>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <div className="text-6xl">🛋️</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Home & Living
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  Furniture and home decor
                </p>
                <p className="text-amber-600 font-bold">Shop Now →</p>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <div className="text-6xl">📱</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Mobiles & Tablets
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  Smartphones and tablets
                </p>
                <p className="text-amber-600 font-bold">Shop Now →</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link to="/products">
              <button className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors">
                View All Products
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="py-16 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of happy customers who shop with us daily
          </p>
          <Link to="/products">
            <button className="px-8 py-3 bg-white text-amber-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
              Browse Products
            </button>
          </Link>
        </div>
      </div>

      {/* Simple Version with Just the Button - Guaranteed to Work */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Click the button below to see all products
          </h2>
          <Link to="/products">
            <button className="px-12 py-6 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 shadow-md text-white font-bold rounded-lg text-2xl transition duration-200 transform hover:scale-105">
              See Products List
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
