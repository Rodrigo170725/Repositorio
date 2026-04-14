// ═══════════════════════════════════════════════════
// src/middlewares/authMiddleware.js
// Verifica que la petición venga con un token válido
// ═══════════════════════════════════════════════════
const jwt = require('jsonwebtoken');

// ─── ¿Qué es un token JWT? ────────────────────────
// Es una cadena de texto que prueba que el usuario ya inició sesión.
// ─── MIDDLEWARE DE VERIFICACIÓN ───────────────────
const verificarToken = (req, res, next) => {
    // El token viene en el header de la petición
    // Formato: Authorization: Bearer eyJ...
    const authHeader = req.headers['authorization'];
    
    // Extraer solo el token (quitar la palabra 'Bearer ')
    const token = authHeader && authHeader.split(' ')[1];

    // Si no hay token → rechazar la petición (401 Unauthorized)
    if (!token) {
        return res.status(401).json({
            mensaje: 'Acceso denegado. Debes iniciar sesión primero.'
        });
    }

    try {
        // Verificar que el token sea válido y no haya expirado
        // Usamos la misma clave secreta que definimos en el login
        const datos = jwt.verify(token, process.env.JWT_SECRET);
        
        // Guardamos los datos decodificados (id, username) en el objeto req
        // para que el controlador pueda saber quién está haciendo la petición
        req.usuario = datos; 

        next(); // ¡Todo bien! Continuar al controlador
    } catch (error) {
        // Si el token es falso o ya caducó (403 Forbidden)
        return res.status(403).json({
            mensaje: 'Token inválido o expirado. Inicia sesión de nuevo.'
        });
    }
};

module.exports = { verificarToken };