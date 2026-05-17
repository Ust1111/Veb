import './CartButton.css';

function CartButton({ totalItems, onClick }) {
  return (
    <button className="cart-button" onClick={onClick}>
      Корзина
      {totalItems > 0 && (
        <span className="cart-badge">{totalItems}</span>
      )}
    </button>
  );
}

export default CartButton;