const db = require('../config/db');

class Rental {
    static async create(rentalData) {
        const { car_id, customer_id, start_date, end_date, total_cost } = rentalData;
        const [result] = await db.execute(
            'INSERT INTO rentals (car_id, customer_id, start_date, end_date, total_cost, status) VALUES (?, ?, ?, ?, ?, ?)',
            [car_id, customer_id, start_date, end_date, total_cost, 'active']
        );
        return result.insertId;
    }

    static async findActiveByCarId(car_id) {
        const [rows] = await db.execute(
            'SELECT * FROM rentals WHERE car_id = ? AND status = "active"',
            [car_id]
        );
        return rows[0];
    }

    static async completeRental(id) {
        await db.execute('UPDATE rentals SET status = "completed" WHERE id = ?', [id]);
    }

    static async findAll() {
        const [rows] = await db.execute(`
            SELECT r.*, c.brand, c.model, cust.name as customer_name, cust.license_number 
            FROM rentals r
            JOIN cars c ON r.car_id = c.id
            JOIN customers cust ON r.customer_id = cust.id
            ORDER BY r.start_date DESC
        `);
        return rows;
    }
}

module.exports = Rental;
