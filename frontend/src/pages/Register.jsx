import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Registration failed');
        return;
      }

      // Save the login token
      sessionStorage.setItem('token', data.token);
      
      window.dispatchEvent(new Event('auth-change'));

      // Redirect to homepage
      navigate('/');
    } catch (err) {
      setError('Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-image register-image">
        <div className="auth-image-text">
          <p>JOIN THE RENTIQUE COMMUNITY</p>
          <h2>More style. Less commitment.</h2>
        </div>
      </div>

      <div className="auth-content">
        <div className="auth-box">
          <p className="eyebrow">YOUR STYLE JOURNEY STARTS HERE</p>
          <h1>Join Rentique.</h1>

          <p className="auth-description">
            Create your account and discover a smarter way to dress.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="register-name">Full Name</label>
            <input
              id="register-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />

            <label htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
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
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <p className="form-note">
            Join the community. Share your style.
          </p>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
