import React, { useState } from 'react';
import './App.css';
import Home from './Home';
import Profile from './Profile';
import Settings from './Settings';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="mobile-container">
      <div className="top-bar">
        <span>9:41</span>
        <span>📶 🔋</span>
      </div>

      <div className="screen">
        {activeTab === 'home' && <Home />}
        {activeTab === 'profile' && <Profile />}
        {activeTab === 'settings' && <Settings />}
      </div>

      <div className="bottom-tabs">
        <button
          className={`tab ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <span className="icon">🏠</span>
          <span>Home</span>
        </button>
        <button
          className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <span className="icon">👤</span>
          <span>Profile</span>
        </button>
        <button
          className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <span className="icon">⚙️</span>
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
}

export default App;