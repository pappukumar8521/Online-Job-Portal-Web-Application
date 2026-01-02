import React, { useState } from 'react';

const LoginPanel = ({ title, userType, onLogin, onRegisterClick, onForgotClick }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin(email, password);
    };

    return (
        <div className="classic-panel">
            <div className="classic-panel-header">{title}</div>
            <form onSubmit={handleSubmit}>
                <div className="classic-form-group">
                    <label className="classic-form-label">Email :</label>
                    <input
                        type="email"
                        className="classic-form-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="classic-form-group">
                    <label className="classic-form-label">Password :</label>
                    <input
                        type="password"
                        className="classic-form-input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                    <button type="submit" className="classic-btn">Login</button>
                </div>
                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                    <span className="classic-link" onClick={onRegisterClick}>
                        New {userType} ?
                    </span>
                    <br />
                    <span className="classic-link" onClick={onForgotClick}>
                        Forgot Password ?
                    </span>
                </div>
            </form>
        </div>
    );
};

export default LoginPanel;
