const db = require('../../config/db');

class MovimentacaoModel {
    static async registrar(dados) {
        const sql = `
            INSERT INTO movimentacoes_estoque (instrumento_id, usuario_id, tipo, quantidade, observacao) 
            VALUES (?, ?, ?, ?, ?)
        `;
        const valores = [
            dados.instrumento_id, 
            dados.usuario_id, 
            dados.tipo, 
            dados.quantidade, 
            dados.observacao || ''
        ];
        const [resultado] = await db.promise().query(sql, valores);
        return resultado.insertId;
    }

    static async listarHistorico() {
        const sql = `
            SELECT m.*, i.nome AS instrumento_nome, u.nome AS usuario_nome 
            FROM movimentacoes_estoque m
            JOIN instrumentos i ON m.instrumento_id = i.id
            JOIN usuarios u ON m.usuario_id = u.id
            ORDER BY m.data_hora DESC
        `;
        const [linhas] = await db.promise().query(sql);
        return linhas;
    }
}

module.exports = MovimentacaoModel;
