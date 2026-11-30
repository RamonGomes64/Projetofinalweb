const express = require('express');
const router = express.Router();

const usuarioController = require('../controllers/usuarioController');
const { autenticar, autorizarAdmin } = require('../middlewares/autenticacao');

// Cadastro e login
router.post('/cadastro', usuarioController.cadastrar);
router.post('/login', usuarioController.login);
router.get('/sessao', usuarioController.verificarSessao);
router.post('/logout', usuarioController.logout);

// Gerenciamento de usuários (administrador)
router.get('/', autenticar, autorizarAdmin, usuarioController.listar);
router.get('/:id', autenticar, autorizarAdmin, usuarioController.buscarPorId);
router.put('/:id', autenticar, autorizarAdmin, usuarioController.atualizar);
router.delete('/:id', autenticar, autorizarAdmin, usuarioController.excluir);

module.exports = router;