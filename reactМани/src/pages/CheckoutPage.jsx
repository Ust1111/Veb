import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { addPurchase } from '../services/purchaseService';
import './Pages.css';

function CheckoutPage({ cartItems, totalPrice, onUpdateStock, user }) {
  const navigate = useNavigate();
  const hasSetEmail = useRef(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    phone: '',
    email: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && user.email && !hasSetEmail.current && !formData.email) {
      hasSetEmail.current = true;
      setFormData(prev => ({
        ...prev,
        email: user.email
      }));
    }
  }, [user, formData.email]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Введите ФИО';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Введите адрес доставки';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Введите номер телефона';
    } else {
      const phoneClean = formData.phone.replace(/[\s()-]/g, '');
      if (!/^[\d+]\d{10,14}$/.test(phoneClean)) {
        newErrors.phone = 'Введите корректный номер телефона';
      }
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Введите email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirmOrder = () => {
    if (!validateForm()) {
      alert('Пожалуйста, заполните все поля корректно');
      return;
    }
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      onUpdateStock();
      addPurchase(user, cartItems, totalPrice);
      alert('Заказ оформлен! Спасибо за покупку.');
      navigate('/');
      setIsSubmitting(false);
    }, 500);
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
        
        <div className="form-group">
          <input
            type="text"
            name="fullName"
            placeholder="ФИО"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'error' : ''}
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>
        
        <div className="form-group">
          <input
            type="text"
            name="address"
            placeholder="Адрес доставки"
            value={formData.address}
            onChange={handleChange}
            className={errors.address ? 'error' : ''}
          />
          {errors.address && <span className="error-text">{errors.address}</span>}
        </div>
        
        <div className="form-group">
          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'error' : ''}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>
        
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            readOnly={!!(user && user.email)}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
          {user && user.email && (
            <small className="email-hint">Email автоматически подставлен из вашего аккаунта</small>
          )}
        </div>
        
        <div className="checkout-buttons">
          <button 
            className="confirm-btn" 
            onClick={handleConfirmOrder}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Обработка...' : 'Подтвердить заказ'}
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