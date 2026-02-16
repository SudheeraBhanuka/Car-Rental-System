const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');

router.post('/', carController.createCar);
router.get('/', carController.getAllCars);
router.get('/available', carController.availableCars);
router.get('/search/price', carController.searchByPrice);
router.get('/search/name', carController.searchByName);
router.get('/sort/price', carController.sortByPrice);
router.get('/:id', carController.getCarById);
router.put('/:id', carController.updateCar);
router.delete('/:id', carController.deleteCar);

module.exports = router;
