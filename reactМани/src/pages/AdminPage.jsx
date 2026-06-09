import { useState } from 'react';
import './AdminPage.css';

function AdminPage({ coins, onRestock }) {
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [amount, setAmount] = useState(1);

  const handleRestock = (coinId) => {
    const coin = coins.find(c => c.id === coinId);
    if (coin && amount > 0 && amount <= 100) {
      onRestock(coinId, amount);
      alert(`${coin.title}: +${amount} шт. Теперь в наличии: ${coin.stock + amount}`);
      setAmount(1);
      setSelectedCoin(null);
    }
  };

  return (
    <div className="admin-page">
      <h2>Админ-панель</h2>
      <p className="admin-subtitle">Пополнение стока монет</p>
      
      <div className="admin-coins-list">
        <div className="admin-header">
          <div>Монета</div>
          <div>Остаток</div>
          <div>Действие</div>
        </div>
        
        {coins.map(coin => (
          <div key={coin.id} className="admin-row">
            <div className="coin-title">{coin.title}</div>
            <div className={`coin-stock ${coin.stock === 0 ? 'zero' : ''}`}>
              {coin.stock} шт.
            </div>
            <div>
              {selectedCoin === coin.id ? (
                <div className="restock-form">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value) || 1)}
                  />
                  <button onClick={() => handleRestock(coin.id)}>✅</button>
                  <button onClick={() => setSelectedCoin(null)}>❌</button>
                </div>
              ) : (
                <button 
                  className="restock-admin-btn"
                  onClick={() => setSelectedCoin(coin.id)}
                >
                  Пополнить
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPage;