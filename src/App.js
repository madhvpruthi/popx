import React, { useState } from 'react';
import './App.css';
import Landing from './components/Landing';
import Login from './components/Login';
import Signup from './components/Signup';
import Profile from './components/Profile';

function App() {
  const [currentScreen, setCurrentScreen] = useState("landing");

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case "landing":
        return <Landing navigate={setCurrentScreen} />;
      case "login":
        return <Login navigate={setCurrentScreen} />;
      case "signup":
        return <Signup navigate={setCurrentScreen} />;
      case "profile":
        return <Profile />;
      default:
        return <Landing navigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="app-wrapper">
      <div className="phone-container">
        {renderActiveScreen()}
      </div>
    </div>
  );
}

export default App;