// src/pages/HonorBoardPage.jsx
import { useState, useEffect } from 'react';
import { getTopBuyers } from '../services/purchaseService';
import './HonorBoardPage.css';

function HonorBoardPage() {
  const [topBuyers, setTopBuyers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTopBuyers = () => {
      const buyers = getTopBuyers();
      setTopBuyers(buyers);
      setIsLoading(false);
    };
    loadTopBuyers();
  }, []);

  if (isLoading) {
    return (
      <div className="page-container">
        <h2>Доска почёта</h2>
        <p>Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>🏆 Доска почёта</h2>
      <p className="board-subtitle">Лучшие коллекционеры по сумме покупок</p>
      
      {topBuyers.length === 0 ? (
        <div className="empty-board">
          <p>Пока нет покупателей. Будьте первым!</p>
        </div>
      ) : (
        <div className="honor-board">
          <div className="board-header">
            <div className="rank-col">Место</div>
            <div className="name-col">Коллекционер</div>
            <div className="items-col">Монет куплено</div>
            <div className="spent-col">Потрачено</div>
          </div>
          
          {topBuyers.map((buyer, index) => (
            <div key={index} className={`board-row ${index === 0 ? 'winner' : ''}`}>
              <div className="rank-col">
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index > 2 && `${index + 1}.`}
              </div>
              <div className="name-col">{buyer.userName}</div>
              <div className="items-col">{buyer.totalItems} шт.</div>
              <div className="spent-col">{buyer.totalSpent.toLocaleString()} ₽</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HonorBoardPage;