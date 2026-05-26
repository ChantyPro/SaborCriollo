const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoria.controller');
const { authorizeRoles } = require('../middlewares/roles');

router.get('/', authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), categoriaController.findAll);
router.get('/:id', authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), categoriaController.findById);
router.post('/', authorizeRoles('admin', 'manager'), categoriaController.create);
router.put('/:id', authorizeRoles('admin', 'manager'), categoriaController.update);
router.delete('/:id', authorizeRoles('admin', 'manager'), categoriaController.remove);

module.exports = router;
