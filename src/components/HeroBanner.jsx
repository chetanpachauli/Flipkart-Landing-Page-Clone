import React from 'react';
import { Link } from 'react-router-dom';

export default function HeroBanner() {
  return (
    <div className="bg-linear-to-r from-blue-600 via-blue-700 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-bold mb-3">Big Billion Days</h1>
            <p className="text-xl md:text-2xl mb-4 text-blue-100">India's Biggest Sale is LIVE! 🎉</p>
            <p className="text-lg text-yellow-300 font-semibold mb-6">Up to 80% Off on Everything</p>
            <Link
              to="/products"
              className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-sm font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg inline-block"
            >
              Shop Now →
            </Link>
          </div>
          <div className="text-8xl md:text-9xl animate-bounce">🛍️</div>
        </div>
      </div>
    </div>
  );
}
