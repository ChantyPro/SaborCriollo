const express = require('express');
const router = express.Router();
const productoController = require('../controllers/producto.controller');
const { authorizeRoles } = require('../middlewares/roles');

router.get('/', authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), productoController.findAll);
router.get('/:id', authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), productoController.findById);
router.post('/', authorizeRoles('admin', 'manager'), productoController.create);
router.put('/:id', authorizeRoles('admin', 'manager'), productoController.update);
router.delete('/:id', authorizeRoles('admin', 'manager'), productoController.remove);

module.exports = router;
