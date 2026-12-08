
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Medicines.css';

function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await api.get('/medicines');

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.content || [];

        setMedicines(data);
      } catch (err) {
        console.error('Medicine loading error:', err);

        setError(
          err.response?.status === 401
            ? 'Your session has expired. Please log in again.'
            : 'Unable to load medicines. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, []);

  const cities = useMemo(() => {
    return [
      'All Cities',
      ...new Set(
        medicines
          .map((medicine) => medicine.city)
          .filter(Boolean)
      )
    ];
  }, [medicines]);

  const filteredMedicines = medicines.filter((medicine) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      !search ||
      medicine.name?.toLowerCase().includes(search) ||
      medicine.description?.toLowerCase().includes(search) ||
      medicine.manufacturer?.toLowerCase().includes(search) ||
      medicine.pharmacyName?.toLowerCase().includes(search);

    const matchesCity =
      selectedCity === 'All Cities' ||
      medicine.city === selectedCity;

    return matchesSearch && matchesCity;
  });

  const formatPrice = (price) => {
    if (price === null || price === undefined) {
      return 'Price unavailable';
    }

    return Number(price).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR'
    });
  };

  const getPharmacyAddress = (medicine) => {
    return [
      medicine.address,
      medicine.city,
      medicine.state,
      medicine.pincode
    ]
      .filter(Boolean)
      .join(', ');
  };

  const getGoogleMapsLink = (medicine) => {
    const address = getPharmacyAddress(medicine);

    if (!address) return null;

    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      address
    )}`;
  };

  return (
    <div className="medicine-page">

      <header className="medicine-page-nav">
        <Link to="/" className="medicine-page-logo">
          <span>✚</span> Medi<strong>Find</strong>
        </Link>

        <Link to="/" className="medicine-back-link">
          ← Back to Home
        </Link>
      </header>

      <section className="medicine-page-hero">
        <span className="medicine-eyebrow">
          MEDICINE DISCOVERY
        </span>

        <h1>
          Find the medicines
          <span> you need.</span>
        </h1>

        <p>
          Discover medicines available at registered pharmacies
          and explore their prices, stock and locations.
        </p>

        <div className="medicine-search-panel">
          <span>⌕</span>

          <input
            type="search"
            placeholder="Search medicine, brand or pharmacy..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCity('All Cities');
            }}
          >
            Clear
          </button>
        </div>
      </section>

      <main className="medicine-results">

        <div className="medicine-results-heading">
          <div>
            <span className="medicine-eyebrow">EXPLORE INVENTORY</span>
            <h2>Available Medicines</h2>
            <p>Find medicines listed by MediFind pharmacies.</p>
          </div>

          <select
            value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value)}
            aria-label="Filter medicines by city"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {loading && (
          <div className="medicine-message">
            <div className="medicine-loader"></div>
            <p>Loading available medicines...</p>
          </div>
        )}

        {!loading && error && (
          <div className="medicine-message medicine-error">
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && medicines.length === 0 && (
          <div className="medicine-message">
            <span>💊</span>
            <h3>No medicines available yet</h3>
            <p>Registered pharmacies haven't added medicines yet.</p>
          </div>
        )}

        {!loading && !error && medicines.length > 0 &&
          filteredMedicines.length === 0 && (
            <div className="medicine-message">
              <span>🔍</span>
              <h3>No matching medicines found</h3>
              <p>Try another medicine name or select a different city.</p>
            </div>
          )}

        {!loading && !error && filteredMedicines.length > 0 && (
          <>
            <div className="medicine-result-count">
              Showing {filteredMedicines.length} medicine(s)
            </div>

            <div className="medicine-page-grid">
              {filteredMedicines.map((medicine) => (
                <article
                  className="medicine-page-card"
                  key={medicine.id}
                >
                  <div className="medicine-card-top">
                    <div className="medicine-card-icon">💊</div>

                    <span
                      className={
                        Number(medicine.quantity) > 0
                          ? 'medicine-available'
                          : 'medicine-unavailable'
                      }
                    >
                      {Number(medicine.quantity) > 0
                        ? '● In Stock'
                        : '● Out of Stock'}
                    </span>
                  </div>

                  <div className="medicine-card-information">
                    <h3>{medicine.name}</h3>

                    <p className="medicine-description">
                      {medicine.description ||
                        'No description available'}
                    </p>

                    {medicine.manufacturer && (
                      <p className="medicine-manufacturer">
                        Manufacturer: {medicine.manufacturer}
                      </p>
                    )}

                    <div className="medicine-pharmacy-information">
                      <span>🏥</span>
                      <div>
                        <strong>
                          {medicine.pharmacyName || 'Registered Pharmacy'}
                        </strong>

                        <small>
                          {medicine.city || 'Location unavailable'}
                        </small>
                      </div>
                    </div>
                  </div>

                  <div className="medicine-card-bottom">
                    <div>
                      <small>Price</small>
                      <strong>{formatPrice(medicine.price)}</strong>
                    </div>

                    <div className="medicine-stock">
                      <small>Available quantity</small>
                      <strong>
                        {medicine.quantity ?? 'N/A'}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="medicine-details-button"
                    onClick={() => setSelectedMedicine(medicine)}
                  >
                    View Details →
                  </button>
                </article>
              ))}
            </div>
          </>
        )}

      </main>

      {selectedMedicine && (
        <div
          role="presentation"
          onClick={() => setSelectedMedicine(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(10, 20, 18, 0.72)',
            backdropFilter: 'blur(7px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
            overflowY: 'auto'
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="medicine-detail-title"
            onClick={(event) => event.stopPropagation()}
            style={{
              background: '#ffffff',
              width: '100%',
              maxWidth: '560px',
              maxHeight: '90vh',
              overflowY: 'auto',
              borderRadius: '22px',
              padding: '28px',
              position: 'relative',
              boxShadow: '0 25px 80px rgba(0,0,0,0.25)'
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedMedicine(null)}
              aria-label="Close medicine details"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                border: 'none',
                background: '#eef4f1',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                cursor: 'pointer',
                fontSize: '20px'
              }}
            >
              ×
            </button>

            <span
              style={{
                color: '#15966a',
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '1.5px'
              }}
            >
              MEDICINE DETAILS
            </span>

            <h2
              id="medicine-detail-title"
              style={{
                fontSize: '28px',
                color: '#163c31',
                margin: '12px 40px 8px 0'
              }}
            >
              {selectedMedicine.name}
            </h2>

            <p style={{ color: '#687a73', lineHeight: 1.6 }}>
              {selectedMedicine.description ||
                'No description available'}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                margin: '24px 0'
              }}
            >
              <div style={{
                background: '#f0f8f4',
                borderRadius: '13px',
                padding: '16px'
              }}>
                <small style={{ color: '#718079' }}>Price</small>
                <h3 style={{ color: '#15966a', marginTop: '6px' }}>
                  {formatPrice(selectedMedicine.price)}
                </h3>
              </div>

              <div style={{
                background: '#f0f8f4',
                borderRadius: '13px',
                padding: '16px'
              }}>
                <small style={{ color: '#718079' }}>Available stock</small>
                <h3 style={{ color: '#163c31', marginTop: '6px' }}>
                  {selectedMedicine.quantity ?? 'N/A'}
                </h3>
              </div>
            </div>

            {selectedMedicine.manufacturer && (
              <p style={{ marginBottom: '12px', color: '#52645d' }}>
                <strong>Manufacturer:</strong>{' '}
                {selectedMedicine.manufacturer}
              </p>
            )}

            <div style={{
              borderTop: '1px solid #e6eee9',
              paddingTop: '20px',
              marginTop: '12px'
            }}>
              <h3 style={{ color: '#163c31', marginBottom: '14px' }}>
                🏥 Pharmacy Information
              </h3>

              <p style={{
                fontWeight: '700',
                color: '#163c31',
                marginBottom: '10px'
              }}>
                {selectedMedicine.pharmacyName || 'Registered Pharmacy'}
              </p>

              <div style={{
                background: '#f5f8f6',
                padding: '16px',
                borderRadius: '12px',
                lineHeight: 1.8,
                color: '#52645d'
              }}>
                <strong style={{ color: '#163c31' }}>
                  Full Pharmacy Address
                </strong>

                <p>
                  {getPharmacyAddress(selectedMedicine) ||
                    'Full address has not been registered by this pharmacy.'}
                </p>
              </div>

              {getGoogleMapsLink(selectedMedicine) && (
                <a
                  href={getGoogleMapsLink(selectedMedicine)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: '16px',
                    color: '#12865f',
                    fontWeight: '700',
                    textDecoration: 'none'
                  }}
                >
                  📍 View Location on Google Maps →
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedMedicine(null)}
              style={{
                width: '100%',
                marginTop: '25px',
                padding: '14px',
                border: 'none',
                borderRadius: '12px',
                background: '#15966a',
                color: '#ffffff',
                fontSize: '15px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Close Details
            </button>
          </section>
        </div>
      )}

      <footer className="medicine-page-footer">
        <p>© 2026 MediFind. Making medicine discovery easier.</p>
        <Link to="/">Return to Homepage ↑</Link>
      </footer>

    </div>
  );
}

export default Medicines;
