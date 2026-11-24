const conexao = require('../config/database');

const Movimentacao = {
    async registrar(dados) {
        const conexaoIndividual = await conexao.getConnection();

        try {
            await conexaoIndividual.beginTransaction();

            const [instrumentos] = await conexaoIndividual.execute(
                'SELECT quantidade FROM instrumentos WHERE id = ? FOR UPDATE',
                [dados.instrumento_id]
            );

            if (instrumentos.length === 0) {
                throw new Error('Instrumento não encontrado.');
            }

            const estoqueAtual = instrumentos[0].quantidade;

            if (dados.tipo === 'saida' && estoqueAtual < dados.quantidade) {
                throw new Error('Estoque insuficiente.');
            }

            const novaQuantidade = dados.tipo === 'entrada'
                ? estoqueAtual + dados.quantidade
                : estoqueAtual - dados.quantidade;

            await conexaoIndividual.execute(
                'UPDATE instrumentos SET quantidade = ? WHERE id = ?',
                [novaQuantidade, dados.instrumento_id]
            );

            const [resultado] = await conexaoIndividual.execute(
                `INSERT INTO movimentacoes
                (tipo, quantidade, data_movimentacao, instrumento_id, usuario_id)
                VALUES (?, ?, NOW(), ?, ?)`,
                [
                    dados.tipo,
                    dados.quantidade,
                    dados.instrumento_id,
                    dados.usuario_id
                ]
            );

            await conexaoIndividual.commit();

            return resultado.insertId;

        } catch (erro) {
            await conexaoIndividual.rollback();
            throw erro;

        } finally {
            conexaoIndividual.release();
        }
    },

    async listar() {
        const [resultado] = await conexao.execute(
            `SELECT m.*, i.nome AS instrumento, u.nome AS usuario
            FROM movimentacoes m
            INNER JOIN instrumentos i ON m.instrumento_id = i.id
            INNER JOIN usuarios u ON m.usuario_id = u.id
            ORDER BY m.data_movimentacao DESC`
        );

        return resultado;
    },

    async buscarPorId(id) {
        const [resultado] = await conexao.execute(
            'SELECT * FROM movimentacoes WHERE id = ?',
            [id]
        );

        return resultado[0];
    }
};

module.exports = Movimentacao;