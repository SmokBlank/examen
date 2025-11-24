const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json([
        { id: 1, nombre: 'Matemáticas' },
        { id: 2, nombre: 'Física' },
        { id: 3, nombre: 'Programación' },
        { id: 4, nombre: 'Base de Datos' },
        { id: 5, nombre: 'Redes' }
    ]);
});

module.exports = router;