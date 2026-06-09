// src/services/purchaseService.js

// Ключ для localStorage
const STORAGE_KEY = 'purchases';

// Получить все покупки
export const getPurchases = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
};

// Сохранить покупку
export const addPurchase = (user, cartItems, totalPrice) => {
  const purchases = getPurchases();
  const newPurchase = {
    id: Date.now(),
    userId: user?.id || 'guest_' + Date.now(),
    userName: user?.username || user?.email || 'Гость',
    userEmail: user?.email || '',
    date: new Date().toISOString(),
    items: cartItems.map(item => ({
      id: item.id,
      title: item.title,
      quantity: item.quantity,
      price: item.price
    })),
    totalPrice: totalPrice
  };
  
  purchases.push(newPurchase);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(purchases));
  return newPurchase;
};

// Получить топ покупателей
export const getTopBuyers = () => {
  const purchases = getPurchases();
  const userTotals = {};
  
  purchases.forEach(purchase => {
    const userId = purchase.userId;
    if (!userTotals[userId]) {
      userTotals[userId] = {
        userName: purchase.userName,
        userEmail: purchase.userEmail,
        totalSpent: 0,
        totalItems: 0,
        lastPurchase: purchase.date
      };
    }
    userTotals[userId].totalSpent += purchase.totalPrice;
    userTotals[userId].totalItems += purchase.items.reduce((sum, item) => sum + item.quantity, 0);
    if (new Date(purchase.date) > new Date(userTotals[userId].lastPurchase)) {
      userTotals[userId].lastPurchase = purchase.date;
    }
  });
  
  // Сортируем по сумме покупок (от большего к меньшему)
  return Object.values(userTotals).sort((a, b) => b.totalSpent - a.totalSpent);
};