import { useState, useRef } from 'react'; 
import './Coin3D.css';

function Coin3D({ coin, onSpin, onAddToCart, cartItems }) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [isCentered, setIsCentered] = useState(false); 
  const [showDetails, setShowDetails] = useState(false); 
  const audioRef = useRef(null);
  const cartAudioRef = useRef(null);

  const getSound = () => {
    if (audioRef.current === null) {
      audioRef.current = new Audio('/музыка/монетка.mp3'); 
    }
    if (cartAudioRef.current === null) {
      cartAudioRef.current = new Audio('/музыка/корзина.mp3');
    }
    return audioRef.current;
  };

  const playSound = () => {
    try {
      const sound = getSound();
      sound.pause();
      sound.currentTime = 0;
      sound.play().catch(e => console.log('Звук не воспроизвёлся:', e));
    } catch (e) {
      console.log('Звук не поддерживается:', e);
    }
  };
  
  const playCartSound = () => {
    try {
      const sound = new Audio('/музыка/корзина.mp3');
      sound.volume = 0.5;
      sound.play().catch(e => console.log('Звук корзины не воспроизвёлся:', e));
    } catch (e) {
      console.log('Звук корзины не поддерживается:', e);
    }
  };

  const handleClick = () => {
    if (isSpinning || isCentered) return; // если уже в центре — не кликается
    
    setIsSpinning(true);
    playSound(); 
    
    setTimeout(() => {
      setIsSpinning(false);
      setIsCentered(true);  // ← ОСТАЁТСЯ В ЦЕНТРЕ
      setShowDetails(true); // ← ПОКАЗЫВАЕМ ХАРАКТЕРИСТИКИ
      if (onSpin) onSpin(coin.id);
    }, 500);
  };

  const handleClose = () => {
    setIsCentered(false);
    setShowDetails(false);
    document.body.classList.remove('has-centering-coin');
  };
const getCurrentQuantity = () => {
    const item = cartItems?.find(item => item.id === coin.id);
    return item ? item.quantity : 0;
  };
  const currentQuantity = getCurrentQuantity();
  const isOutOfStock = !coin.isAvailable || currentQuantity >= (coin.stock || 1);

  return (
    <>
      {/* Затемняющий оверлей для закрытия */}
      {showDetails && (
        <div className="details-overlay" onClick={handleClose}></div>
      )}
      
      <div 
        className={`coin-container ${isCentered ? 'centered' : ''}`}
        onClick={handleClick}
      >
        <div className={`coin ${isSpinning ? 'spin' : ''}`}>
          <img 
            src={coin.image || '/марио.png'} 
            alt={coin.title}
            className="coin-image"
          />
        </div>
      </div>
      
      {/* ПРЯМОУГОЛЬНИК С ХАРАКТЕРИСТИКАМИ */}
      {showDetails && (
        <div className="coin-details-panel open" onClick={(e) => e.stopPropagation()}>
          
          <div className="details-content">
            {/* Картинка монеты слева */}
            <div className="details-image">
              <img 
                src={coin.image || '/марио.png'} 
                alt={coin.title}
              />
            </div>
            
            {/* Текст характеристик справа */}
            <div className="details-info">
              <h3>{coin.title}</h3>
              <p><strong>Название:</strong> {coin.name}</p>
              <p><strong>Страна:</strong> {coin.country}</p>
              <p><strong>Год:</strong> {coin.year}</p>
              <p><strong>Металл:</strong> {coin.metal}</p>
              <p><strong>Вес:</strong> {coin.weight}</p>
              <p><strong>Диаметр:</strong> {coin.diameter}</p>
              <p><strong>Цена:</strong> {coin.price.toLocaleString()} ₽</p>
             <div className="coin-details-rating">у {coin.votes} в избранных</div>
              <button 
                className="add-to-cart-from-details"
                onClick={() => {
                  if (currentQuantity >= (coin.stock || 1)) {
                    alert(`"${coin.title}" больше нет в наличии (доступно: ${coin.stock || 1})`);
                    return;
                  }
                  
                  playCartSound();
                  onAddToCart(coin);
                }}
                disabled={!coin.isAvailable || currentQuantity >= (coin.stock || 1)} 
              >
                {coin.isAvailable ? 'Добавить в коллекцию' : 'Продана'}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="coin-buttons">
        <button 
          className="cart-icon-btn"
          onClick={(e) => {
            e.stopPropagation();
      
            // ← ДОБАВЬ ПРОВЕРКУ: если нет товара, звук НЕ ИГРАЕТ
            if (currentQuantity >= (coin.stock || 1)) {
              alert(`"${coin.title}" больше нет в наличии (доступно: ${coin.stock || 1})`);
              return;
            }
            
            playCartSound();   
            onAddToCart(coin);
          }}
          disabled={isOutOfStock}
        >
          🛒
        </button>
      </div>
    </>
  );
}

export default Coin3D;