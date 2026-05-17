
import Coin3D from './Coin3D';
import './CoinGrid.css';

function CoinGrid({ coins, onSpin, onAddToCart, cartItems }) {
  if (!coins || coins.length === 0) {
    return <p className="no-coins">Монет не найдено</p>;
  }

  return (
    <div className="coin-grid">
      {coins.map((coin) => (
        <div key={coin.id} className="coin-cell">
          <Coin3D coin={coin} onSpin={onSpin} onAddToCart={onAddToCart} cartItems={cartItems} />
          <div className="coin-title">{coin.title}</div>
        </div>
      ))}
    </div>
  );
}

export default CoinGrid;