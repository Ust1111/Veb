// src/components/NavMenu.jsx
import { useNavigate, useLocation } from 'react-router-dom';
import './NavMenu.css';

function NavMenu() {
  const navigate = useNavigate();
  const location = useLocation();

  const sections = [
    { id: '/', name: 'Главная' },
    { id: '/about', name: 'О нас' },
    { id: '/how-to-find', name: 'Как найти' },
    { id: '/contacts', name: 'Контакты' },
    { id: '/certificates', name: 'Сертификаты' },
    { id: '/honor-board', name: 'Доска почёта' },
    { id: '/game', name: 'Игра' }
  ];

  const handleClick = (path) => {
    navigate(path);
  };

  return (
    <nav className="nav-menu">
      <div className="nav-container">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`nav-link ${location.pathname === section.id ? 'active' : ''}`}
            onClick={() => handleClick(section.id)}
          >
            {section.name}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default NavMenu;