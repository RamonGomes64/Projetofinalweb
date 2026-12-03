const db = require('../../config/db');

class InstrumentoModel {
    static async listarTodos() {
        const sql = `
            SELECT i.*, c.nome AS categoria_nome 
            FROM instrumentos i
            LEFT JOIN categorias c ON i.categoria_id = c.id
            ORDER BY i.nome ASC
        `;
        const [linhas] = await db.promise().query(sql);
        return linhas;
    }

    static async criar(dados) {
        const sql = `
            INSERT INTO instrumentos (nome, marca, modelo, descricao, preco, quantidade_estoque, categoria_id) 
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        const valores = [
            dados.nome, 
            dados.marca, 
            dados.modelo, 
            dados.descricao, 
            dados.preco, 
            dados.quantidade_estoque, 
            dados.categoria_id
        ];
        const [resultado] = await db.promise().query(sql, valores);
        return resultado.insertId;
    }

    static async buscarPorId(id) {
        const sql = 'SELECT * FROM instrumentos WHERE id = ?';
        const [linhas] = await db.promise().query(sql, [id]);
        return linhas[0];
    }

    static async atualizarQuantidade(id, novaQuantidade) {
        const sql = 'UPDATE instrumentos SET quantidade_estoque = ? WHERE id = ?';
        await db.promise().query(sql, [novaQuantidade, id]);
    }
        static async excluir(id) {
        const sql = 'DELETE FROM instrumentos WHERE id = ?';
        await db.promise().query(sql, [id]);
    }

}

module.exports = InstrumentoModel;
