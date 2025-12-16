// src/pages/Dashboard.jsx
import React, { useEffect, useState, useRef } from 'react';
import Header from '../components/Header';
import FooterNav from '../components/FooterNav';

const Dashboard = () => {
    const [scheduleText, setScheduleText] = useState('');
    const [sleepText, setSleepText] = useState('');
    const isMounted = useRef(false);

    //загружаем при первом рендере
    useEffect(() => {
      if (!isMounted.current) {
        try {
          const raw = localStorage.getItem('dashboardData');
          if (raw) {
            const data = JSON.parse(raw);
            if (typeof data.scheduleText === 'string') setScheduleText(data.scheduleText);
            if (typeof data.sleepText === 'string') setSleepText(data.sleepText);
          }
        } catch (e) { console.warn('Не удалось загрузить данные дашборда'); }
        isMounted.current = true;
      }
    }, []);

    //сохраняем при каждом изменении
    useEffect(() => {
      //не сохраняем при первом рендере, если состояние ещё не загружено
      if (!isMounted.current) return;

      try {
        const data = { scheduleText, sleepText };
        localStorage.setItem('dashboardData', JSON.stringify(data));
        console.log('Сохранено в localStorage:', data);
      }   catch (e) {
        console.error('Ошибка сохранения:', e);
      }
    }, [scheduleText, sleepText]);

    //сохраняем при входе на всякий пожарный
    useEffect(() => {
      const handleBeforeUnload = () => {
        try {
          localStorage.setItem('dashboardData', JSON.stringify({ scheduleText, sleepText }));
        } catch (e) {
          console.warn('Не удалось сохранить при выходе');
        }
      };

      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [scheduleText, sleepText]);

    return (
      <div className="dashboard-page">
        <Header showBack={false} title="Главная" />
        <div className="dashboard-page__avatar">🐾</div>

        <div className="dashboard-page__section">
          <label className="dashboard-page__label">
            Расписание
            <select className="dashboard-page__select">
              <option>Утро</option>
              <option>День</option>
              <option>Вечер</option>
            </select>
          </label>
          <input
            type="text"
            className="dashboard-page__input"
            value={scheduleText}
            onChange={(e) => setScheduleText(e.target.value)}
            placeholder="Например: кормление, прогулка"
          />
        </div>

        <div className="dashboard-page__section">
          <label className="dashboard-page__label">
            Сон
            <select className="dashboard-page__select">
              <option>Хороший</option>
              <option>Средний</option>
              <option>Плохой</option>
            </select>
          </label>
          <input
            type="text"
            className="dashboard-page__input"
            value={sleepText}
            onChange={(e) => setSleepText(e.target.value)}
            placeholder="Комментарий"
          />
        </div>
        <FooterNav />
      </div>
    );
  };

export default Dashboard;