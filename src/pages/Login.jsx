import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-page__decoration">
        <div className="login-page__paw login-page__paw--top-left">🐾</div>
        <div className="login-page__paw login-page__paw--top-middle">🐾</div>
        <div className="login-page__heart-bone"> ❤️🦴 </div>
        <div className="login-page__paw login-page__paw--bottom-middle">🐾</div>
        <div className="login-page__paw login-page__paw--bottom-right">🐾</div>
      </div>

      <div className="login-page__buttons">
        <button className="login-page__button">Войти</button>
        <Link to="/register" className="login-page__button login-page__button--secondary"> Зарегистрироваться </Link>
      </div>
    </div>
  );
};

export default Login;