import './Cart.css';
import { useNavigate } from 'react-router-dom';

function Cart({ items, onUpdateQuantity, onRemove, onClear, onClose, isOpen }) {
  const navigate = useNavigate();
  if (!isOpen) return null;

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const handleCheckout = () => {
      onClose();
      navigate('/checkout');
    };
  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Корзина</h3>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>
        
        {items.length === 0 ? (
          <p className="cart-empty">Корзина пуста</p>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <p>{item.price} ₽</p>
                  </div>
                  
                  <div className="cart-item-controls">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}>+</button>
                    <button onClick={() => onRemove(item.id)}>
                      <img src="/корзина.png" alt="Удалить" style={{ width: '18px', height: '18px' }} />
                    </button>
                  </div>
                  
                  <div className="cart-item-total">
                    {item.price * item.quantity} ₽
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-footer">
              <div className="cart-total">
                <strong>Итого:</strong> {totalPrice} ₽
              </div>
              <button className="clear-cart" onClick={onClear}>Очистить</button>
              <button className="clear-cart" onClick={handleCheckout}>Оформить заказ</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;