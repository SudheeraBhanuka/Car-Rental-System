import React, { useState } from 'react';
import api from '../services/api';

const AddCarForm = ({ onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        brand: '',
        model: '',
        year: new Date().getFullYear(),
        price_per_day: '',
        description: "",
        image_url: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/cars', formData);
            alert('Car added successfully!');
            onSuccess();
            onClose();
        } catch (err) {
            alert('Error adding car: ' + err.message);
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div style={{
                background: 'white', padding: '2rem', borderRadius: '16px',
                width: '400px', maxWidth: '90%', boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
            }} onClick={e => e.stopPropagation()}>
                <h2 style={{ marginTop: 0 }}>Add New Car</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input name="brand" placeholder="Brand (e.g. Toyota)" value={formData.brand} onChange={handleChange} required style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                    <input name="model" placeholder="Model (e.g. Camry)" value={formData.model} onChange={handleChange} required style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                    <input name="year" type="number" placeholder="Year" value={formData.year} onChange={handleChange} required style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                    <input name="price_per_day" type="number" placeholder="Price per Day" value={formData.price_per_day} onChange={handleChange} required style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                    <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }} />
                    <input name="image_url" placeholder="Image URL" value={formData.image_url} onChange={handleChange} required style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }} />
            
                    <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Add Car</button>
                    <button type="button" onClick={onClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#666' }}>Cancel</button>
                </form>
            </div>
        </div>
    );
};

export default AddCarForm;
