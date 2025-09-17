const express = require('express');
const router = express.Router();
const prescriptionsController = require('../controllers/prescriptionsController');

// Create a prescription
router.post('/', prescriptionsController.createPrescription);

// List prescriptions for current user
router.get('/', prescriptionsController.listMyPrescriptions);

// Get prescription by id
router.get('/:id', prescriptionsController.getById);

// Update prescription by id
router.put('/:id', prescriptionsController.updateById);

// Delete prescription by id
router.delete('/:id', prescriptionsController.removeById);

module.exports = router;



