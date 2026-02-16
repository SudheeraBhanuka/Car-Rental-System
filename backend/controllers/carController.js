const Car = require('../models/Car');
const Rental = require('../models/Rental');
const { carMap, bst, waitingQueue } = require('../datastructures/state');

const initCars = async () => {
    try {
        const cars = await Car.findAll();

        carMap.clear();
        bst.root = null;

        for (const car of cars) {
            if (!car.availability) {
                const activeRental = await Rental.findActiveByCarId(car.id);
                if (activeRental) {
                    car.rentedBy = activeRental.customer_id;
                    car.rentalId = activeRental.id;
                }
            }
            carMap.set(car.id, car);
            bst.insert(car);
        }
        console.log('Cars initialized in Map and BST');
    } catch (err) {
        console.error('Error initializing cars:', err);
    }
};

exports.initCars = initCars;

exports.createCar = async (req, res) => {
    try {
        const carId = await Car.create(req.body);
        const newCar = await Car.findById(carId);

        carMap.set(newCar.id, newCar);
        bst.insert(newCar);

        res.status(201).json(newCar);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllCars = async (req, res) => {
    try {
        if (carMap.size === 0) await initCars();

        const cars = Array.from(carMap.values()).map(car => {
            const queueCount = waitingQueue.items.filter(item => parseInt(item.carId) === car.id).length;
            return { ...car, queueCount };
        });

        res.json(cars);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.availableCars = async (req, res) => {
    try {
        if (carMap.size === 0) await initCars();
        const available = Array.from(carMap.values()).filter(c => c.availability);
        res.json(available);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCarById = async (req, res) => {
    const car = carMap.get(parseInt(req.params.id));
    if (car) {
        // Add queue info
        const queueCount = waitingQueue.items.filter(item => parseInt(item.carId) === car.id).length;
        res.json({ ...car, queueCount });
    } else {
        res.status(404).json({ message: 'Car not found' });
    }
};

exports.updateCar = async (req, res) => {
    try {
        await Car.update(req.params.id, req.body);
        const updatedCar = await Car.findById(req.params.id);

        // Preserve rental state if exists
        const oldCar = carMap.get(updatedCar.id);
        if (oldCar) {
            updatedCar.rentedBy = oldCar.rentedBy;
            updatedCar.rentalId = oldCar.rentalId;
        }

        carMap.set(updatedCar.id, updatedCar);

        // Rebuild BST
        bst.root = null;
        for (const c of carMap.values()) bst.insert(c);

        res.json(updatedCar);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteCar = async (req, res) => {
    try {
        await Car.delete(req.params.id);
        carMap.delete(parseInt(req.params.id));
        // Rebuild BST
        bst.root = null;
        for (const c of carMap.values()) bst.insert(c);

        res.json({ message: 'Car deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.searchByPrice = async (req, res) => {
    const { min, max } = req.query;
    if (!min || !max) {
        return res.status(400).json({ message: 'Please provide min and max price' });
    }

    if (carMap.size === 0) await initCars();

    const results = bst.searchPriceRange(parseFloat(min), parseFloat(max));
    // Provide queue info for results
    const enhanced = results.map(car => {
        const queueCount = waitingQueue.items.filter(item => parseInt(item.carId) === car.id).length;
        return { ...car, queueCount };
    });
    res.json(enhanced);
};

exports.sortByPrice = async (req, res) => {
    if (carMap.size === 0) await initCars();

    const results = bst.inOrderTraverse();
    const enhanced = results.map(car => {
        const queueCount = waitingQueue.items.filter(item => parseInt(item.carId) === car.id).length;
        return { ...car, queueCount };
    });
    res.json(enhanced);
}

exports.searchByName = async (req, res) => {
    const { q } = req.query;
    if (!q) return res.json([]);

    if (carMap.size === 0) await initCars();

    const searchTerm = q.toLowerCase();
    const results = Array.from(carMap.values()).filter(car =>
        car.brand.toLowerCase().includes(searchTerm) ||
        car.model.toLowerCase().includes(searchTerm)
    );

    const enhanced = results.map(car => {
        const queueCount = waitingQueue.items.filter(item => parseInt(item.carId) === car.id).length;
        return { ...car, queueCount };
    });
    res.json(enhanced);
};
