import React, { useState, useEffect } from 'react';
import api from '../services/api';

const RentalHistory = () => {
    const [history, setHistory] = useState([]);
    const [queue, setQueue] = useState([]);
    const [allRentals, setAllRentals] = useState([]);

    const fetchData = async () => {
        try {
            const hRes = await api.get('/rentals/history');
            const qRes = await api.get('/rentals/queue');
            const aRes = await api.get('/rentals/all');
            setHistory(hRes.data.reverse()); // Show latest first (Stack view)
            setQueue(qRes.data);
            setAllRentals(aRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // Poll every 5s
        return () => clearInterval(interval);
    }, []);

    const handleUndo = async () => {
        try {
            await api.post('/rentals/undo');
            alert('Undid last return!');
            fetchData();
        } catch (err) {
            alert('Undo failed: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>Return History (Stack)</h2>
                    <button className="btn" onClick={handleUndo} style={{ background: '#ff4444', fontSize: '0.8rem' }}>Undo Return</button>
                </div>
                <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', minHeight: '200px', maxHeight: '500px', overflowY: 'auto' }}>
                    {history.length === 0 ? <p>Stack is empty</p> : (
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {history.map((item, i) => (
                                <li key={i} style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>
                                    <strong>Rental #{item.rentalId}</strong> returned <br />
                                    Car #{item.carId} <br />
                                    <small>{new Date(item.timestamp).toLocaleString()}</small>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <div>
                <h2>Waiting Queue</h2>
                <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', minHeight: '200px', maxHeight: '500px', overflowY: 'auto' }}>
                    {queue.length === 0 ? <p>Queue is empty</p> : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {queue.map((item, i) => (
                                <div key={i} style={{ padding: '0.5rem', background: '#e6f4ea', borderRadius: '4px' }}>
                                    <strong>#{i + 1}</strong> Cust #{item.customerId} <br />
                                    Waiting for Car #{item.carId}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div>
                <h2>Rent Log</h2>
                <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', minHeight: '200px', maxHeight: '500px', overflowY: 'auto' }}>
                    {allRentals.length === 0 ? <p>No rentals found</p> : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {allRentals.map((r) => (
                                <div key={r.id} style={{ padding: '0.5rem', background: r.status === 'active' ? '#e8f0fe' : '#f1f3f4', borderRadius: '4px', borderLeft: r.status === 'active' ? '4px solid #1967d2' : '4px solid #5f6368' }}>
                                    <strong>#{r.id}</strong> {r.status.toUpperCase()} <br />
                                    Car: {r.brand} {r.model} <br />
                                    Cust: {r.customer_name} <br />
                                    Total: ${r.total_cost}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RentalHistory;
