import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './components/Pages/Home'
import Shop from './components/Pages/Shop'
import ProductDetail from './components/Pages/ProductDetail'
import Wishlist from './components/Pages/Wishlist'
import Account from './components/Pages/Account'
import Compare from './components/Pages/Compare'
import Journal from './components/Pages/Journal'
import CareGuide from './components/Pages/CareGuide'
import Faq from './components/Pages/Faq'
import Cart from './components/Pages/Cart'
import Contact from './components/Pages/Contact'
import Login from './components/Pages/Login'
import Register from './components/Pages/Register'
import About from './components/Pages/About'
import Termsofservice from './components/Pages/Termsofservice'
import PolicyPage from './components/Pages/PolicyPage'
import Address from './components/Pages/Address'
import Checkout from './components/Pages/Checkout'
import TrackShipment from './components/Pages/TrackShipment'
import NotFound from './components/Pages/NotFound'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import CompareBar from './components/CompareBar'
import './index.css'

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const writeStorage = (key, value) => {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, JSON.stringify(value))
    }
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

const matchesCartTarget = (item, targetKey) => {
  if (typeof targetKey === 'number') {
    return item.id === targetKey
  }
  return (item.cartItemId || `${item.id}`) === String(targetKey)
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function App() {
  const [cartItems, setCartItems] = useState(() => readStorage('hh_cart', []))
  const [deliveryDetails, setDeliveryDetails] = useState(() => readStorage('hh_delivery', null))
  const [orders, setOrders] = useState(() => {
    const storedOrders = readStorage('hh_orders', null)
    if (Array.isArray(storedOrders)) return storedOrders
    const legacyOrder = readStorage('hh_last_order', null)
    return legacyOrder ? [legacyOrder] : []
  })
  const [wishlistIds, setWishlistIds] = useState(() => readStorage('hh_wishlist', []))
  const [compareIds, setCompareIds] = useState(() => readStorage('hh_compare', []))
  const [user, setUser] = useState(() => readStorage('hh_user', null))
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false)

  useEffect(() => {
    writeStorage('hh_cart', cartItems)
  }, [cartItems])

  useEffect(() => {
    writeStorage('hh_delivery', deliveryDetails)
  }, [deliveryDetails])

  useEffect(() => {
    writeStorage('hh_orders', orders)
    writeStorage('hh_last_order', orders[0] || null)
  }, [orders])

  useEffect(() => {
    writeStorage('hh_wishlist', wishlistIds)
  }, [wishlistIds])

  useEffect(() => {
    writeStorage('hh_compare', compareIds)
  }, [compareIds])

  useEffect(() => {
    writeStorage('hh_user', user)
  }, [user])

  const addToCart = (product, quantity = 1, variant = null) => {
    const resolvedVariant = variant || product.variants?.[0] || null
    const cartItemId = `${product.id}::${resolvedVariant || 'default'}`

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) =>
          (item.cartItemId || `${item.id}::${item.variant || 'default'}`) === cartItemId
      )
      if (existingItem) {
        return prevItems.map((item) =>
          (item.cartItemId || `${item.id}::${item.variant || 'default'}`) === cartItemId
            ? { ...item, cartItemId, quantity: item.quantity + quantity }
            : item
        )
      }
      return [
        ...prevItems,
        {
          ...product,
          variant: resolvedVariant,
          cartItemId,
          quantity
        }
      ]
    })
  }

  const removeFromCart = (targetKey) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !matchesCartTarget(item, targetKey))
    )
  }

  const updateQuantity = (targetKey, delta) => {
    setCartItems((prevItems) => {
      let updatedOne = false
      return prevItems.flatMap((item) => {
        if (updatedOne || !matchesCartTarget(item, targetKey)) return [item]
        updatedOne = true
        const nextQuantity = item.quantity + delta
        return nextQuantity <= 0 ? [] : [{ ...item, quantity: nextQuantity }]
      })
    })
  }

  const toggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }

  const toggleCompare = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId)
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), productId]
      }
      return [...prev, productId]
    })
  }

  const addCompareId = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev
      if (prev.length >= 3) return [...prev.slice(1), productId]
      return [...prev, productId]
    })
  }

  const removeCompareId = (productId) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId))
  }

  const clearCompare = () => setCompareIds([])

  const placeOrder = ({ address, coordinates, paymentMethod }) => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const tax = subtotal * 0.08
    const total = subtotal + tax
    const orderNumber = Math.floor(1000 + Math.random() * 9000)
    const year = new Date().getFullYear()
    const order = {
      id: `#HH-${orderNumber}-${year}`,
      items: cartItems,
      subtotal,
      tax,
      total,
      address,
      coordinates,
      paymentMethod,
      placedAt: new Date().toISOString()
    }
    setOrders((prev) => [order, ...prev])
    setCartItems([])
    return order
  }

  const handleLogout = () => {
    setUser(null)
  }

  const openCart = () => setCartDrawerOpen(true)

  return (
    <>
      <ScrollManager />
      <Header
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        user={user}
        onLogout={handleLogout}
        onOpenCart={openCart}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              cartItems={cartItems}
              updateQuantity={updateQuantity}
              onOpenCart={openCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
            />
          }
        />
        <Route
          path="/shop"
          element={
            <Shop
              addToCart={addToCart}
              cartItems={cartItems}
              updateQuantity={updateQuantity}
              onOpenCart={openCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetail
              addToCart={addToCart}
              updateQuantity={updateQuantity}
              onOpenCart={openCart}
              cartItems={cartItems}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlistIds={wishlistIds}
              cartItems={cartItems}
              onAddToCart={addToCart}
              onUpdateQuantity={updateQuantity}
              onOpenCart={openCart}
              onToggleWishlist={toggleWishlist}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
            />
          }
        />
        <Route
          path="/account"
          element={
            <Account
              user={user}
              onLogout={handleLogout}
              orders={orders}
              deliveryDetails={deliveryDetails}
              wishlistIds={wishlistIds}
              cartItems={cartItems}
            />
          }
        />
        <Route
          path="/compare"
          element={
            <Compare
              compareIds={compareIds}
              onAddCompareId={addCompareId}
              onRemoveCompare={removeCompareId}
              onClearCompare={clearCompare}
              onAddToCart={addToCart}
              onOpenCart={openCart}
            />
          }
        />
        <Route
          path="/journal"
          element={<Journal onAddToCart={addToCart} onOpenCart={openCart} />}
        />
        <Route path="/care-guide" element={<CareGuide />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              removeItem={removeFromCart}
              updateQuantity={updateQuantity}
            />
          }
        />
        <Route
          path="/address"
          element={
            <Address
              cartItems={cartItems}
              savedDelivery={deliveryDetails}
              onSaveDelivery={setDeliveryDetails}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              savedDelivery={deliveryDetails}
              onPlaceOrder={placeOrder}
            />
          }
        />
        <Route path="/track-shipment" element={<TrackShipment orders={orders} />} />
        <Route path="/termsofservice" element={<Termsofservice />} />
        <Route path="/terms" element={<Termsofservice />} />
        <Route path="/terms-and-conditions" element={<Termsofservice />} />
        <Route path="/shipping-returns" element={<PolicyPage policyKey="shipping" />} />
        <Route path="/privacy-policy" element={<PolicyPage policyKey="privacy" />} />
        <Route path="/cookie-policy" element={<PolicyPage policyKey="cookies" />} />
        <Route path="/login" element={<Login onAuthSuccess={setUser} />} />
        <Route path="/register" element={<Register onAuthSuccess={setUser} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CompareBar
        compareIds={compareIds}
        onRemoveCompare={removeCompareId}
        onClearCompare={clearCompare}
      />
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeFromCart}
      />
    </>
  )
}

export default App
