const express = require('express');
const router = express.Router();
const estadoController = require('../controllers/estadoPedido.controller');

router.get('/', estadoController.findAll);
router.get('/:id', estadoController.findById);
router.post('/', estadoController.create);
router.put('/:id', estadoController.update);
router.delete('/:id', estadoController.remove);

module.exports = router;
