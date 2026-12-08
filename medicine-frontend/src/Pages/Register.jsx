
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Register.css';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await axios.post(
        'http://localhost:8080/api/auth/register',
        formData
      );

      setSuccess('Account created successfully! Redirecting to login...');

      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (err) {
      if (err.response) {
        setError(
          err.response.data.message ||
          'Registration failed. Please check your details.'
        );
      } else if (err.request) {
        setError(
          'Unable to connect to the server. Please check whether Spring Boot is running.'
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <section className="register-visual">

        <Link to="/" className="register-brand">
          ✚ Medi<span>Find</span>
        </Link>

        <div className="register-visual-content">
          <span className="register-tag">YOUR HEALTHCARE PARTNER</span>

          <h1>
            Better healthcare,
            <span> made simpler.</span>
          </h1>

          <p>
            Join MediFind to discover medicines, connect with pharmacies
            and reserve your medicines conveniently.
          </p>

          <div className="register-illustration">
            <div className="register-orbit orbit-one"></div>
            <div className="register-orbit orbit-two"></div>
            <div className="register-pill">💊</div>
            <span className="register-plus">✚</span>
          </div>
        </div>

        <div className="register-visual-footer">
          © 2026 MediFind. Your health, our priority.
        </div>

      </section>

      <section className="register-form-side">

        <div className="register-form-wrapper">

          <Link to="/" className="register-mobile-brand">
            ✚ Medi<span>Find</span>
          </Link>

          <div className="register-heading">
            <span className="register-eyebrow">GET STARTED TODAY</span>

            <h2>Create your account</h2>

            <p>
              Enter your details to become part of MediFind.
            </p>
          </div>

          <form className="register-form" onSubmit={handleRegister}>

            <div className="register-field">
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="register-email">Email Address</label>

              <input
                id="register-email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="phone">Phone Number</label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="register-password">Password</label>

              <div className="register-password-wrapper">
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <small>Use at least 8 characters.</small>
            </div>

            {error && (
              <div className="register-message register-error" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="register-message register-success" role="status">
                {success}
              </div>
            )}

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>

          </form>

          <div className="register-login-text">
            Already have an account?
            {' '}
            <Link to="/login">Sign In</Link>
          </div>

          <div className="register-security-note">
            🔒 Your information is securely protected.
          </div>

        </div>

      </section>

    </div>
  );
}

export default Register;
