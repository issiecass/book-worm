import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [loginName, setLoginName] = useState('');
  const [loginPassword, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const doLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        body: JSON.stringify({ login: loginName, password: loginPassword }),
        headers: { 'Content-Type': 'application/json' },
      });
      const res = JSON.parse(await response.text());
      if (res.id <= 0) {
        setMessage('Username or password is incorrect.');
      } else {
        localStorage.setItem('user_data', JSON.stringify({
          firstName: res.firstName,
          lastName: res.lastName,
          id: res.id,
        }));
        navigate('/home');
      }
    } catch {
      setMessage('Could not connect to the server. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-logo">Cozy Reading</h1>
          <p className="login-tagline">your reading space</p>
        </div>
        <div className="login-divider" />
        <p className="login-prompt">Welcome back</p>
        <form onSubmit={doLogin}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              className="form-input"
              placeholder="your username"
              value={loginName}
              onChange={e => setLoginName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={loginPassword}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="login-btn">Sign In</button>
        </form>
        {message && <p className="login-error">{message}</p>}
      </div>
    </div>
  );
};

export default LoginPage;
