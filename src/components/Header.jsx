import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ showBack = false, title = '', onBack }) => {
  return (
    <header className="header">
      {showBack ? (
        <button
          className="header__back-button"
          onClick={onBack || (() => window.history.back())}
          aria-label="Назад"
        >
          ←
        </button>
      ) : (
        <div className="header__placeholder" style={{ width: '0', padding: '0' }}></div>
      )}
      <h1 className="header__title">{title}</h1>
      <div className="header__icons">
        <button className="header__icon" aria-label="Уведомления">🔔</button>
        <button className="header__icon" aria-label="Настройки">⚙️</button>
        <button className="header__icon" aria-label="Профиль">👤</button>
      </div>
    </header>
  );
};

export default Header;