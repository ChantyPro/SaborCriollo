const express = require('express');
const router = express.Router();
const domicilioController = require('../controllers/domicilio.controller');

router.get('/', domicilioController.findAll);
router.get('/:id', domicilioController.findById);
router.post('/', domicilioController.create);
router.put('/:id', domicilioController.update);
router.delete('/:id', domicilioController.remove);

module.exports = router;
