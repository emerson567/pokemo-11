const express = require('express');
const router = express.Router();
const Pokemon = require('../models/Pokemon');


const auth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'No se proporcionó token'
            });
        }

        const token = authHeader.startsWith('Bearer ') ?
            authHeader.slice(7) :
            authHeader;

        const jwt = require('jsonwebtoken');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(403).json({
            success: false,
            message: 'Token inválido o expirado'
        });
    }
};


router.get('/pokemon', auth, async(req, res) => {
    try {
        const pokemonList = await Pokemon.getAll();
        res.status(200).json({
            success: true,
            count: pokemonList.length,
            data: pokemonList
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener Pokémon',
            error: error.message
        });
    }
});

module.exports = router;