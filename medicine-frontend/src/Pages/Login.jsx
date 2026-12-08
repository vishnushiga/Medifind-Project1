
import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    const emailPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(email.trim())) {
      setError('Enter a valid email address, for example vishnu@gmail.com.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/login',
        {
          email: email.trim().toLowerCase(),
          password
        }
      );

      const data = response.data?.data || response.data;

      const token = data.accessToken;

      if (!token) {
        setError('Authentication token missing. Please try again.');
        return;
      }

      const user = data.user || {
        name: email.split('@')[0],
        email: email.trim().toLowerCase()
      };

      localStorage.setItem('accessToken', token);
      localStorage.setItem('user', JSON.stringify(user));

      setSuccess(`Welcome back, ${user.name || 'User'}!`);

      // Navigate to homepage after successful login
      window.location.href = '/';

    } catch (err) {
      console.error('Login failed:', err);

      if (err.response) {
        setError(
          err.response.data?.message ||
          'Invalid email or password. Please try again.'
        );
      } else {
        setError(
          'Unable to connect to the server. Please check Spring Boot.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <section className="login-visual">

        <Link to="/login" className="login-brand">
          ✚ Medi<span>Find</span>
        </Link>

        <div className="login-visual-content">
          <h1>
            Your health journey
            <span> starts here.</span>
          </h1>

          <p>
            Discover medicines, connect with trusted pharmacies
            and manage your reservations with MediFind.
          </p>

          <div className="login-illustration">💊</div>
        </div>

        <div className="login-visual-footer">
          © 2026 MediFind. Your health, our priority.
        </div>

      </section>

      <section className="login-form-side">

        <div className="login-form-wrapper">

          <Link to="/login" className="login-mobile-brand">
            ✚ Medi<span>Find</span>
          </Link>

          <div className="login-heading">
            <span className="login-eyebrow">WELCOME BACK</span>
            <h2>Sign in to MediFind</h2>
            <p>Enter your account details to continue.</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>

            <div className="login-field">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" style={{ color: '#dc3545', fontSize: '13px' }}>
                {error}
              </div>
            )}

            {success && (
              <div role="status" style={{ color: '#15803d', fontSize: '13px' }}>
                {success}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>

          </form>

          <div className="login-register-text">
            Don't have an account?{' '}
            <Link to="/register">Create an account</Link>
          </div>

          <div className="login-security-note">
            🔒 Your account information is securely protected.
          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;
