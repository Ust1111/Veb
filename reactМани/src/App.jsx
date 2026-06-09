import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import AdminPage from './pages/AdminPage';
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
  const [isAdmin, setIsAdmin] = useState(false);
  
  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = await getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
        // Проверка на админа (по email)
        if (currentUser.email === 'u@example.com') {
          setIsAdmin(true);
        }
      }
    };
    checkAuth();
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Восстанавливаем остатки из localStorage при загрузке
  useEffect(() => {
    const savedStock = localStorage.getItem('coinsStock');
    if (savedStock) {
      const stockMap = JSON.parse(savedStock);
      COINS_DATA.all.forEach(coin => {
        if (stockMap[coin.id] !== undefined) {
          coin.stock = stockMap[coin.id];
          coin.isAvailable = coin.stock > 0;
        }
      });
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    if (userData.email === 'u@example.com') {
      setIsAdmin(true);
    }
    setShowLoginPage(false);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setIsAdmin(false);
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

  // Обновление остатков после заказа
  const updateStockAfterOrder = () => {
    cartItems.forEach(cartItem => {
      const coin = COINS_DATA.all.find(c => c.id === cartItem.id);
      if (coin) {
        coin.stock -= cartItem.quantity;
        if (coin.stock <= 0) {
          coin.isAvailable = false;
        }
      }
    });
    
    const stockMap = {};
    COINS_DATA.all.forEach(coin => {
      stockMap[coin.id] = coin.stock;
    });
    localStorage.setItem('coinsStock', JSON.stringify(stockMap));
    clearCart();
  };

  // Функция пополнения стока (для админа)
  const restockCoin = (coinId, amount) => {
    const coin = COINS_DATA.all.find(c => c.id === coinId);
    if (coin) {
      coin.stock += amount;
      if (coin.stock > 0) {
        coin.isAvailable = true;
      }
      const stockMap = {};
      COINS_DATA.all.forEach(c => {
        stockMap[c.id] = c.stock;
      });
      localStorage.setItem('coinsStock', JSON.stringify(stockMap));
    }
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
        
        <NavMenu isAdmin={isAdmin} />
        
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
              onUpdateStock={updateStockAfterOrder}
              user={user}
            />
          } />
          <Route path="/admin" element={
            isAdmin ? <AdminPage coins={COINS_DATA.all} onRestock={restockCoin} /> : <Navigate to="/" />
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