import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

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

export default function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const found = products.find((item) => String(item.id) === id);
    if (found) {
      setProduct(found);
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Product fetch failed');
        }
        const item = await response.json();
        setProduct({
          id: item.id,
          name: item.title,
          price: `₹${Math.round(item.price * 82).toLocaleString()}`,
          originalPrice: `₹${Math.round(item.price * 105 * 82).toLocaleString()}`,
          discount: item.rating?.rate ? `${Math.min(60, Math.round(15 + (5 - item.rating.rate) * 10))}% off` : 'Great deal',
          image: item.image,
          rating: item.rating?.rate,
          description: item.description,
          category: item.category,
        });
      } catch (err) {
        setError('Unable to load this product.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, products]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto rounded-sm bg-white p-8 shadow-sm text-center text-gray-600">
          Loading product details…
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto rounded-sm bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Product not found</h2>
          <p className="text-gray-600 mb-4">{error || 'Unable to find this product.'}</p>
          <Link to="/" className="inline-block rounded-sm bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Go back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-sm bg-white p-6 shadow-sm">
            <div className="text-center text-8xl mb-6">{product.image}</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.discount}</p>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-bold text-gray-900">{product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
              )}
            </div>
            {product.rating && (
              <div className="mb-4 inline-flex items-center gap-2 rounded-sm bg-green-600 px-3 py-1 text-white text-sm">
                <span>{product.rating} ★</span>
                <span>Top rated</span>
              </div>
            )}
            <p className="text-gray-700 leading-relaxed">
              Experience premium shopping with great deals, fast delivery, and trusted quality.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => addToCart(product)}
                className="rounded-sm bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
              >
                Add to Cart
              </button>
              <Link
                to="/"
                className="rounded-sm bg-gray-200 px-6 py-3 text-gray-900 hover:bg-gray-300"
              >
                Back to Home
              </Link>
            </div>
          </div>
          <aside className="rounded-sm bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Price Details</h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span>Price</span>
                <span>{formatPrice(parsePrice(product.price))}</span>
              </div>
              {product.originalPrice && (
                <div className="flex justify-between">
                  <span>Original</span>
                  <span className="text-gray-500 line-through">{formatPrice(parsePrice(product.originalPrice))}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Discount</span>
                <span className="text-green-600 font-semibold">{product.discount}</span>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>{formatPrice(parsePrice(product.price))}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
