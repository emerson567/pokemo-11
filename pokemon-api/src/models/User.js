const db = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
    static async findByUsername(username) {
        try {
            const [rows] = await db.query(
                'SELECT * FROM usuarios WHERE username = ?', [username]
            );
            return rows[0] || null;
        } catch (error) {
            console.error('Error en findByUsername:', error);
            throw error;
        }
    }

    static async create(username, password, role = 'user') {
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const [result] = await db.query(
                'INSERT INTO usuarios (username, password, role) VALUES (?, ?, ?)', [username, hashedPassword, role]
            );
            return result.insertId;
        } catch (error) {
            console.error('Error en create:', error);
            throw error;
        }
    }

    static async verifyPassword(plainPassword, hashedPassword) {
        try {
            if (!plainPassword || !hashedPassword) {
                throw new Error('La contraseña o el hash no pueden estar vacíos');
            }
            return await bcrypt.compare(plainPassword, hashedPassword);
        } catch (error) {
            console.error('Error en verifyPassword:', error);
            throw error;
        }
    }
}

module.exports = User;