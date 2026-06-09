import MapComponent from '../components/MapComponent';
import './HowToFindPage.css';

function HowToFindPage() {
  return (
    <div className="page-container">
      <h2>Как нас найти</h2>
      
      <div className="address-info">
        <div className="address-card">
          <h3>Адрес</h3>
          <p>г. Москва, ул. Большая Семёновская, д. 38</p>
          <p>Московский Политехнический Университет</p>
        </div>
        
        <div className="metro-info">
          <h3>Как добраться</h3>
          <ul>
            <li><strong>Метро Электрозаводская</strong> — выход к университету, 5 минут пешком</li>
            <li><strong>Метро Бауманская</strong> — 10 минут пешком через Семёновскую набережную</li>
            <li><strong>МЦК Электрозаводская</strong> — переход на метро</li>
          </ul>
        </div>
        
        <div className="transport-info">
          <h3>Общественный транспорт</h3>
          <p>Автобусы: Т25, Т32, 40, 59, 78</p>
          <p>Трамваи: 37, 45</p>
          <p>Троллейбус: 88</p>
        </div>
      </div>
      
      <MapComponent />
      
      <div className="contact-info">
        <h3>Контактные данные</h3>
        <p>Склад: +7 (495) 123-45-67</p>
        <p>Email: info@test.ru</p>
        <p>Режим работы: Пн-Пт 10:00 - 18:00</p>
      </div>
    </div>
  );
}

export default HowToFindPage;