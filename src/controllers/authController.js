const UsuarioModel = require('../models/usuarioModel');

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const usuario = await UsuarioModel.buscarPorEmail(email);

        if (!usuario || usuario.senha !== senha) {
            return res.status(401).json({ mensagem: 'E-mail ou senha inválidos!' });
        }

        req.session.usuario = {
            id: usuario.id,
            nome: usuario.nome,
            perfil: usuario.perfil
        };

        res.status(200).json({ 
            mensagem: 'Login realizado!', 
            usuario: req.session.usuario 
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro interno no servidor.' });
    }
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.status(200).json({ mensagem: 'Logout realizado!' });
};
