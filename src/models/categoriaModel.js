const db = require('../../config/db');

class CategoriaModel {
    static async listarTodas() {
        const sql = 'SELECT * FROM categorias ORDER BY nome ASC';
        const [linhas] = await db.promise().query(sql);
        return linhas;
    }
}

module.exports = CategoriaModel;
