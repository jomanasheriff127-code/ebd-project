import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed');
        return;
      }

      // Save token so other pages can authenticate requests
      sessionStorage.setItem('token', data.token);
      window.dispatchEvent(new Event('auth-change'));

      // Go to the homepage after login
      navigate('/');
    } catch (err) {
      setError('Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-image login-image">
        <div className="auth-image-text">
          <p>THE ART OF RENTING</p>
          <h2>Every occasion deserves a little magic.</h2>
        </div>
      </div>

      <div className="auth-content">
        <div className="auth-box">
          <p className="eyebrow">WELCOME BACK</p>
          <h1>Log in to Rentique.</h1>

          <p className="auth-description">
            Your next favorite look is waiting for you.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            {error && (
              <p role="alert" style={{ color: '#a33d37', fontSize: '13px' }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="dark-btn form-btn"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Log In →'}
            </button>
          </form>

          <p className="form-note">
            Your wardrobe, your style, your Rentique account.
          </p>

          <p className="auth-switch">
            New to Rentique?{' '}
            <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
