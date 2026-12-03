const db = require('../../config/db');

exports.listar = async (req, res) => {
    try {
        const sql = 'SELECT id, nome, email, perfil FROM usuarios ORDER BY nome ASC';
        const [usuarios] = await db.promise().query(sql);
        res.status(200).json(usuarios);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao listar usuários.' });
    }
};

exports.cadastrar = async (req, res) => {
    try {
        const { nome, email, senha, perfil } = req.body;

        if (!nome || !email || !senha || !perfil) {
            return res.status(400).json({ mensagem: 'Preencha todos os campos!' });
        }

        const sql = 'INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)';
        await db.promise().query(sql, [nome, email, senha, perfil]);

        res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });
    } catch (erro) {
        console.error(erro);
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ mensagem: 'Este e-mail já está cadastrado!' });
        }
        res.status(500).json({ mensagem: 'Erro ao cadastrar usuário.' });
    }
};

exports.excluir = async (req, res) => {
    try {
        const { id } = req.params;

        if (Number(id) === req.session.usuario.id) {
            return res.status(400).json({ mensagem: 'Você não pode excluir sua própria conta!' });
        }

        const sql = 'DELETE FROM usuarios WHERE id = ?';
        await db.promise().query(sql, [id]);

        res.status(200).json({ mensagem: 'Usuário excluído!' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao excluir usuário.' });
    }
};

exports.cadastrarRegular = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({ mensagem: 'Preencha todos os campos!' });
        }

        const sql = 'INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)';
        await db.promise().query(sql, [nome, email, senha, 'regular']);

        res.status(201).json({ mensagem: 'Conta criada com sucesso! Já pode fazer login.' });
    } catch (erro) {
        console.error(erro);
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ mensagem: 'Este e-mail já está cadastrado!' });
        }
        res.status(500).json({ mensagem: 'Erro ao criar conta.' });
    }
};
