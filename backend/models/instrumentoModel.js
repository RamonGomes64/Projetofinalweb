const conexao = require('../config/database');

const Instrumento = {
    async criar(dados) {
        const [resultado] = await conexao.execute(
            `INSERT INTO instrumentos
            (codigo, nome, descricao, preco, quantidade, categoria_id, fornecedor_id)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                dados.codigo,
                dados.nome,
                dados.descricao,
                dados.preco,
                dados.quantidade,
                dados.categoria_id,
                dados.fornecedor_id
            ]
        );

        return resultado.insertId;
    },

    async listar() {
        const [resultado] = await conexao.execute(
            `SELECT i.*, c.nome AS categoria, f.nome AS fornecedor
            FROM instrumentos i
            INNER JOIN categorias c ON i.categoria_id = c.id
            INNER JOIN fornecedores f ON i.fornecedor_id = f.id`
        );

        return resultado;
    },

    async buscarPorId(id) {
        const [resultado] = await conexao.execute(
            'SELECT * FROM instrumentos WHERE id = ?',
            [id]
        );

        return resultado[0];
    },

    async listarPorCategoria(categoria_id) {
        const [resultado] = await conexao.execute(
            'SELECT * FROM instrumentos WHERE categoria_id = ?',
            [categoria_id]
        );

        return resultado;
    },

    async atualizar(id, dados) {
        const [resultado] = await conexao.execute(
            `UPDATE instrumentos
            SET codigo = ?, nome = ?, descricao = ?, preco = ?,
            quantidade = ?, categoria_id = ?, fornecedor_id = ?
            WHERE id = ?`,
            [
                dados.codigo,
                dados.nome,
                dados.descricao,
                dados.preco,
                dados.quantidade,
                dados.categoria_id,
                dados.fornecedor_id,
                id
            ]
        );

        return resultado;
    },

    async excluir(id) {
        const [resultado] = await conexao.execute(
            'DELETE FROM instrumentos WHERE id = ?',
            [id]
        );

        return resultado;
    }
};

module.exports = Instrumento;