const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const { estudiante_id, materia_id, nota } = req.body;
    res.json({
        message: 'Nota registrada exitosamente',
        data: {
            id: Math.floor(Math.random() * 1000),
            estudiante_id,
            materia_id, 
            nota,
            fecha: new Date().toISOString()
        }
    });
});

router.get('/estudiante/:id', (req, res) => {
    const { id } = req.params;
    res.json({
        estudiante_id: parseInt(id),
        notas: [
            { materia: 'Matemáticas', nota: 85.5 },
            { materia: 'Programación', nota: 92.0 }
        ],
        promedio: 88.75
    });
});

module.exports = router;