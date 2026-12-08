
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';

function MedicineDetails() {
  const { id } = useParams();

  const [medicine, setMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchMedicine = async () => {
      try {
        const response = await api.get(`/medicines/${id}`);
        setMedicine(response.data);
      } catch (err) {
        console.error('Medicine details error:', err);
        setError('Unable to load medicine details.');
      } finally {
        setLoading(false);
      }
    };

    fetchMedicine();
  }, [id]);

  const price = medicine?.price == null
    ? 'Price unavailable'
    : Number(medicine.price).toLocaleString('en-IN', {
        style: 'currency',
        currency: 'INR'
      });

  const totalPrice = medicine?.price != null
    ? Number(medicine.price) * quantity
    : 0;

  const address = [
    medicine?.address,
    medicine?.city,
    medicine?.state,
    medicine?.pincode
  ].filter(Boolean).join(', ');

  const mapsLink = address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : null;

  const handleReservation = async () => {
    setError('');
    setSuccess('');

    if (!medicine || Number(medicine.quantity) <= 0) {
      setError('This medicine is currently out of stock.');
      return;
    }

    if (quantity < 1 || quantity > Number(medicine.quantity)) {
      setError('Please select a valid available quantity.');
      return;
    }

    try {
      setBooking(true);

      const response = await api.post('/reservations', {
        medicineId: Number(id),
        quantity: Number(quantity)
      });

      setSuccess(
        response.data?.message ||
        `Reservation successful! ${quantity} unit(s) of ${medicine.name} reserved.`
      );

      // Refresh stock after successful reservation
      const updatedMedicine = await api.get(`/medicines/${id}`);
      setMedicine(updatedMedicine.data);
      setQuantity(1);

    } catch (err) {
      console.error('Reservation error:', err);

      setError(
        err.response?.data?.message ||
        (typeof err.response?.data === 'string'
          ? err.response.data
          : null) ||
        'Reservation failed. Please check availability and try again.'
      );
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return <div style={styles.message}>Loading medicine details...</div>;
  }

  if (error && !medicine) {
    return (
      <div style={styles.message}>
        <h2>{error}</h2>
        <Link to="/medicines">Back to Medicines</Link>
      </div>
    );
  }

  if (!medicine) {
    return (
      <div style={styles.message}>
        <h2>Medicine not found</h2>
        <Link to="/medicines">Back to Medicines</Link>
      </div>
    );
  }

  const inStock = Number(medicine.quantity) > 0;

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <Link to="/" style={styles.logo}>✚ MediFind</Link>
        <Link to="/medicines" style={styles.back}>← All Medicines</Link>
      </header>

      <main style={styles.container}>
        <div style={styles.breadcrumb}>
          <Link to="/">Home</Link> / <Link to="/medicines">Medicines</Link> / Details
        </div>

        <section style={styles.card}>
          <div style={styles.top}>
            <div style={styles.icon}>💊</div>

            <span style={{
              ...styles.stock,
              background: inStock ? '#e5f8ee' : '#fff0ed',
              color: inStock ? '#16864f' : '#cf5141'
            }}>
              {inStock ? '● In Stock' : '● Out of Stock'}
            </span>
          </div>

          <span style={styles.eyebrow}>MEDICINE INFORMATION</span>

          <h1 style={styles.title}>{medicine.name}</h1>

          <p style={styles.description}>
            {medicine.description || 'No description available.'}
          </p>

          <div style={styles.grid}>
            <div style={styles.infoBox}>
              <small>Price</small>
              <h2 style={{ color: '#15966a' }}>{price}</h2>
            </div>

            <div style={styles.infoBox}>
              <small>Available Quantity</small>
              <h2>{medicine.quantity ?? 'N/A'}</h2>
            </div>

            <div style={styles.infoBox}>
              <small>Manufacturer</small>
              <h3>{medicine.manufacturer || 'Not provided'}</h3>
            </div>

            <div style={styles.infoBox}>
              <small>Expiry Date</small>
              <h3>{medicine.expiryDate || 'Not provided'}</h3>
            </div>
          </div>

          <div style={styles.pharmacy}>
            <h2>🏥 Pharmacy Information</h2>

            <h3>
              {medicine.pharmacyName || 'Pharmacy information unavailable'}
            </h3>

            <p>
              {address || 'Complete pharmacy address has not been registered.'}
            </p>

            {mapsLink && (
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.mapLink}
              >
                📍 View Pharmacy on Google Maps →
              </a>
            )}
          </div>

          {/* Reservation Section */}
          <div style={styles.reservation}>
            <span style={styles.eyebrow}>ORDER YOUR MEDICINE</span>

            <h2 style={styles.reservationTitle}>Reserve Medicine</h2>

            {inStock ? (
              <>
                <label style={styles.label}>
                  Select Quantity
                </label>

                <div style={styles.quantityContainer}>
                  <button
                    type="button"
                    style={styles.quantityButton}
                    disabled={quantity <= 1 || booking}
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  >
                    −
                  </button>

                  <span style={styles.quantityValue}>{quantity}</span>

                  <button
                    type="button"
                    style={styles.quantityButton}
                    disabled={quantity >= Number(medicine.quantity) || booking}
                    onClick={() =>
                      setQuantity(q =>
                        Math.min(Number(medicine.quantity), q + 1)
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <p style={styles.total}>
                  Total Amount: ₹{totalPrice.toFixed(2)}
                </p>

                <button
                  type="button"
                  onClick={handleReservation}
                  disabled={booking}
                  style={{
                    ...styles.reserveButton,
                    opacity: booking ? 0.65 : 1,
                    cursor: booking ? 'not-allowed' : 'pointer'
                  }}
                >
                  {booking ? 'Processing Reservation...' : 'Reserve Medicine →'}
                </button>
              </>
            ) : (
              <p style={styles.outOfStock}>
                Sorry, this medicine is currently unavailable.
              </p>
            )}

            {success && (
              <div style={styles.successMessage}>
                ✓ {success}
              </div>
            )}

            {error && (
              <div style={styles.errorMessage}>
                {error}
              </div>
            )}
          </div>

          <Link to="/medicines" style={styles.button}>
            ← Back to Medicines
          </Link>
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f3f8f5',
    color: '#163c31',
    fontFamily: "'DM Sans', sans-serif"
  },
  header: {
    minHeight: '76px',
    padding: '12px 7%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: '#fff',
    borderBottom: '1px solid #e5eee8',
    flexWrap: 'wrap',
    gap: '12px'
  },
  logo: {
    color: '#123f32',
    fontSize: '24px',
    fontWeight: 800,
    textDecoration: 'none'
  },
  back: {
    color: '#168568',
    textDecoration: 'none',
    fontWeight: 700
  },
  container: {
    maxWidth: '850px',
    margin: 'auto',
    padding: '35px 20px 70px'
  },
  breadcrumb: {
    marginBottom: '22px',
    color: '#718078',
    fontSize: '14px'
  },
  card: {
    background: '#fff',
    borderRadius: '22px',
    padding: 'clamp(18px, 4vw, 32px)',
    boxShadow: '0 15px 45px rgba(20,60,40,0.08)'
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '28px'
  },
  icon: {
    width: '65px',
    height: '65px',
    borderRadius: '18px',
    background: '#e9f8f0',
    display: 'grid',
    placeItems: 'center',
    fontSize: '34px'
  },
  stock: {
    padding: '9px 13px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 700
  },
  eyebrow: {
    color: '#15966a',
    fontSize: '12px',
    fontWeight: 800,
    letterSpacing: '2px'
  },
  title: {
    fontSize: 'clamp(30px, 5vw, 42px)',
    margin: '12px 0'
  },
  description: {
    color: '#718078',
    lineHeight: 1.8
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '14px',
    margin: '28px 0'
  },
  infoBox: {
    background: '#f1f8f4',
    padding: '18px',
    borderRadius: '14px',
    overflowWrap: 'anywhere'
  },
  pharmacy: {
    borderTop: '1px solid #e6eee9',
    paddingTop: '24px',
    marginTop: '15px',
    lineHeight: 1.8
  },
  mapLink: {
    display: 'inline-block',
    marginTop: '10px',
    color: '#12865f',
    fontWeight: 700,
    textDecoration: 'none'
  },
  reservation: {
    borderTop: '1px solid #e6eee9',
    marginTop: '30px',
    paddingTop: '25px'
  },
  reservationTitle: {
    fontSize: '25px',
    margin: '12px 0 20px'
  },
  label: {
    display: 'block',
    fontWeight: 700,
    marginBottom: '12px'
  },
  quantityContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  quantityButton: {
    width: '42px',
    height: '42px',
    border: '1px solid #d7e8de',
    borderRadius: '10px',
    background: '#f1f8f4',
    color: '#147c59',
    fontSize: '23px',
    fontWeight: 700,
    cursor: 'pointer'
  },
  quantityValue: {
    fontSize: '20px',
    fontWeight: 800,
    minWidth: '25px',
    textAlign: 'center'
  },
  total: {
    fontSize: '18px',
    fontWeight: 800,
    margin: '22px 0'
  },
  reserveButton: {
    width: '100%',
    border: 'none',
    borderRadius: '12px',
    padding: '16px',
    background: 'linear-gradient(135deg, #15966a, #08744f)',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 800
  },
  successMessage: {
    marginTop: '18px',
    padding: '14px',
    background: '#e5f8ee',
    color: '#137547',
    borderRadius: '10px',
    lineHeight: 1.6
  },
  errorMessage: {
    marginTop: '18px',
    padding: '14px',
    background: '#fff0ed',
    color: '#c0392b',
    borderRadius: '10px',
    lineHeight: 1.6
  },
  outOfStock: {
    color: '#c0392b',
    fontWeight: 700
  },
  button: {
    display: 'inline-block',
    marginTop: '30px',
    padding: '14px 20px',
    background: '#15966a',
    color: '#fff',
    borderRadius: '11px',
    textDecoration: 'none',
    fontWeight: 700
  },
  message: {
    padding: '60px 20px',
    textAlign: 'center'
  }
};

export default MedicineDetails;
