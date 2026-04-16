import React from 'react';

const Profile = () => {
  return (
    <div className="screen-container">
      <div className="profile-header">
        <h2>Account Settings</h2>
      </div>

      <div className="profile-body">
        <div className="profile-info">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              <svg viewBox="0 0 64 64" width="100%" height="100%">
                <rect width="64" height="64" fill="#d4a89a" />
                <ellipse cx="32" cy="26" rx="12" ry="13" fill="#b07860" />
                <ellipse cx="32" cy="58" rx="20" ry="16" fill="#b07860" />
              </svg>
            </div>
            <div className="camera-badge">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                <path d="M12 15.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm7-12h-1.8l-1.5-2H8.3L6.8 3.2H5A3 3 0 0 0 2 6.2v11.6A3 3 0 0 0 5 20.8h14a3 3 0 0 0 3-3V6.2a3 3 0 0 0-3-3z" />
              </svg>
            </div>
          </div>

          <div>
            <h3 className="profile-name">Madhav</h3>
            <p className="profile-email">madhav@gmail.com</p>
          </div>
        </div>

        <p className="profile-desc">
          Passionate developer focusing on interactive web experiences and modern UI design. Constantly learning and exploring new technologies to build better products.
        </p>

        <div className="dashed-divider" />
      </div>
    </div>
  );
};

export default Profile;
