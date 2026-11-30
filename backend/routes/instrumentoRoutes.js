const express = require('express');
const router = express.Router();

const instrumentoController = require('../controllers/instrumentoController');
const { autenticar, autorizarAdmin } = require('../middlewares/autenticacao');

// Listar e buscar
router.get('/', autenticar, instrumentoController.listar);
router.get('/categoria/:categoria_id', autenticar, instrumentoController.listarPorCategoria);
router.get('/:id', autenticar, instrumentoController.buscarPorId);

// Cadastro, atualização e exclusão
router.post('/', autenticar, autorizarAdmin, instrumentoController.cadastrar);
router.put('/:id', autenticar, autorizarAdmin, instrumentoController.atualizar);
router.delete('/:id', autenticar, autorizarAdmin, instrumentoController.excluir);

module.exports = router;