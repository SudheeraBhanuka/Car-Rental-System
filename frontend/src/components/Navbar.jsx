import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            padding: '1rem',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
            <h1 style={{ margin: 0, color: '#646cff' }}>GSLK Car Rental</h1>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/">Cars</Link>
                <Link to="/customers">Customers</Link>
                <Link to="/history">History</Link>
            </div>
        </nav>
    );
};

export default Navbar;
