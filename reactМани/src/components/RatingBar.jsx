import { useState } from 'react';
import './RatingBar.css';

function RatingBar({ book }) {
  const [userRating, setUserRating] = useState(0);
  const [currentRating, setCurrentRating] = useState(book.rating);
  const [currentVotes, setCurrentVotes] = useState(book.votes);
  const [showNotification, setShowNotification] = useState(false);

  const percentage = (currentRating / 10) * 100;

  const handleVote = (score) => {
    if (userRating === score) {
      //сообщение, что уже голосовал так
      alert(`Вы уже оценили эту книгу на ${score} ⭐`);
      return;
    }
    
    //подсчёт рейтинга
    const newVotes = currentVotes + 1;
    const newRating = ((currentRating * currentVotes) + score) / newVotes;
    
    setUserRating(score);
    setCurrentRating(parseFloat(newRating.toFixed(1)));
    setCurrentVotes(newVotes);
    
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="rating-container">
        {showNotification && (
        <div className="vote-notification">
        Спасибо! Ваша оценка {userRating} учтена
        </div>
      )}

      <div className="rating-stars">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => (
          <span
            key={star}
            className={`star ${userRating >= star ? 'active' : ''}`}
            onClick={() => handleVote(star)}
          >
            ★
          </span>
        ))}
      </div>
      
      {/* SVG ПРОГРЕСС-БАР */}
      <div className="rating-bar-container">
        <svg className="rating-svg" width="100%" height="20" viewBox="0 0 200 20">
          <rect x="0" y="0" width="200" height="20" fill="#e0e0e0" rx="10" />
          <rect
            x="0"
            y="0"
            width={percentage * 2}
            height="20"
            fill="#ffc107"
            rx="10"
            className="bar-animate"
          />
        </svg>
        <span className="rating-value">{currentRating} / 10</span>
        <span className="rating-votes">({currentVotes} голосов)</span>
      </div>
    </div>
  );
}

export default RatingBar;