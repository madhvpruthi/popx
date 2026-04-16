import React, { useState } from 'react';

const Login = ({ navigate }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormFilled = email.trim() !== "" && password.trim() !== "";

  const handleLogin = (e) => {
    e.preventDefault();
    if (isFormFilled) {
      navigate("profile");
    }
  };

  return (
    <div className="screen-container screen-content">
      <h1 className="heading-secondary">
        Signin to your<br />PopX account
      </h1>
      
      <p className="subtext" style={{ marginBottom: "32px" }}>
        Enter your email and password to access your dashboard.
      </p>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        <button
          type="submit"
          className={`btn btn-primary ${!isFormFilled ? 'disabled' : ''}`}
          disabled={!isFormFilled}
          style={{ marginTop: "12px" }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
