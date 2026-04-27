import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CartSummary from './components/CartSummary';
import Home from './pages/Home';
import Products from './pages/Products';
import CartPage from './pages/CartPage';
import ProductDetail from './pages/ProductDetail';
import { categories, deals, fashionDeals } from './data/productData';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredDeals = deals.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.price.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.discount.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    setShowCart(true);
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const toggleCart = () => {
    setShowCart((prev) => !prev);
  };

  const allProducts = [...deals, ...fashionDeals];

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          cartCount={cart.length}
          onCartClick={toggleCart}
        />
        {showCart && <CartSummary cartItems={cart} onClose={toggleCart} removeFromCart={removeFromCart} />}
        <Routes>
          <Route
            path="/"
            element={
              <Home
                categories={categories}
                filteredDeals={filteredDeals}
                fashionDeals={fashionDeals}
                addToCart={addToCart}
                cartItems={cart}
                removeFromCart={removeFromCart}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Products
                addToCart={addToCart}
                cartItems={cart}
                removeFromCart={removeFromCart}
              />
            }
          />
          <Route
            path="/cart"
            element={<CartPage cartItems={cart} removeFromCart={removeFromCart} />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetail products={allProducts} addToCart={addToCart} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
