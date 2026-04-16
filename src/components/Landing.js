import React from 'react';

const Landing = ({ navigate }) => {
  return (
    <div className="screen-container">
      <div style={{ flex: 1 }} />

      <div className="screen-content">
        <h1 className="heading-main">Welcome to PopX</h1>
        <p className="subtext">
          Join our community to explore more features and connect with others. Sign up to get started!
        </p>

        <button 
          className="btn btn-primary" 
          onClick={() => navigate("signup")}
        >
          Create Account
        </button>

        <button 
          className="btn btn-secondary"
          onClick={() => navigate("login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Landing;
