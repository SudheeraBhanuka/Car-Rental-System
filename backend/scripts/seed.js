const Car = require('../models/Car');
const Customer = require('../models/Customer');
const db = require('../config/db');

const seedData = async () => {
    try {
        console.log('Seeding data...');

        // Seed Cars
        const cars = [
            {
                brand: 'Tesla', model: 'Model 3', year: 2024, price_per_day: 120,
                description: 'Electric sedan with autopilot.',
                image_url: 'https://images.unsplash.com/photo-1571127233377-d51ea5296cae?auto=format&fit=crop&q=80&w=800'
            },
            {
                brand: 'BMW', model: 'M4 Competition', year: 2023, price_per_day: 250,
                description: 'High performance sports coupe.',
                image_url: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800'
            },
            {
                brand: 'Toyota', model: 'Camry', year: 2022, price_per_day: 50,
                description: 'Reliable and fuel efficient.',
                image_url: 'https://images.unsplash.com/photo-1621007947382-bb3c3968e3f9?auto=format&fit=crop&q=80&w=800'
            },
            {
                brand: 'Mercedes', model: 'S-Class', year: 2023, price_per_day: 300,
                description: 'Luxury sedan for executive travel.',
                image_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800'
            }
        ];

        for (const car of cars) {
            await Car.create(car);
        }
        console.log('Cars seeded');

        // Seed Customers
        const customers = [
            { name: 'John Doe', license_number: 'L123456', phone: '555-0101', email: 'john@example.com' },
            { name: 'Jane Smith', license_number: 'L987654', phone: '555-0202', email: 'jane@example.com' }
        ];

        for (const cust of customers) {
            try {
                await Customer.create(cust);
            } catch (e) {
                console.log(`Skipping duplicate customer ${cust.name}`);
            }
        }
        console.log('Customers seeded');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
