import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Videos from './pages/Videos';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import HealthCategory from './pages/HealthCategory';
import Activity from './pages/Activity';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* основные маршруты */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/health" element={<HealthCategory />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/videos" element={<Videos />} />

        {/*редирект на главную при неизвестном пути*/}
        <Route path="*" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;