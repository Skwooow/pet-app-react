import React from 'react';

const Icon = ({ name, className = '' }) => {
  const icons = {
    paw: '🐾',
    heart: '❤️',
    bone: '🦴',
    user: '👤',
    back: '←',
    menu: '☰',
    home: '🏠',
    video: '📹',
    settings: '⚙️',
    bell: '🔔',
  };

  return <span className={`icon ${className}`}>{icons[name] || ''}</span>;
};

export default Icon;