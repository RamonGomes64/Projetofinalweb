const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const { estaLogado, apenasAdmin } = require('../../middlewares/authMiddleware');

router.get('/', estaLogado, apenasAdmin, usuarioController.listar);
router.post('/', estaLogado, apenasAdmin, usuarioController.cadastrar);
router.delete('/:id', estaLogado, apenasAdmin, usuarioController.excluir);

module.exports = router;
