const express = require('express');
const router = express.Router();
const estoqueController = require('../controllers/estoqueController');
const { estaLogado, apenasAdmin } = require('../../middlewares/authMiddleware');

router.get('/instrumentos', estaLogado, estoqueController.listar);
router.post('/instrumentos', estaLogado, apenasAdmin, estoqueController.cadastrar);

router.get('/categorias', estaLogado, estoqueController.listarCategorias);

router.delete('/instrumentos/:id', estaLogado, apenasAdmin, estoqueController.excluir);


module.exports = router;
