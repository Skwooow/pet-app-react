import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import FooterNav from '../components/FooterNav';
import { Link } from 'react-router-dom';

const HealthCategory = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    //читаем данные из локал сторедж
    const saved = localStorage.getItem('petUser');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        console.warn('Ошибка чтения данных пользователя');
      }
    }
  }, []);

  return (
    <div className="health-category-page">
      <Header showBack={true} title="Здоровье" />

      <div className="health-category-page__avatar">
        👤🐾
      </div>

      {user ? (
        <div className="health-category-page__user-name"> {user.lastName} {user.firstName} </div>
      ) : (
        <div className="health-category-page__user-name">Пользователь</div>
      )}

      <div className="health-category-page__category-title"> Категория Здоровья </div>

      <div className="health-category-page__list">
        <Link to="/videos" className="health-category-page__item"> Обучающий контент <span className="health-category-page__arrow">▶</span></Link>
        <Link to="/activity" className="health-category-page__item"> Активность <span className="health-category-page__arrow">▶</span></Link>
      </div>
      <FooterNav />
    </div>
  );
};

export default HealthCategory;