// src/components/Footer.jsx
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Монетная жила</h3>
          <p>Коллекционные монеты со всего мира</p>
          <p>Только подлинные экземпляры с сертификатами</p>
        </div>
        
        <div className="footer-section">
          <h3>Контакты</h3>
          <p>Email: info@coinvein.ru</p>
          <p>Телефон: +7 (495) 123-45-67</p>
          <p>Адрес: г. Москва, ул. Коллекционная, д. 15</p>
        </div>
        
        <div className="footer-section">
          <h3>Режим работы</h3>
          <p>Пн-Пт: 10:00 - 19:00</p>
          <p>Сб: 11:00 - 17:00</p>
          <p>Вс: выходной</p>
        </div>
        
        <div className="footer-section">
          <h3>Мы в соцсетях</h3>
          <div className="social-links">
            <a href="#" className="social-link">Telegram</a>
            <a href="#" className="social-link">VK</a>
            <a href="#" className="social-link">WhatsApp</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© {currentYear} Монетная жила. Все права защищены.</p>
      </div>
    </footer>
  );
}

export default Footer;