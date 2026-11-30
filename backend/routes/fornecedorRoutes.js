const express = require('express');
const router = express.Router();

const fornecedorController = require('../controllers/fornecedorController');
const { autenticar, autorizarAdmin } = require('../middlewares/autenticacao');

// Listar e buscar
router.get('/', autenticar, fornecedorController.listar);
router.get('/:id', autenticar, fornecedorController.buscarPorId);

// Cadastro, atualização e exclusão
router.post('/', autenticar, autorizarAdmin, fornecedorController.cadastrar);
router.put('/:id', autenticar, autorizarAdmin, fornecedorController.atualizar);
router.delete('/:id', autenticar, autorizarAdmin, fornecedorController.excluir);

module.exports = router;