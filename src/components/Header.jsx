import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ searchQuery, setSearchQuery, cartCount, onCartClick }) {
  return (
    <header className="bg-blue-600 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Logo */}
          <div className="flex flex-col items-center">
            <Link to="/" className="text-white text-2xl font-bold italic">
              Flipkart
            </Link>
            <span className="text-xs text-gray-200 flex items-center gap-1">
              Explore <span className="text-yellow-300">Plus</span> ⭐
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 min-w-50 max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands and more"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 px-4 pr-12 rounded-3xl bg-white text-sm focus:outline-none"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600">
                🔍
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex items-center gap-6 text-white text-sm font-medium">
              <button className="hover:text-gray-200 flex items-center gap-1 bg-white text-blue-600 px-8 py-2 rounded-sm font-semibold">
              Login
            </button>
            <Link to="/products" className="hover:text-gray-200 hidden md:block">
              Shop
            </Link>
            <Link to="/cart" className="hover:text-gray-200 hidden lg:block">
              Cart Page
            </Link>
            <button className="hover:text-gray-200 relative" onClick={onCartClick}>
              🛒 Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-blue-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
