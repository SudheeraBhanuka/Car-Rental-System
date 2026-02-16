import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import api from './services/api';
import Navbar from './components/Navbar';
import CarCard from './components/CarCard';
import RentalForm from './components/RentalForm';
import CustomerList from './components/CustomerList';
import RentalHistory from './components/RentalHistory';
import AddCarForm from './components/AddCarForm';

const CarsPage = () => {
    const [cars, setCars] = useState([]);
    const [selectedCar, setSelectedCar] = useState(null);
    const [showAddCar, setShowAddCar] = useState(false);
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });

    const [searchName, setSearchName] = useState('');

    const fetchCars = async () => {
        try {
            const res = await api.get('/cars');
            setCars(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    const handleSearchPrice = async (e) => {
        e.preventDefault();
        if (!priceRange.min || !priceRange.max) return;
        try {
            const res = await api.get(`/cars/search/price?min=${priceRange.min}&max=${priceRange.max}`);
            setCars(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSearchName = async (e) => {
        e.preventDefault();
        try {
            if (!searchName.trim()) {
                fetchCars();
                return;
            }
            const res = await api.get(`/cars/search/name?q=${searchName}`);
            setCars(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button className="btn" onClick={fetchCars}>Reset / Refresh</button>
                <button className="btn" onClick={() => setShowAddCar(true)} style={{ background: '#34a853' }}>+ Add Car</button>

                <form onSubmit={handleSearchName} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input placeholder="Search Brand/Model" value={searchName} onChange={e => setSearchName(e.target.value)} style={{ padding: '0.5rem', width: '150px' }} />
                    <button type="submit" className="btn">Search</button>
                </form>

                <form onSubmit={handleSearchPrice} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input placeholder="Min" value={priceRange.min} onChange={e => setPriceRange({ ...priceRange, min: e.target.value })} style={{ padding: '0.5rem', width: '60px' }} />
                    <input placeholder="Max" value={priceRange.max} onChange={e => setPriceRange({ ...priceRange, max: e.target.value })} style={{ padding: '0.5rem', width: '60px' }} />
                    <button type="submit" className="btn">Filter (BST)</button>
                </form>
            </div>

            <div className="grid">
                {cars.map(car => (
                    <div key={car.id} style={{ position: 'relative' }}>
                        <CarCard car={car} onClick={setSelectedCar} />
                        {!car.availability && (
                            <div style={{ position: 'absolute', top: 10, right: 10 }}>
                                <ReturnButton carId={car.id} onSuccess={fetchCars} />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {selectedCar && (
                <RentalForm
                    car={selectedCar}
                    onClose={() => setSelectedCar(null)}
                    onSuccess={fetchCars}
                />
            )}

            {showAddCar && (
                <AddCarForm
                    onClose={() => setShowAddCar(false)}
                    onSuccess={fetchCars}
                />
            )}
        </div>
    );
};

const ReturnButton = ({ carId, onSuccess }) => {
    const handleReturn = async (e) => {
        e.stopPropagation();
        if (!window.confirm("Return this car?")) return;

        try {
            // Check if backend supports return by carId directly now?
            // "Updated rentalController to findActiveByCarId if rentalId missing" -> YES.
            // So we can send just carId.
            await api.post('/rentals/return', { carId });
            alert('Car returned!');
            onSuccess();
        } catch (err) {
            alert('Return failed: ' + (err.response?.data?.message || err.message));
        }
    };

    return <button onClick={handleReturn} style={{ padding: '5px', background: 'orange', border: 'none', borderRadius: '4px', cursor: 'pointer', zIndex: 10 }}>Return</button>;
}

const App = () => {
    return (
        <div>
            <Navbar />
            <Routes>
                <Route path="/" element={<CarsPage />} />
                <Route path="/customers" element={<CustomerList />} />
                <Route path="/history" element={<RentalHistory />} />
            </Routes>
        </div>
    );
};

export default App;
