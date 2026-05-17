// src/pages/CheckoutPage.jsx
import { useNavigate } from 'react-router-dom';
import './Pages.css';

function CheckoutPage({ cartItems, totalPrice, onClearCart }) {
  const navigate = useNavigate();

  const handleConfirmOrder = () => {
    alert('Заказ оформлен! Спасибо за покупку.');
    onClearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="page-container">
        <h2>Оформление заказа</h2>
        <p>Корзина пуста. Добавьте монеты для оформления заказа.</p>
        <button className="back-to-shop" onClick={() => navigate('/')}>
          Вернуться в магазин
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Оформление заказа</h2>
      
      <div className="checkout-items">
        <h3>Ваш заказ:</h3>
        {cartItems.map(item => (
          <div key={item.id} className="checkout-item">
            <span>{item.title}</span>
            <span>{item.quantity} шт. x {item.price} ₽ = {item.price * item.quantity} ₽</span>
          </div>
        ))}
        <div className="checkout-total">
          <strong>Итого: {totalPrice} ₽</strong>
        </div>
      </div>
      
      <div className="checkout-form">
        <h3>Данные для доставки</h3>
        <input type="text" placeholder="ФИО" />
        <input type="text" placeholder="Адрес доставки" />
        <input type="tel" placeholder="Телефон" />
        <input type="email" placeholder="Email" />
        
        <div className="checkout-buttons">
          <button className="confirm-btn" onClick={handleConfirmOrder}>
            Подтвердить заказ
          </button>
          <button className="back-btn" onClick={() => navigate('/')}>
            Вернуться назад
          </button>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;