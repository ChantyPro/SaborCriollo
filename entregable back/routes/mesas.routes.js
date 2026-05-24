const express = require('express');
const router = express.Router();
const mesaController = require('../controllers/mesa.controller');

router.get('/', mesaController.findAll);
router.get('/:id', mesaController.findById);
router.post('/', mesaController.create);
router.put('/:id', mesaController.update);
router.delete('/:id', mesaController.remove);

module.exports = router;
