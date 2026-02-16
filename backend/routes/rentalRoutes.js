const express = require('express');
const router = express.Router();
const rentalController = require('../controllers/rentalController');

router.post('/rent', rentalController.rentCar);
router.post('/return', rentalController.returnCar);
router.post('/undo', rentalController.undoLastReturn);
router.get('/queue', rentalController.getQueue);
router.get('/history', rentalController.getHistory);
router.get('/all', rentalController.getAllRentals);

module.exports = router;
