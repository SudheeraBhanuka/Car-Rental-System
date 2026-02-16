const db = require('../config/db');

class Car {
    static async create(carData) {
        const { brand, model, year, price_per_day, description, image_url } = carData;
        const [result] = await db.execute(
            'INSERT INTO cars (brand, model, year, price_per_day, description, image_url, availability) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [brand, model, year, price_per_day, description, image_url, true]
        );
        return result.insertId;
    }

    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM cars');
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM cars WHERE id = ?', [id]);
        return rows[0];
    }

    static async update(id, carData) {
        const { brand, model, year, price_per_day, description, image_url } = carData;
        await db.execute(
            'UPDATE cars SET brand = ?, model = ?, year = ?, price_per_day = ?, description = ?, image_url = ? WHERE id = ?',
            [brand, model, year, price_per_day, description, image_url, id]
        );
    }

    static async delete(id) {
        await db.execute('DELETE FROM cars WHERE id = ?', [id]);
    }

    static async setAvailability(id, isAvailable) {
        await db.execute('UPDATE cars SET availability = ? WHERE id = ?', [isAvailable, id]);
    }
}

module.exports = Car;
