const express = require('express');
const router = express.Router();

const categoriaController = require('../controllers/categoriaController');
const { autenticar, autorizarAdmin } = require('../middlewares/autenticacao');

// Listar e buscar
router.get('/', autenticar, categoriaController.listar);
router.get('/:id', autenticar, categoriaController.buscarPorId);

// Cadastro, atualização e exclusão
router.post('/', autenticar, autorizarAdmin, categoriaController.cadastrar);
router.put('/:id', autenticar, autorizarAdmin, categoriaController.atualizar);
router.delete('/:id', autenticar, autorizarAdmin, categoriaController.excluir);

module.exports = router;