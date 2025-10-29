const Pokemon = require('../models/Pokemon');

exports.getAllPokemon = async(req, res) => {
    try {
        const pokemonList = await Pokemon.getAll();
        res.status(200).json({
            success: true,
            count: pokemonList.length,
            data: pokemonList
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener Pokémon',
            error: error.message
        });
    }
};

exports.getPokemonById = async(req, res) => {
    try {
        const { id } = req.params;
        const pokemon = await Pokemon.getById(id);

        if (!pokemon) {
            return res.status(404).json({
                success: false,
                message: 'Pokémon no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: pokemon
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener Pokémon',
            error: error.message
        });
    }
};