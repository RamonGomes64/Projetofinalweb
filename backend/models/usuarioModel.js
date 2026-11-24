const conexao = require('../config/database');

const Usuario = {
    async criar(dados) {
        const [resultado] = await conexao.execute(
            'INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)',
            [dados.nome, dados.email, dados.senha, dados.tipo]
        );

        return resultado.insertId;
    },

    async buscarPorEmail(email) {
        const [resultado] = await conexao.execute(
            'SELECT * FROM usuarios WHERE email = ?',
            [email]
        );

        return resultado[0];
    },

    async listar() {
        const [resultado] = await conexao.execute(
            'SELECT id, nome, email, tipo FROM usuarios'
        );

        return resultado;
    },

    async buscarPorId(id) {
        const [resultado] = await conexao.execute(
            'SELECT id, nome, email, tipo FROM usuarios WHERE id = ?',
            [id]
        );

        return resultado[0];
    },

    async atualizar(id, dados) {
        const [resultado] = await conexao.execute(
            'UPDATE usuarios SET nome = ?, email = ?, tipo = ? WHERE id = ?',
            [dados.nome, dados.email, dados.tipo, id]
        );

        return resultado;
    },

    async excluir(id) {
        const [resultado] = await conexao.execute(
            'DELETE FROM usuarios WHERE id = ?',
            [id]
        );

        return resultado;
    }
};

module.exports = Usuario;