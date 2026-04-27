import React from 'react';
import { Link } from 'react-router-dom';

function parsePrice(price) {
  return Number(price.replace(/[^0-9]/g, '')) || 0;
}

function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CartPage({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + parsePrice(item.price), 0);

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
            <p className="text-gray-600 mt-1">Review items in your cart and proceed to checkout.</p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-sm bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>
        {cartItems.length === 0 ? (
          <div className="rounded-sm bg-white p-10 shadow-sm text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Browse our shop and add items to your cart.</p>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-sm bg-yellow-400 px-6 py-3 text-blue-900 font-semibold hover:bg-yellow-300"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="rounded-sm bg-white p-4 shadow-sm sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.discount}</p>
                </div>
                <div className="mt-3 flex items-center gap-3 sm:mt-0">
                  <span className="font-semibold text-gray-900">{item.price}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-sm bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="rounded-sm bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-gray-900">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
