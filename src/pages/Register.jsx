import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [breed, setBreed] = useState('Такса гладкошёрстная');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); //отменяет перезагрузку страницы

    //сохраняем данные
    const userData = {
      lastName,
      firstName,
      breed,
      dogName: 'Барни',
      timestamp: new Date().toISOString(),
    };

    //сохраняем временно
    localStorage.setItem('petUser', JSON.stringify(userData));
    console.log('Пользователь зарегистрирован:', userData);

    navigate('/dashboard');
  };

  return (
    <div className="register-page">
      <header className="register-page__header">
        <button
          onClick={() => navigate(-1)} //возврат назад
          className="register-page__back-button"
          aria-label="Назад"
        >
          ←
        </button>
      </header>

      <div className="register-page__avatar">👤🐾</div>

      <form className="register-page__form" onSubmit={handleSubmit}>
        <label className="register-page__label">
          Фамилия
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Фонина"
            className="register-page__input"
            required
          />
        </label>

        <label className="register-page__label">
          Имя
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Екатерина"
            className="register-page__input"
            required
          />
        </label>

        <label className="register-page__label">
          Порода
          <select
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
            className="register-page__select"
          >
            <option>Такса гладкошёрстная</option>
            <option>Лабрадор</option>
            <option>Пудель</option>
            <option>Чихуахуа</option>
            <option>Немецкая овчарка</option>
          </select>
        </label>

        <button type="submit" className="register-page__submit-button">
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};

export default Register;