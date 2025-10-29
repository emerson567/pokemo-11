const db = require('../config/db');

class Pokemon {
    static async getAll() {
        const [rows] = await db.query(
            'SELECT id, nombre, foto, poder, tamano, peso FROM pokemon ORDER BY id ASC'
        );
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.query(
            'SELECT id, nombre, foto, poder, tamano, peso FROM pokemon WHERE id = ?', [id]
        );
        return rows;
    }

    static async create(nombre, foto, poder, tamano, peso) {
        const [result] = await db.query(
            'INSERT INTO pokemon (nombre, foto, poder, tamano, peso) VALUES (?, ?, ?, ?, ?)', [nombre, foto, poder, tamano, peso]
        );
        return result.insertId;
    }

    static async update(id, nombre, foto, poder, tamano, peso) {
        const [result] = await db.query(
            'UPDATE pokemon SET nombre = ?, foto = ?, poder = ?, tamano = ?, peso = ? WHERE id = ?', [nombre, foto, poder, tamano, peso, id]
        );
        return result.affectedRows;
    }

    static async delete(id) {
        const [result] = await db.query('DELETE FROM pokemon WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = Pokemon;