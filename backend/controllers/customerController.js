const Customer = require('../models/Customer');
const { customerMap } = require('../datastructures/state');

const initCustomers = async () => {
    try {
        const customers = await Customer.findAll();
        customerMap.clear();
        customers.forEach(c => customerMap.set(c.id, c));
        console.log('Customers initialized in Map');
    } catch (err) {
        console.error('Error initializing customers:', err);
    }
};

exports.initCustomers = initCustomers;

exports.createCustomer = async (req, res) => {
    try {
        const id = await Customer.create(req.body);
        const newCustomer = await Customer.findById(id);
        customerMap.set(newCustomer.id, newCustomer);
        res.status(201).json(newCustomer);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllCustomers = async (req, res) => {
    try {
        if (customerMap.size === 0) await initCustomers();
        res.json(Array.from(customerMap.values()));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCustomerById = (req, res) => {
    const customer = customerMap.get(parseInt(req.params.id));
    if (customer) {
        res.json(customer);
    } else {
        res.status(404).json({ message: 'Customer not found' });
    }
};

exports.searchCustomers = async (req, res) => {
    try {
        const { query } = req.query;
        const results = await Customer.search(query);
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
