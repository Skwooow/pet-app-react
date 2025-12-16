import React from 'react';
import Header from '../components/Header';
import FooterNav from '../components/FooterNav';
import { Link } from 'react-router-dom';

const Activity = () => {
  return (
    <div className="activity-page">
      <Header showBack={true} title="Активность" />

      <div className="activity-page__period">
        Сегодня
      </div>

      <div className="activity-page__metrics">
        <Link to="#" className="activity-page__metric">
          Энергия покоя
          <div className="activity-page__value">609 ккал</div>
          <span className="activity-page__arrow">▶</span>
        </Link>

        <Link to="#" className="activity-page__metric">
          Энергия активности
          <div className="activity-page__value">81,2 ккал</div>
          <span className="activity-page__arrow">▶</span>
        </Link>

        <Link to="#" className="activity-page__metric">
          Шаги
          <div className="activity-page__value">2 431 шаг</div>
          <span className="activity-page__arrow">▶</span>
        </Link>

        <Link to="#" className="activity-page__metric">
          Дистанция ходьбы и бега
          <div className="activity-page__value">1,5 км</div>
          <span className="activity-page__arrow">▶</span>
        </Link>
      </div>

      <FooterNav />
    </div>
  );
};

export default Activity;