
const Usuario = require('../models/usuarioModel');
const bcrypt = require('bcrypt');

// CADASTRAR USUARIO
exports.cadastrar = async (req, res) => {
    try {
        const { nome, email, senha, tipo } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos obrigatorios.'
            });
        }

        if (!['administrador', 'comum'].includes(tipo || 'comum')) {
            return res.status(400).json({
                mensagem: 'Tipo de usuario invalido.'
            });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        await Usuario.criar({
            nome,
            email,
            senha: senhaCriptografada,
            tipo: tipo || 'comum'
        });

        res.status(201).json({
            mensagem: 'Usuario cadastrado com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar usuario.'
        });
    }
};

// REALIZAR LOGIN
exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                mensagem: 'Informe email e senha.'
            });
        }

        const usuario = await Usuario.buscarPorEmail(email);

        if (!usuario) {
            return res.status(401).json({
                mensagem: 'Email ou senha incorretos.'
            });
        }

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: 'Email ou senha incorretos.'
            });
        }

        req.session.usuario = {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            tipo: usuario.tipo
        };

        res.json({
            mensagem: 'Login realizado com sucesso!',
            usuario: req.session.usuario
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao realizar login.'
        });
    }
};

// LISTAR USUARIOS
exports.listar = async (req, res) => {
    try {
        const usuarios = await Usuario.listar();

        res.json(usuarios);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar usuarios.'
        });
    }
};

// BUSCAR USUARIO POR ID
exports.buscarPorId = async (req, res) => {
    try {
        const usuario = await Usuario.buscarPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuario nao encontrado.'
            });
        }

        res.json(usuario);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar usuario.'
        });
    }
};

// ATUALIZAR USUARIO
exports.atualizar = async (req, res) => {
    try {
        const { nome, email, tipo } = req.body;

        if (!nome || !email || !['administrador', 'comum'].includes(tipo)) {
            return res.status(400).json({
                mensagem: 'Dados invalidos.'
            });
        }

        const usuario = await Usuario.buscarPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuario nao encontrado.'
            });
        }

        await Usuario.atualizar(req.params.id, {
            nome,
            email,
            tipo
        });

        res.json({
            mensagem: 'Usuario atualizado com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar usuario.'
        });
    }
};

// EXCLUIR USUARIO
exports.excluir = async (req, res) => {
    try {
        const usuario = await Usuario.buscarPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuario nao encontrado.'
            });
        }

        await Usuario.excluir(req.params.id);

        res.json({
            mensagem: 'Usuario excluido com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao excluir usuario.'
        });
    }
};

// VERIFICAR SESSAO
exports.verificarSessao = (req, res) => {
    if (!req.session.usuario) {
        return res.status(401).json({
            autenticado: false
        });
    }

    res.json({
        autenticado: true,
        usuario: req.session.usuario
    });
};

// REALIZAR LOGOUT
exports.logout = (req, res) => {
    req.session.destroy((erro) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao sair do sistema.'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            mensagem: 'Logout realizado com sucesso!'
        });
    });
};
