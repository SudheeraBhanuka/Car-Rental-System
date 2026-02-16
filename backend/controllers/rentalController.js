const Rental = require('../models/Rental');
const Car = require('../models/Car');
const { carMap, customerMap, waitingQueue, rentalHistoryStack } = require('../datastructures/state');

exports.rentCar = async (req, res) => {
    const { carId, customerId, starDate, endDate } = req.body;

    const car = carMap.get(parseInt(carId));
    if (!car) return res.status(404).json({ message: 'Car not found' });

    if (!car.availability) {
        // Add to Queue
        waitingQueue.enqueue({ carId, customerId, starDate, endDate });
        return res.status(409).json({
            message: 'Car unavailable. Added to waiting list.',
            queuePosition: waitingQueue.items.length
        });
    }

    try {
        // Proceed with rental
        const rentalData = {
            car_id: carId,
            customer_id: customerId,
            start_date: new Date(), 
            end_date: new Date(new Date().setDate(new Date().getDate() + 1)),
            total_cost: car.price_per_day // 1 day cost
        };

        const rentalId = await Rental.create(rentalData);

        // Update Car status
        await Car.setAvailability(carId, false);
        car.availability = 0; // Update Map
        car.rentedBy = customerId; // Track current renter
        car.rentalId = rentalId;
        carMap.set(carId, car);

        res.status(201).json({ message: 'Rental successful', rentalId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.returnCar = async (req, res) => {
    let { rentalId, carId } = req.body;

    try {
        if (!rentalId && carId) {
            // Check Map first for speed
            const car = carMap.get(parseInt(carId));
            if (car && car.rentalId) {
                rentalId = car.rentalId;
            } else {
                const activeRental = await Rental.findActiveByCarId(carId);
                if (!activeRental) {
                    return res.status(404).json({ message: 'No active rental found for this car' });
                }
                rentalId = activeRental.id;
            }
        }

        if (!rentalId) {
            return res.status(400).json({ message: 'rentalId or carId required' });
        }

        await Rental.completeRental(rentalId);

        // Push to Stack
        rentalHistoryStack.push({ rentalId, carId, timestamp: new Date() });

        // Update Car Status
        await Car.setAvailability(carId, true);
        const car = carMap.get(parseInt(carId));
        if (car) {
            car.availability = 1;
            delete car.rentedBy;
            delete car.rentalId;
            carMap.set(carId, car);
        }

        // Check Queue
        if (!waitingQueue.isEmpty()) {
            // Look for first person in queue waiting for THIS car
            const queueItems = waitingQueue.items;
            const index = queueItems.findIndex(item => parseInt(item.carId) === parseInt(carId));

            if (index !== -1) {
                const [nextRequest] = queueItems.splice(index, 1); // Remove object at index

                // Auto-rent
                const rentalData = {
                    car_id: carId,
                    customer_id: nextRequest.customerId,
                    start_date: new Date(),
                    end_date: new Date(new Date().setDate(new Date().getDate() + 1)),
                    total_cost: car.price_per_day
                };

                const newId = await Rental.create(rentalData);
                await Car.setAvailability(carId, false);
                car.availability = 0;
                car.rentedBy = nextRequest.customerId;
                car.rentalId = newId;
                carMap.set(carId, car);

                return res.json({
                    message: 'Car returned and auto-assigned to next customer in queue.',
                    nextRentalId: newId
                });
            }
        }

        res.json({ message: 'Car returned successfully' });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.undoLastReturn = async (req, res) => {

    if (rentalHistoryStack.isEmpty()) {
        return res.status(400).json({ message: 'No history to undo' });
    }

    const lastAction = rentalHistoryStack.pop();

    // Check if car is currently available (we can only un-return if it's free)
    const car = carMap.get(lastAction.carId);
    if (!car.availability) {
        rentalHistoryStack.push(lastAction);
        return res.status(409).json({ message: 'Cannot undo: Car is currently rented by someone else' });
    }

    try {
        await db.execute('UPDATE rentals SET status = "active" WHERE id = ?', [lastAction.rentalId]);
        await Car.setAvailability(lastAction.carId, false);
        car.availability = 0; // update map
        const [rental] = await db.execute('SELECT * FROM rentals WHERE id = ?', [lastAction.rentalId]);
        if (rental[0]) {
            car.rentedBy = rental[0].customer_id;
            car.rentalId = rental[0].id;
        }
        carMap.set(lastAction.carId, car);

        res.json({ message: 'Undo successful. Rental is active again.' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getQueue = (req, res) => {
    res.json(waitingQueue.printQueue());
};

exports.getHistory = (req, res) => {
    res.json(rentalHistoryStack.printStack());
};

exports.getAllRentals = async (req, res) => {
    try {
        const rentals = await Rental.findAll();
        res.json(rentals);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

const db = require('../config/db');
