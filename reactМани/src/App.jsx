import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { COINS_DATA } from './data/coinsData';
import CoinGrid from './components/CoinGrid';
import AnimatedBackground from './components/AnimatedBackground';
import CartButton from './components/CartButton'; 
import Cart from './components/Cart'; 
import HeaderBackground from './components/HeaderBackground';
import LoginPage from './pages/LoginPage';
import NavMenu from './components/NavMenu';
import { getCurrentUser, logout } from './services/authService';
import CheckoutPage from './pages/CheckoutPage';
import Footer from './components/Footer';
import './App.css';

import AboutPage from './pages/AboutPage';
import HowToFindPage from './pages/HowToFindPage';
import ContactsPage from './pages/ContactsPage';
import CertificatesPage from './pages/CertificatesPage';
import HonorBoardPage from './pages/HonorBoardPage';
import GamePage from './pages/GamePage';

function MainApp() {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showLoginPage, setShowLoginPage] = useState(false);
  
  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = await getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
    };
    checkAuth();
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowLoginPage(false);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  const addToCart = (coin) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === coin.id);
      const currentQuantity = existing ? existing.quantity : 0;
      
      if (currentQuantity >= coin.stock) {
        return prev;
      }
      
      if (existing) {
        return prev.map(item =>
          item.id === coin.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...coin, quantity: 1 }];
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev =>
        prev.map(item => item.id === id ? { ...item, quantity } : item)
      );
    }
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (showLoginPage) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} onBack={() => setShowLoginPage(false)} />;
  }

  return (
    <div className="app-container">
      <AnimatedBackground imagePath="/back.png" />
      <HeaderBackground />
      
      <div className="content">
        <div className="app-header">
          <h1>Монетная жила</h1>
        </div>
        
        <div className="button-header">
          {user ? (
            <button className="logout-btn" onClick={handleLogout}>Выйти</button>
          ) : (
            <button className="login-btn" onClick={() => setShowLoginPage(true)}>
              Войти
            </button>
          )}
          <CartButton totalItems={totalItems} onClick={() => setIsCartOpen(true)} />
        </div>
        
        <NavMenu />
        
        <Routes>
          <Route path="/" element={<CoinGrid coins={COINS_DATA.all} onAddToCart={addToCart} cartItems={cartItems} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-to-find" element={<HowToFindPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/honor-board" element={<HonorBoardPage />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/checkout" element={
            <CheckoutPage 
              cartItems={cartItems} 
              totalPrice={cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
              onClearCart={clearCart}
            />
          } />
        </Routes>
      </div>
      
      <Cart 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
        onClose={() => setIsCartOpen(false)}
        isOpen={isCartOpen}
      />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}

export default App;