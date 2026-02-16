import React, { useState, useEffect } from 'react';
import api from '../services/api';

const RentalForm = ({ car, onClose, onSuccess }) => {
    const [customerId, setCustomerId] = useState('');
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const res = await api.get('/customers');
                setCustomers(res.data);
            } catch (err) {
                console.error("Failed to load customers");
            }
        };
        fetchCustomers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const res = await api.post('/rentals/rent', {
                carId: car.id,
                customerId,
            });
            alert(res.data.message);
            onSuccess();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Rental failed');
            if (err.response?.status === 409) {
                alert("Car unavailable. Added to waiting queue.");
                onSuccess(); // Refresh UI even if queued
                onClose();
            }
        } finally {
            setLoading(false);
        }
    };

    if (!car) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2>Rent {car.brand} {car.model}</h2>
                <img src={car.image_url} alt="Car" style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }} />
                <p>{car.description}</p>
                <p><strong>Price:</strong> ${car.price_per_day}/day</p>

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Select Customer:</label>
                        <select
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
                            value={customerId}
                            onChange={(e) => setCustomerId(e.target.value)}
                            required
                        >
                            <option value="">-- Select Customer --</option>
                            {customers.map(c => (
                                <option key={c.id} value={c.id}>{c.name} ({c.license_number})</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <button type="button" onClick={onClose} style={{ padding: '0.6em 1.2em', background: '#ccc', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" className="btn" disabled={loading}>
                            {loading ? 'Processing...' : (car.availability ? 'Confirm Rental' : 'Join Queue')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RentalForm;
