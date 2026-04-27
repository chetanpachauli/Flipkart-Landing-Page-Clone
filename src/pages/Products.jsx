import React, { useEffect, useState } from 'react';
import ProductSection from '../components/ProductSection';
import Footer from '../components/Footer';

function mapApiProduct(item) {
  return {
    id: item.id,
    name: item.title,
    price: `₹${Math.round(item.price * 82).toLocaleString()}`,
    originalPrice: `₹${Math.round(item.price * 105 * 82).toLocaleString()}`,
    discount: item.rating?.rate ? `${Math.min(60, Math.round(15 + (5 - item.rating.rate) * 10))}% off` : 'Great deal',
    image: item.image,
    rating: item.rating?.rate,
    description: item.description,
    category: item.category,
  };
}

export default function Products({ addToCart, cartItems, removeFromCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data.map(mapApiProduct));
      } catch (err) {
        setError('Unable to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 rounded-sm bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900">Shop All Products</h1>
          <p className="text-gray-600 mt-2">Real product data loaded from Fake Store API.</p>
        </div>
        {loading ? (
          <div className="rounded-sm bg-white p-8 shadow-sm text-center text-gray-600">Loading products…</div>
        ) : error ? (
          <div className="rounded-sm bg-red-50 p-8 shadow-sm text-center text-red-700">{error}</div>
        ) : (
          <ProductSection
            title="Shop"
            items={products}
            actionLabel="View All"
            showRating
            onActionClick={addToCart}
            removeFromCart={removeFromCart}
            cartItems={cartItems}
            detailPath="/product"
          />
        )}
      </div>
      <Footer />
    </div>
  );
}
