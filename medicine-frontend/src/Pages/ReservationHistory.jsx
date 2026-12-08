
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function ReservationHistory() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/reservations/my-reservations');
      const data = response.data;

      setReservations(
        Array.isArray(data) ? data : data?.content || []
      );
    } catch (err) {
      console.error('Reservation history error:', err);
      setError(
        err.response?.data?.message ||
        'Unable to load your reservations.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const cancelReservation = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    try {
      setCancellingId(id);
      setError('');
      setMessage('');

      await api.put(`/reservations/${id}/cancel`);

      setMessage('Reservation cancelled successfully.');
      await fetchReservations();
    } catch (err) {
      console.error('Cancellation error:', err);
      setError(
        err.response?.data?.message ||
        'Unable to cancel this reservation.'
      );
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusStyle = (status) => {
    const value = String(status || '').toUpperCase();

    if (value === 'CANCELLED' || value === 'CANCELED') {
      return styles.cancelled;
    }

    if (value === 'COMPLETED') {
      return styles.completed;
    }

    return styles.active;
  };

  const formatDate = (value) => {
    if (!value) return 'Not available';

    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleString('en-IN');
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <Link to="/" style={styles.logo}>✚ MediFind</Link>

        <nav style={styles.nav}>
          <Link to="/medicines" style={styles.navLink}>Medicines</Link>
          <Link to="/" style={styles.navLink}>Home</Link>
        </nav>
      </header>

      <main style={styles.container}>
        <div style={styles.heading}>
          <div>
            <span style={styles.eyebrow}>YOUR ACCOUNT</span>
            <h1 style={styles.title}>My Reservations</h1>
            <p style={styles.subtitle}>
              View and manage your medicine reservations.
            </p>
          </div>

          <button style={styles.refreshButton} onClick={fetchReservations}>
            ↻ Refresh
          </button>
        </div>

        {message && <div style={styles.success}>{message}</div>}
        {error && <div style={styles.error}>{error}</div>}

        {loading ? (
          <div style={styles.empty}>Loading reservations...</div>
        ) : reservations.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>📋</div>
            <h2>No reservations yet</h2>
            <p>Your medicine reservations will appear here.</p>
            <Link to="/medicines" style={styles.primaryButton}>
              Browse Medicines
            </Link>
          </div>
        ) : (
          <div style={styles.list}>
            {reservations.map((item) => {
              const id = item.id ?? item.reservationId;
              const status = item.status ?? item.reservationStatus ?? 'PENDING';
              const cancelled = ['CANCELLED', 'CANCELED'].includes(
                String(status).toUpperCase()
              );

              return (
                <article key={id} style={styles.card}>
                  <div style={styles.cardTop}>
                    <div style={styles.medicineIcon}>💊</div>

                    <span style={{
                      ...styles.status,
                      ...getStatusStyle(status)
                    }}>
                      {String(status).replaceAll('_', ' ')}
                    </span>
                  </div>

                  <h2 style={styles.medicineName}>
                    {item.medicineName || item.medicine?.name || 'Medicine reservation'}
                  </h2>

                  <div style={styles.details}>
                    <div>
                      <span>Reservation ID</span>
                      <strong>#{id ?? 'N/A'}</strong>
                    </div>

                    <div>
                      <span>Pharmacy</span>
                      <strong>
                        {item.pharmacyName ||
                          item.pharmacy?.pharmacyName ||
                          'Not available'}
                      </strong>
                    </div>

                    <div>
                      <span>Quantity</span>
                      <strong>{item.quantity ?? 'N/A'}</strong>
                    </div>

                    <div>
                      <span>Total Price</span>
                      <strong>
                        {item.totalPrice != null
                          ? `₹${Number(item.totalPrice).toFixed(2)}`
                          : item.price != null
                            ? `₹${Number(item.price).toFixed(2)}`
                            : 'Not available'}
                      </strong>
                    </div>

                    <div>
                      <span>Reservation Date</span>
                      <strong>
                        {formatDate(
                          item.reservationDate ||
                          item.createdAt ||
                          item.date
                        )}
                      </strong>
                    </div>
                  </div>

                  {!cancelled && (
                    <button
                      style={{
                        ...styles.cancelButton,
                        opacity: cancellingId === id ? 0.6 : 1
                      }}
                      disabled={cancellingId === id || id == null}
                      onClick={() => cancelReservation(id)}
                    >
                      {cancellingId === id
                        ? 'Cancelling...'
                        : 'Cancel Reservation'}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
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
    background: '#fff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    borderBottom: '1px solid #e5eee8'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 800,
    color: '#123f32',
    textDecoration: 'none'
  },
  nav: {
    display: 'flex',
    gap: '24px'
  },
  navLink: {
    color: '#168568',
    textDecoration: 'none',
    fontWeight: 700
  },
  container: {
    maxWidth: '1050px',
    margin: 'auto',
    padding: '45px 20px 70px'
  },
  heading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap',
    marginBottom: '30px'
  },
  eyebrow: {
    color: '#15966a',
    fontWeight: 800,
    fontSize: '12px',
    letterSpacing: '2px'
  },
  title: {
    fontSize: 'clamp(28px, 5vw, 40px)',
    margin: '10px 0'
  },
  subtitle: {
    color: '#718078'
  },
  refreshButton: {
    padding: '12px 18px',
    background: '#fff',
    border: '1px solid #dce9e1',
    borderRadius: '10px',
    color: '#168568',
    fontWeight: 700,
    cursor: 'pointer'
  },
  list: {
    display: 'grid',
    gap: '20px'
  },
  card: {
    background: '#fff',
    borderRadius: '18px',
    padding: '25px',
    boxShadow: '0 10px 30px rgba(20,60,40,0.06)'
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  medicineIcon: {
    fontSize: '30px',
    background: '#e9f8f0',
    padding: '10px',
    borderRadius: '12px'
  },
  status: {
    padding: '8px 13px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 800
  },
  active: {
    background: '#e5f8ee',
    color: '#16864f'
  },
  cancelled: {
    background: '#fff0ed',
    color: '#c0392b'
  },
  completed: {
    background: '#eaf0ff',
    color: '#3659a8'
  },
  medicineName: {
    fontSize: '23px',
    margin: '18px 0'
  },
  details: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '20px',
    padding: '20px 0',
    borderTop: '1px solid #edf1ee'
  },
  empty: {
    background: '#fff',
    padding: '55px 20px',
    borderRadius: '18px',
    textAlign: 'center',
    color: '#718078'
  },
  emptyIcon: {
    fontSize: '45px'
  },
  primaryButton: {
    display: 'inline-block',
    background: '#15966a',
    color: '#fff',
    textDecoration: 'none',
    padding: '13px 20px',
    borderRadius: '10px',
    fontWeight: 700,
    marginTop: '15px'
  },
  cancelButton: {
    background: '#fff0ed',
    color: '#c0392b',
    border: 'none',
    borderRadius: '10px',
    padding: '12px 18px',
    fontWeight: 700,
    cursor: 'pointer'
  },
  success: {
    padding: '14px',
    background: '#e5f8ee',
    color: '#137547',
    borderRadius: '10px',
    marginBottom: '20px'
  },
  error: {
    padding: '14px',
    background: '#fff0ed',
    color: '#c0392b',
    borderRadius: '10px',
    marginBottom: '20px'
  }
};

export default ReservationHistory;
