import React, { useState, useEffect } from 'react';
import api from '../services/api';

const CustomerList = () => {
    const [customers, setCustomers] = useState([]);
    const [newCustomer, setNewCustomer] = useState({ name: '', license_number: '', phone: '', email: '' });
    const [search, setSearch] = useState('');

    const fetchCustomers = async () => {
        try {
            const url = search ? `/customers/search?query=${search}` : '/customers';
            const res = await api.get(url);
            setCustomers(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchCustomers();
        }, 300); // Debounce
        return () => clearTimeout(timeoutId);
    }, [search]);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/customers', newCustomer);
            setNewCustomer({ name: '', license_number: '', phone: '', email: '' });
            fetchCustomers();
            alert('Customer added!');
        } catch (err) {
            alert('Error adding customer: ' + (err.response?.data?.error || err.message));
        }
    };

    return (
        <div>
            <h2>Customers</h2>

            <div style={{ marginBottom: '2rem', background: 'white', padding: '1.5rem', borderRadius: '12px' }}>
                <h3>Add New Customer</h3>
                <form onSubmit={handleCreate} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                    <input placeholder="Name" value={newCustomer.name} onChange={e => setNewCustomer({ ...newCustomer, name: e.target.value })} required style={{ padding: '0.5rem' }} />
                    <input placeholder="License Number" value={newCustomer.license_number} onChange={e => setNewCustomer({ ...newCustomer, license_number: e.target.value })} required style={{ padding: '0.5rem' }} />
                    <input placeholder="Phone" value={newCustomer.phone} onChange={e => setNewCustomer({ ...newCustomer, phone: e.target.value })} style={{ padding: '0.5rem' }} />
                    <input placeholder="Email" value={newCustomer.email} onChange={e => setNewCustomer({ ...newCustomer, email: e.target.value })} style={{ padding: '0.5rem' }} />
                    <button type="submit" className="btn">Add Customer</button>
                </form>
            </div>

            <input
                placeholder="Search customers..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ddd' }}
            />

            <div className="grid">
                {customers.map(c => (
                    <div key={c.id} style={{ background: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h4>{c.name}</h4>
                        <p>Limit: {c.license_number}</p>
                        <p>{c.email}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerList;
