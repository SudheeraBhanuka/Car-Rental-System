const db = require('../config/db');

class Customer {
    static async create(customerData) {
        const { name, license_number, phone, email } = customerData;
        const [result] = await db.execute(
            'INSERT INTO customers (name, license_number, phone, email) VALUES (?, ?, ?, ?)',
            [name, license_number, phone, email]
        );
        return result.insertId;
    }

    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM customers');
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM customers WHERE id = ?', [id]);
        return rows[0];
    }

    static async findByLicense(license_number) {
        const [rows] = await db.execute('SELECT * FROM customers WHERE license_number = ?', [license_number]);
        return rows[0];
    }

    static async update(id, customerData) {
        const { name, license_number, phone, email } = customerData;
        await db.execute(
            'UPDATE customers SET name = ?, license_number = ?, phone = ?, email = ? WHERE id = ?',
            [name, license_number, phone, email, id]
        );
    }

    static async delete(id) {
        await db.execute('DELETE FROM customers WHERE id = ?', [id]);
    }

    static async search(query) {
        const searchTerm = `%${query}%`;
        const [rows] = await db.execute(
            'SELECT * FROM customers WHERE name LIKE ? OR license_number LIKE ?',
            [searchTerm, searchTerm]
        );
        return rows;
    }
}

module.exports = Customer;
