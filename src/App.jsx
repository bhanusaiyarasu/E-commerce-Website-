import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Pages/Home'
import Shop from './components/Pages/Shop'
import Cart from './components/Pages/Cart'
import Contact from './components/Pages/Contact'
import Login from './components/Pages/Login'
import Register from './components/Pages/Register'
import About from './components/Pages/About'
import Termsofservice from './components/Pages/Termsofservice'
import Address from './components/Pages/Address'
import Checkout from './components/Pages/Checkout'
import TrackShipment from './components/Pages/TrackShipment'
import Header from './components/Header'
import Footer from './components/Footer'
import './index.css'

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  return (
    <>
      <Header cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} cartItems={cartItems} updateQuantity={updateQuantity} />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} cartItems={cartItems} updateQuantity={updateQuantity} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart cartItems={cartItems} removeItem={removeFromCart} updateQuantity={updateQuantity} />} />
        <Route path="/address" element={<Address />} />
        <Route path="/checkout" element={<Checkout cartItems={cartItems} />} />
        <Route path="/track-shipment" element={<TrackShipment cartItems={cartItems} />} />
        <Route path="/termsofservice" element={<Termsofservice />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
      </Routes>
      <Footer />
    </>
  )
} 

export default App
