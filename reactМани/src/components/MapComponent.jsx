// src/components/MapComponent.jsx
import './MapComponent.css';

function MapComponent() {
  return (
    <div className="map-container">
      <iframe
        src="https://yandex.ru/map-widget/v1/?um=constructor%3A1&source=constructor&ll=37.596768%2C55.809451&z=18&pt=37.596768,55.809451,pm2rdm"
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        title="Карта Московского Политеха"
        className="map-iframe"
      />
    </div>
  );
}

export default MapComponent;