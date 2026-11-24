const conexao = require('../config/database');

const Fornecedor = {
    async criar(dados) {
        const [resultado] = await conexao.execute(
            'INSERT INTO fornecedores (nome, telefone, email) VALUES (?, ?, ?)',
            [dados.nome, dados.telefone, dados.email]
        );

        return resultado.insertId;
    },

    async listar() {
        const [resultado] = await conexao.execute(
            'SELECT * FROM fornecedores'
        );

        return resultado;
    },

    async buscarPorId(id) {
        const [resultado] = await conexao.execute(
            'SELECT * FROM fornecedores WHERE id = ?',
            [id]
        );

        return resultado[0];
    },

    async atualizar(id, dados) {
        const [resultado] = await conexao.execute(
            'UPDATE fornecedores SET nome = ?, telefone = ?, email = ? WHERE id = ?',
            [dados.nome, dados.telefone, dados.email, id]
        );

        return resultado;
    },

    async excluir(id) {
        const [resultado] = await conexao.execute(
            'DELETE FROM fornecedores WHERE id = ?',
            [id]
        );

        return resultado;
    }
};

module.exports = Fornecedor;