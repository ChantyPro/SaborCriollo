const express = require('express');
const router = express.Router();
const pedidoItemController = require('../controllers/pedidoItem.controller');

router.get('/', pedidoItemController.findAll);
router.get('/:id', pedidoItemController.findById);
router.get('/pedido/:pedidoId', pedidoItemController.findByPedido);
router.post('/', pedidoItemController.create);
router.put('/:id', pedidoItemController.update);
router.delete('/:id', pedidoItemController.remove);

module.exports = router;
