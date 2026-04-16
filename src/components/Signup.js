import React, { useState } from 'react';

const Signup = ({ navigate }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "yes",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("profile");
  };

  return (
    <div className="screen-content-scroll">
      <h1 className="heading-secondary" style={{ marginBottom: "28px" }}>
        Create your<br />PopX account
      </h1>

      <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="form-group">
          <label className="form-label">Full Name*</label>
          <input
            type="text"
            className="form-input"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder="John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Phone number*</label>
          <input
            type="tel"
            className="form-input"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Marico"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email address*</label>
          <input
            type="email"
            className="form-input"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="johndoe@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password*</label>
          <input
            type="password"
            className="form-input"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Enter password"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Company name</label>
          <input
            type="text"
            className="form-input"
            name="company"
            value={formData.company}
            onChange={handleInputChange}
            placeholder="Marico"
          />
        </div>

        <div className="radio-group">
          <p>Are you an Agency?*</p>
          <div className="radio-options">
            <label className="radio-label">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                className="radio-input"
                checked={formData.isAgency === "yes"}
                onChange={handleInputChange}
              />
              Yes
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="isAgency"
                value="no"
                className="radio-input"
                checked={formData.isAgency === "no"}
                onChange={handleInputChange}
              />
              No
            </label>
          </div>
        </div>

        <div style={{ marginTop: "auto" }}>
          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
