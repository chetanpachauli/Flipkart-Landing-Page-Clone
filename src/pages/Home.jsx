import React from 'react';
import CategoryBar from '../components/CategoryBar';
import HeroBanner from '../components/HeroBanner';
import ProductSection from '../components/ProductSection';
import Footer from '../components/Footer';

export default function Home({ categories, filteredDeals, fashionDeals, addToCart, cartItems, removeFromCart }) {
  return (
    <>
      <CategoryBar categories={categories} />
      <HeroBanner />
      <ProductSection
        title="Deals of the Day"
        items={filteredDeals}
        actionLabel="View All"
        showRating
        onActionClick={addToCart}
        removeFromCart={removeFromCart}
        cartItems={cartItems}
        detailPath="/product"
      />
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-linear-to-r from-pink-500 to-rose-500 rounded-sm p-6 text-white">
            <h3 className="text-xl font-bold mb-2">Fashion Deals</h3>
            <p className="text-pink-100 mb-3">50-80% Off on Top Brands</p>
            <button className="bg-white text-pink-600 px-4 py-2 rounded-sm font-semibold text-sm">Shop Now</button>
          </div>
          <div className="bg-linear-to-r from-green-500 to-emerald-500 rounded-sm p-6 text-white">
            <h3 className="text-xl font-bold mb-2">Electronics Sale</h3>
            <p className="text-green-100 mb-3">Lowest Prices Ever</p>
            <button className="bg-white text-green-600 px-4 py-2 rounded-sm font-semibold text-sm">Explore</button>
          </div>
          <div className="bg-linear-to-r from-orange-500 to-amber-500 rounded-sm p-6 text-white">
            <h3 className="text-xl font-bold mb-2">Home & Furniture</h3>
            <p className="text-orange-100 mb-3">Up to 70% Off</p>
            <button className="bg-white text-orange-600 px-4 py-2 rounded-sm font-semibold text-sm">View Deals</button>
          </div>
        </div>
      </section>
      <ProductSection
        title="Top Fashion Deals"
        subtitle="Minimum 50% Off"
        items={fashionDeals}
        actionLabel="View All"
        onActionClick={addToCart}
        removeFromCart={removeFromCart}
        cartItems={cartItems}
        detailPath="/product"
      />
      <section className="bg-white py-8 mt-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🚚</span>
              <div>
                <h4 className="font-semibold text-gray-800">Free Delivery</h4>
                <p className="text-sm text-gray-500">On orders above ₹499</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-4xl">🔄</span>
              <div>
                <h4 className="font-semibold text-gray-800">Easy Returns</h4>
                <p className="text-sm text-gray-500">7-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-4xl">💳</span>
              <div>
                <h4 className="font-semibold text-gray-800">Secure Payment</h4>
                <p className="text-sm text-gray-500">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-4xl">🎁</span>
              <div>
                <h4 className="font-semibold text-gray-800">Best Offers</h4>
                <p className="text-sm text-gray-500">Great deals everyday</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
