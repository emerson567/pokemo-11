const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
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


        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.error('Error de verificación:', error.message);
        res.status(403).json({
            success: false,
            message: 'Token inválido o expirado'
        });
    }
};