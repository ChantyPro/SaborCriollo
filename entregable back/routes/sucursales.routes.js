const express = require('express');
const router = express.Router();
const sucursalController = require('../controllers/sucursal.controller');

router.get('/', sucursalController.findAll);
router.get('/:id', sucursalController.findById);
router.post('/', sucursalController.create);
router.put('/:id', sucursalController.update);
router.delete('/:id', sucursalController.remove);

module.exports = router;
