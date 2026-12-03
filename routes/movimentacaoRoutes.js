const express = require('express');
const router = express.Router();
const movimentacaoController = require('../controllers/movimentacaoController');
const { estaLogado, apenasAdmin } = require('../../middlewares/authMiddleware');

router.get('/', estaLogado, movimentacaoController.listar);

router.post('/', estaLogado, apenasAdmin, movimentacaoController.registrarMovimentacao);

module.exports = router;
