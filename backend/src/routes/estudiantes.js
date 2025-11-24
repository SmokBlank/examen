const express = require('express');
const router = express.Router();

// Ruta simple de prueba
router.get('/', (req, res) => {
    res.json([
        { id: 1, nombre: 'Mark Fuentes', ci: '7904996', email: 'mark@gmail.com' },
        { id: 2, nombre: 'Ana García', ci: '1234567', email: 'ana@gmail.com' },
        { id: 3, nombre: 'Luis Martínez', ci: '7654321', email: 'luis@gmail.com' }
    ]);
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ 
        id: parseInt(id), 
        nombre: 'Estudiante ' + id,
        message: 'Detalles del estudiante'
    });
});

module.exports = router;