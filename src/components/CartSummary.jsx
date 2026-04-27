import React from 'react';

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

export default function CartSummary({ cartItems, onClose, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + parsePrice(item.price), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl overflow-hidden rounded-sm bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-900">Cart Summary</h2>
          <button
            onClick={onClose}
            className="rounded-sm bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Close
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <p className="text-gray-600">Your cart is empty. Add products to see them here.</p>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex items-center justify-between rounded-sm border border-gray-100 p-4">
                  <div>
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.discount}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-gray-900">{item.price}</span>
                    {removeFromCart && (
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-sm bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="border-t border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between text-gray-900">
            <span className="font-semibold">Total</span>
            <span className="text-lg font-bold">{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
