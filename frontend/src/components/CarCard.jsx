import React from 'react';

const CarCard = ({ car, onClick }) => {
    return (
        <div className="float-card" onClick={() => onClick(car)}>
            <div style={{ height: '180px', overflow: 'hidden' }}>
                <img
                    src={car.image_url || 'https://via.placeholder.com/300x200?text=Car+Image'}
                    alt={`${car.brand} ${car.model}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>
            <div style={{ padding: '1.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>{car.brand} {car.model}</h3>
                    <span style={{
                        background: car.availability ? '#e6f4ea' : '#fce8e6',
                        color: car.availability ? '#1e8e3e' : '#c5221f',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold'
                    }}>
                        {car.availability ? 'Available' : 'Rented'}
                    </span>
                </div>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{car.year} • ${car.price_per_day}/day</p>

                {!car.availability && car.rentedBy && (
                    <p style={{ fontSize: '0.8rem', color: '#d93025', margin: '0.2rem 0' }}>
                        Stack: Rented by Cust #{car.rentedBy}
                    </p>
                )}

                {car.queueCount > 0 && (
                    <p style={{ fontSize: '0.8rem', color: '#e37400', margin: '0.2rem 0' }}>
                        Queue: {car.queueCount} waiting
                    </p>
                )}

                <button className="btn" style={{ width: '100%', marginTop: '0.5rem' }} disabled={!car.availability && false}>
                    {car.availability ? 'Rent Now' : 'Join Waitlist'}
                </button>
            </div>
        </div>
    );
};

export default CarCard;
