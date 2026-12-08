
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const emptyForm = {
  name: '',
  description: '',
  manufacturer: '',
  price: '',
  quantity: '',
  expiryDate: ''
};

function PharmacyDashboard() {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);

  const loadMedicines = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/medicines/my-medicines');

      setMedicines(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Pharmacy medicines loading error:', err);
      setError(
        err.response?.data?.message ||
        'Unable to load your medicines. Please check your pharmacy login.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedicines();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setMessage('');
    setError('');
    setShowForm(true);
  };

  const openEditForm = (medicine) => {
    setForm({
      name: medicine.name || '',
      description: medicine.description || '',
      manufacturer: medicine.manufacturer || '',
      price: medicine.price ?? '',
      quantity: medicine.quantity ?? '',
      expiryDate: medicine.expiryDate || ''
    });

    setEditingId(medicine.id);
    setMessage('');
    setError('');
    setShowForm(true);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError('');
    setMessage('');

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      manufacturer: form.manufacturer.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
      expiryDate: form.expiryDate
    };

    try {
      if (editingId) {
        await api.put(`/medicines/${editingId}`, payload);
        setMessage('Medicine updated successfully.');
      } else {
        await api.post('/medicines', payload);
        setMessage('Medicine added successfully.');
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);

      await loadMedicines();
    } catch (err) {
      console.error('Medicine save error:', err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Unable to save medicine. Please check the details and try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (medicine) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${medicine.name}?`
    );

    if (!confirmed) return;

    setError('');
    setMessage('');

    try {
      await api.delete(`/medicines/${medicine.id}`);

      setMessage(`${medicine.name} deleted successfully.`);
      await loadMedicines();
    } catch (err) {
      console.error('Medicine delete error:', err);

      setError(
        err.response?.data?.message ||
        'Unable to delete this medicine.'
      );
    }
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setError('');
  };

  const formatPrice = (price) => {
    if (price === null || price === undefined) return 'N/A';

    return Number(price).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR'
    });
  };

  const totalStock = medicines.reduce(
    (total, medicine) => total + Number(medicine.quantity || 0),
    0
  );

  const outOfStock = medicines.filter(
    (medicine) => Number(medicine.quantity) <= 0
  ).length;

  return (
    <div className="pharmacy-dashboard">

      <style>{`
        .pharmacy-dashboard {
          min-height: 100vh;
          padding: 32px 6%;
          background: #f4f8f6;
          color: #153b32;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .pharmacy-dashboard * {
          box-sizing: border-box;
        }

        .pd-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 35px;
        }

        .pd-brand {
          font-size: 25px;
          font-weight: 800;
          color: #153b32;
          text-decoration: none;
        }

        .pd-brand span {
          color: #16a078;
        }

        .pd-back {
          color: #168665;
          text-decoration: none;
          font-weight: 700;
        }

        .pd-heading {
          margin-bottom: 28px;
        }

        .pd-heading small {
          color: #159873;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .pd-heading h1 {
          margin: 10px 0;
          font-size: clamp(28px, 4vw, 38px);
        }

        .pd-heading p {
          color: #71817b;
          margin: 0;
        }

        .pd-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 30px;
        }

        .pd-stat {
          background: white;
          padding: 24px;
          border-radius: 18px;
          border: 1px solid #e5eee9;
          box-shadow: 0 8px 25px rgba(20, 65, 50, 0.04);
        }

        .pd-stat span {
          color: #71817b;
          font-size: 14px;
        }

        .pd-stat h2 {
          margin: 10px 0 0;
          font-size: 30px;
        }

        .pd-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin: 30px 0 20px;
        }

        .pd-toolbar h2 {
          margin: 0;
          font-size: 23px;
        }

        .pd-primary {
          border: none;
          background: #159873;
          color: white;
          border-radius: 10px;
          padding: 13px 20px;
          font-weight: 700;
          cursor: pointer;
        }

        .pd-primary:hover {
          background: #10785a;
        }

        .pd-form {
          background: white;
          border: 1px solid #e3eee8;
          border-radius: 18px;
          padding: 26px;
          margin-bottom: 28px;
          box-shadow: 0 10px 30px rgba(20, 65, 50, 0.05);
        }

        .pd-form h2 {
          margin-top: 0;
        }

        .pd-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .pd-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .pd-field label {
          font-size: 14px;
          font-weight: 700;
        }

        .pd-field input,
        .pd-field textarea {
          width: 100%;
          padding: 13px;
          border: 1px solid #dce8e2;
          border-radius: 9px;
          font: inherit;
          outline: none;
          background: #fbfdfc;
        }

        .pd-field input:focus,
        .pd-field textarea:focus {
          border-color: #159873;
        }

        .pd-field textarea {
          min-height: 90px;
          resize: vertical;
        }

        .pd-full {
          grid-column: 1 / -1;
        }

        .pd-form-actions {
          display: flex;
          gap: 12px;
          margin-top: 22px;
          flex-wrap: wrap;
        }

        .pd-secondary {
          border: 1px solid #d7e4dd;
          background: white;
          color: #36564a;
          border-radius: 10px;
          padding: 12px 20px;
          font-weight: 700;
          cursor: pointer;
        }

        .pd-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .pd-card {
          background: white;
          border: 1px solid #e4eee8;
          border-radius: 17px;
          padding: 22px;
          box-shadow: 0 8px 25px rgba(20, 65, 50, 0.04);
        }

        .pd-card-top {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          align-items: center;
        }

        .pd-medicine-icon {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          background: #e9f7f0;
          border-radius: 12px;
          font-size: 23px;
        }

        .pd-stock {
          padding: 6px 10px;
          border-radius: 20px;
          background: #e9f7f0;
          color: #12805d;
          font-size: 12px;
          font-weight: 800;
        }

        .pd-stock-empty {
          background: #fff0ed;
          color: #d34c3d;
        }

        .pd-card h3 {
          margin: 17px 0 7px;
          font-size: 20px;
        }

        .pd-description {
          color: #75847e;
          font-size: 14px;
          min-height: 40px;
        }

        .pd-meta {
          border-top: 1px solid #edf2ef;
          margin-top: 17px;
          padding-top: 15px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          font-size: 14px;
        }

        .pd-price {
          font-size: 19px;
          font-weight: 800;
          color: #13845f;
        }

        .pd-card-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .pd-edit,
        .pd-delete {
          flex: 1;
          padding: 10px;
          border-radius: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        .pd-edit {
          border: none;
          background: #e8f5ef;
          color: #137b59;
        }

        .pd-delete {
          border: none;
          background: #fff0ed;
          color: #cb4d40;
        }

        .pd-message {
          padding: 13px 16px;
          border-radius: 10px;
          margin: 15px 0;
          background: #e8f7ef;
          color: #13764f;
        }

        .pd-error {
          background: #fff0ed;
          color: #c23f32;
        }

        .pd-empty {
          background: white;
          border-radius: 16px;
          padding: 45px 20px;
          text-align: center;
          color: #71817b;
        }

        @media (max-width: 900px) {
          .pd-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .pharmacy-dashboard {
            padding: 22px 5%;
          }

          .pd-stats,
          .pd-grid,
          .pd-form-grid {
            grid-template-columns: 1fr;
          }

          .pd-full {
            grid-column: auto;
          }

          .pd-stat {
            padding: 18px;
          }

          .pd-form {
            padding: 19px;
          }
        }
      `}</style>

      <header className="pd-header">
        <Link to="/" className="pd-brand">
          ✚ Medi<span>Find</span>
        </Link>

        <Link to="/" className="pd-back">
          ← Back to Home
        </Link>
      </header>

      <section className="pd-heading">
        <small>PHARMACY MANAGEMENT</small>
        <h1>Pharmacy Dashboard</h1>
        <p>Manage your medicine inventory from one place.</p>
      </section>

      <section className="pd-stats">
        <div className="pd-stat">
          <span>Total Medicines</span>
          <h2>{medicines.length}</h2>
        </div>

        <div className="pd-stat">
          <span>Total Stock Units</span>
          <h2>{totalStock}</h2>
        </div>

        <div className="pd-stat">
          <span>Out of Stock</span>
          <h2>{outOfStock}</h2>
        </div>
      </section>

      {message && <div className="pd-message">{message}</div>}
      {error && <div className="pd-message pd-error">{String(error)}</div>}

      <section className="pd-toolbar">
        <h2>Your Medicine Inventory</h2>

        <button className="pd-primary" onClick={openAddForm}>
          + Add Medicine
        </button>
      </section>

      {showForm && (
        <form className="pd-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Update Medicine' : 'Add New Medicine'}</h2>

          <div className="pd-form-grid">

            <div className="pd-field">
              <label>Medicine Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Example: Dolo 650"
                required
              />
            </div>

            <div className="pd-field">
              <label>Manufacturer</label>
              <input
                name="manufacturer"
                value={form.manufacturer}
                onChange={handleChange}
                placeholder="Manufacturer name"
              />
            </div>

            <div className="pd-field">
              <label>Price (₹) *</label>
              <input
                type="number"
                name="price"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pd-field">
              <label>Available Quantity *</label>
              <input
                type="number"
                name="quantity"
                min="0"
                step="1"
                value={form.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pd-field">
              <label>Expiry Date *</label>
              <input
                type="date"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pd-field pd-full">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter medicine description"
              />
            </div>

          </div>

          <div className="pd-form-actions">
            <button className="pd-primary" type="submit" disabled={saving}>
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Medicine'
                  : 'Save Medicine'}
            </button>

            <button
              className="pd-secondary"
              type="button"
              onClick={cancelForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="pd-empty">Loading your inventory...</div>
      ) : medicines.length === 0 ? (
        <div className="pd-empty">
          <h3>No medicines added yet</h3>
          <p>Add your first medicine to display it in your inventory.</p>
        </div>
      ) : (
        <section className="pd-grid">
          {medicines.map((medicine) => (
            <article className="pd-card" key={medicine.id}>

              <div className="pd-card-top">
                <div className="pd-medicine-icon">💊</div>

                <span
                  className={
                    Number(medicine.quantity) > 0
                      ? 'pd-stock'
                      : 'pd-stock pd-stock-empty'
                  }
                >
                  {Number(medicine.quantity) > 0
                    ? `${medicine.quantity} in stock`
                    : 'Out of stock'}
                </span>
              </div>

              <h3>{medicine.name}</h3>

              <p className="pd-description">
                {medicine.description || 'No description provided.'}
              </p>

              <div className="pd-meta">
                <span>Manufacturer</span>
                <strong>{medicine.manufacturer || 'N/A'}</strong>
              </div>

              <div className="pd-meta">
                <span>Expiry</span>
                <strong>{medicine.expiryDate || 'N/A'}</strong>
              </div>

              <div className="pd-meta">
                <span>Price</span>
                <strong className="pd-price">
                  {formatPrice(medicine.price)}
                </strong>
              </div>

              <div className="pd-card-actions">
                <button
                  className="pd-edit"
                  onClick={() => openEditForm(medicine)}
                >
                  Edit
                </button>

                <button
                  className="pd-delete"
                  onClick={() => handleDelete(medicine)}
                >
                  Delete
                </button>
              </div>

            </article>
          ))}
        </section>
      )}

    </div>
  );
}

export default PharmacyDashboard;
