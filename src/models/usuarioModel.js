const db = require('../../config/db');

class UsuarioModel {
    static async buscarPorEmail(email) {
        const sql = 'SELECT * FROM usuarios WHERE email = ?';
        const [linhas] = await db.promise().query(sql, [email]);
        return linhas[0];
    }
}

module.exports = UsuarioModel;
