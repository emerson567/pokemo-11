require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());


const authRoutes = require('./routes/auth.routes');
const pokemonRoutes = require('./routes/pokemon.routes');


app.use('/api/auth', authRoutes);
app.use('/api', pokemonRoutes);


app.get('/', (req, res) => {
    res.json({ message: '¡Servidor funcionando!' });
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
    });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});