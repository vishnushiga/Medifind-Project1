
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  Link
} from 'react-router-dom';

import { useEffect, useState } from 'react';

import './App.css';

import Login from './pages/Login';
import Register from './pages/Register';
import Medicines from './pages/Medicines';
import MedicineDetails from './pages/MedicineDetails';
import ReservationHistory from './pages/ReservationHistory';
import PharmacyDashboard from './pages/PharmacyDashboard';

import api from './services/api';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('accessToken');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function Logout() {
  useEffect(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
  }, []);

  return <Navigate to="/login" replace />;
}

function HomePage() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/medicines');

        const medicineData = Array.isArray(response.data)
          ? response.data
          : response.data.content || [];

        setMedicines(medicineData);
      } catch (err) {
        console.error('Medicine loading error:', err);

        if (err.response?.status === 401) {
          setError('Your session has expired. Please log in again.');
        } else {
          setError('Unable to load medicines. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, []);

  const filteredMedicines = medicines.filter((medicine) => {
    const search = searchTerm.toLowerCase();

    return (
      medicine.name?.toLowerCase().includes(search) ||
      medicine.description?.toLowerCase().includes(search) ||
      medicine.manufacturer?.toLowerCase().includes(search) ||
      medicine.pharmacyName?.toLowerCase().includes(search) ||
      medicine.city?.toLowerCase().includes(search)
    );
  });

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  const formatPrice = (price) => {
    if (price === null || price === undefined) {
      return 'Price unavailable';
    }

    return Number(price).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR'
    });
  };

  return (
    <div className="app">

      <header className="navbar">

        <Link className="logo" to="/">
          <span className="logo-icon">✚</span>
          Medi<span>Find</span>
        </Link>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#medicines">Medicines</a>
          <a href="#pharmacies">Pharmacies</a>
          <a href="#about">About</a>
          <Link to="/my-reservations">My Reservations</Link>
          <Link to="/pharmacy-dashboard">Pharmacy Dashboard</Link>
        </nav>

        <div className="nav-buttons">
          <span className="welcome-user">
            Hi, {user?.name || 'User'}
          </span>

          <button className="login-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

      </header>

      <main>

        <section className="hero" id="home">

          <div className="hero-content">

            <span className="tagline">
              YOUR HEALTH. OUR PRIORITY.
            </span>

            <h1>
              Healthcare made
              <span> simpler for everyone.</span>
            </h1>

            <p>
              Discover medicines, check real-time availability
              at pharmacies and reserve what you need without
              unnecessary visits.
            </p>

            <div className="search-box">

              <input
                type="text"
                placeholder="Search medicines..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <button
                onClick={() =>
                  document.getElementById('medicines')?.scrollIntoView({
                    behavior: 'smooth'
                  })
                }
              >
                Search Medicines →
              </button>

            </div>

            <div className="hero-note">
              ✓ Easy discovery &nbsp; ✓ Trusted pharmacies &nbsp; ✓ Simple reservations
            </div>

          </div>

          <div className="hero-visual">

            <div className="medical-circle">
              <span>💊</span>
              <span className="plus-symbol">✚</span>
            </div>

            <div className="floating-card">
              <strong>{medicines.length}+</strong>
              <span>Medicines available</span>
            </div>

            <div className="floating-badge">
              <span>✓</span> Health made easier
            </div>

          </div>

        </section>

        <section className="features">

          <div className="feature">
            <span>🔍</span>
            <div>
              <h3>Find Medicines</h3>
              <p>Search medicines easily</p>
            </div>
          </div>

          <div className="feature">
            <span>🏥</span>
            <div>
              <h3>Find Pharmacies</h3>
              <p>Explore registered stores</p>
            </div>
          </div>

          <div className="feature">
            <span>📦</span>
            <div>
              <h3>Reserve Medicines</h3>
              <p>Save time with reservations</p>
            </div>
          </div>

        </section>

        <section className="categories" id="about">

          <div className="section-heading">
            <span>EXPLORE</span>
            <h2>Healthcare at your fingertips</h2>
            <p>Everything you need, all in one place.</p>
          </div>

          <div className="category-grid">

            <div className="category-card">
              <span>💊</span>
              <h3>Pain Relief</h3>
              <p>Everyday medicine discovery</p>
            </div>

            <div className="category-card">
              <span>🍊</span>
              <h3>Vitamins</h3>
              <p>Explore vitamin products</p>
            </div>

            <div className="category-card">
              <span>🧴</span>
              <h3>Personal Care</h3>
              <p>Personal healthcare essentials</p>
            </div>

            <div className="category-card">
              <span>🌿</span>
              <h3>Healthcare</h3>
              <p>Explore healthcare products</p>
            </div>

          </div>

        </section>

        <section className="medicines" id="medicines">

          <div className="section-heading">
            <span>DISCOVER</span>
            <h2>Available Medicines</h2>
            <p>Medicines registered by pharmacies on MediFind.</p>
          </div>

          {loading && (
            <p style={{ textAlign: 'center', padding: '30px' }}>
              Loading medicines...
            </p>
          )}

          {!loading && error && (
            <p style={{ textAlign: 'center', padding: '30px', color: '#dc2626' }}>
              {error}
            </p>
          )}

          {!loading && !error && medicines.length === 0 && (
            <p style={{ textAlign: 'center', padding: '30px' }}>
              No medicines have been added yet.
            </p>
          )}

          {!loading && !error && medicines.length > 0 && filteredMedicines.length === 0 && (
            <p style={{ textAlign: 'center', padding: '30px' }}>
              No medicines found for "{searchTerm}".
            </p>
          )}

          {!loading && !error && filteredMedicines.length > 0 && (

            <div className="medicine-grid">

              {filteredMedicines.map((medicine) => (

                <article className="medicine-card" key={medicine.id}>

                  <div className="medicine-icon">💊</div>

                  <span className="stock-label">
                    {medicine.quantity > 0
                      ? `${medicine.quantity} in stock`
                      : 'Out of stock'}
                  </span>

                  <h3>{medicine.name}</h3>

                  <p>{medicine.description || 'Medicine details unavailable'}</p>

                  <p className="pharmacy-name">
                    {medicine.pharmacyName || 'Registered pharmacy'}
                  </p>

                  {medicine.city && <p>{medicine.city}</p>}

                  <div className="medicine-bottom">

                    <strong>{formatPrice(medicine.price)}</strong>

                    <button
                      onClick={() => navigate(`/medicines/${medicine.id}`)}
                    >
                      View Details →
                    </button>

                  </div>

                </article>

              ))}

            </div>

          )}

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button
              className="login-btn"
              onClick={() => navigate('/medicines')}
            >
              Explore All Medicines →
            </button>
          </div>

        </section>

        <section className="pharmacy-section" id="pharmacies">

          <div>
            <span>FOR PHARMACY OWNERS</span>

            <h2>
              Bring your pharmacy online with MediFind.
            </h2>

            <p>
              Manage your medicine inventory and help customers
              discover medicines available at your pharmacy.
            </p>
          </div>

          <button onClick={() => navigate('/pharmacy-dashboard')}>
            Open Pharmacy Dashboard →
          </button>

        </section>

        <section className="about-section">

          <span>ABOUT MEDIFIND</span>

          <h2>Making medicine discovery easier.</h2>

          <p>
            MediFind connects customers with pharmacies so they
            can discover medicine availability and make reservations
            more conveniently.
          </p>

        </section>

      </main>

      <footer className="footer">

        <div className="footer-main">

          <div className="footer-brand">

            <Link className="logo footer-logo" to="/">
              <span className="logo-icon">✚</span>
              Medi<span>Find</span>
            </Link>

            <p>
              Making medicine discovery and pharmacy
              connections simpler.
            </p>

          </div>

          <div className="footer-column">
            <h3>Platform</h3>
            <a href="#home">Home</a>
            <a href="#medicines">Medicines</a>
            <a href="#pharmacies">Pharmacies</a>
            <Link to="/my-reservations">My Reservations</Link>
            <Link to="/pharmacy-dashboard">Pharmacy Dashboard</Link>
          </div>

          <div className="footer-column">
            <h3>Resources</h3>
            <a href="#documentation">Documentation</a>
            <a href="#api">API Information</a>
            <a href="#help">Help Center</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-column">
            <h3>Connect With Us</h3>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://discord.com" target="_blank" rel="noreferrer">Discord ↗</a>
            <a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter) ↗</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 MediFind. All rights reserved.</p>
          <p>Designed with care for better healthcare access.</p>
        </div>

      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicines"
          element={
            <ProtectedRoute>
              <Medicines />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicines/:id"
          element={
            <ProtectedRoute>
              <MedicineDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-reservations"
          element={
            <ProtectedRoute>
              <ReservationHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pharmacy-dashboard"
          element={
            <ProtectedRoute>
              <PharmacyDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/logout" element={<Logout />} />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
