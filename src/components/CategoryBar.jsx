import React from 'react';

export default function CategoryBar({ categories }) {
  return (
    <div className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between overflow-x-auto gap-4 scrollbar-hide">
          {categories.map((cat) => (
            <button key={cat.name} className="flex flex-col items-center min-w-20 hover:text-blue-600 transition-colors group">
              <span className="text-3xl mb-1 group-hover:scale-110 transition-transform">{cat.icon}</span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">{cat.name}</span>
              <span className="text-xs text-green-600 font-medium">{cat.discount}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
