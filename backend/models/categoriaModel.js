const conexao = require('../config/database');

const Categoria = {
    async criar(dados) {
        const [resultado] = await conexao.execute(
            'INSERT INTO categorias (nome, descricao) VALUES (?, ?)',
            [dados.nome, dados.descricao]
        );

        return resultado.insertId;
    },

    async listar() {
        const [resultado] = await conexao.execute(
            'SELECT * FROM categorias'
        );

        return resultado;
    },

    async buscarPorId(id) {
        const [resultado] = await conexao.execute(
            'SELECT * FROM categorias WHERE id = ?',
            [id]
        );

        return resultado[0];
    },

    async atualizar(id, dados) {
        const [resultado] = await conexao.execute(
            'UPDATE categorias SET nome = ?, descricao = ? WHERE id = ?',
            [dados.nome, dados.descricao, id]
        );

        return resultado;
    },

    async excluir(id) {
        const [resultado] = await conexao.execute(
            'DELETE FROM categorias WHERE id = ?',
            [id]
        );

        return resultado;
    }
};

module.exports = Categoria;