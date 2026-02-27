import React from 'react';

const Profile = ({ user }) => {
    if (!user) {
        return <div className="container section">Loading...</div>;
    }

    return (
        <div className="container section">
            <div className="profile-wrapper">
                <div className="profile-header">
                    <div className="profile-avatar">
                        <span>{user.name ? user.name[0].toUpperCase() : 'U'}</span>
                    </div>
                    <div className="profile-info">
                        <h1>{user.name}</h1>
                        <p className="email">{user.email}</p>
                        <div className="profile-badge">Member</div>
                    </div>
                </div>

                <div className="profile-content">
                    <div className="profile-section">
                        <h3>Account Details</h3>
                        <div className="detail-row">
                            <span className="label">Name</span>
                            <span className="value">{user.name}</span>
                        </div>
                        <div className="detail-row">
                            <span className="label">Email</span>
                            <span className="value">{user.email}</span>
                        </div>
                        <div className="detail-row">
                            <span className="label">Account ID</span>
                            <span className="value">{user._id || user.id || 'N/A'}</span>
                        </div>
                        <div className="detail-row">
                            <span className="label">Login Method</span>
                            <span className="value">{(user.googleId && user.password) ? ('Password and Google SSO'):user.googleId?('Google SSO'):('Password')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
