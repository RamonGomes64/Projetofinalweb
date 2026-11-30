const express = require('express');
const router = express.Router();

const movimentacaoController = require('../controllers/movimentacaoController');
const { autenticar } = require('../middlewares/autenticacao');

// Entradas e saídas
router.post('/entrada', autenticar, movimentacaoController.entrada);
router.post('/saida', autenticar, movimentacaoController.saida);

// Listagem e busca
router.get('/', autenticar, movimentacaoController.listar);
router.get('/:id', autenticar, movimentacaoController.buscarPorId);

module.exports = router;