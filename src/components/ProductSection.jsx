import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductSection({ title, subtitle, items, actionLabel, showRating, onActionClick, detailPath, cartItems, removeFromCart }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="bg-white rounded-sm shadow-sm p-4">
        <div className="flex justify-between items-center mb-4 border-b pb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
          </div>
          {actionLabel && (
            <button className="bg-blue-600 text-white px-6 py-2 rounded-sm font-medium hover:bg-blue-700 transition-colors">
              {actionLabel}
            </button>
          )}
        </div>
        <div className={`grid gap-4 ${items.length > 4 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6' : 'grid-cols-2 md:grid-cols-4'}`}>
          {items.map((item) => {
            const isInCart = cartItems?.some((cartItem) => cartItem.id === item.id);
            return (
              <div key={item.id} className="group cursor-pointer p-3 hover:shadow-lg transition-shadow rounded-sm border border-transparent hover:border-gray-200">
                <div className="text-center mb-3 group-hover:scale-110 transition-transform">
                  {typeof item.image === 'string' && item.image.startsWith('http') ? (
                    <img src={item.image} alt={item.name} className="mx-auto h-28 w-full object-contain" />
                  ) : (
                    <div className="text-6xl">{item.image}</div>
                  )}
                </div>
                <h3 className="font-medium text-gray-800 text-sm mb-1 truncate">{item.name}</h3>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-gray-900">{item.price}</span>
                  <span className="text-xs text-gray-400 line-through">{item.originalPrice}</span>
                </div>
                <span className="text-xs text-green-600 font-semibold">{item.discount}</span>
                {showRating && item.rating && (
                  <div className="flex items-center gap-1 mt-2">
                    <span className="bg-green-600 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      {item.rating} ★
                    </span>
                  </div>
                )}
                {detailPath && (
                  <Link
                    to={`${detailPath}/${item.id}`}
                    className="mt-3 inline-block text-blue-600 text-sm font-semibold hover:text-blue-700"
                  >
                    View Details
                  </Link>
                )}
                {isInCart && removeFromCart ? (
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="w-full mt-3 bg-red-600 text-white py-2 rounded-sm font-medium hover:bg-red-700"
                  >
                    Remove from Cart
                  </button>
                ) : onActionClick ? (
                  <button
                    onClick={() => onActionClick(item)}
                    className="w-full mt-3 bg-blue-600 text-white py-2 rounded-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-700"
                  >
                    Add to Cart
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
