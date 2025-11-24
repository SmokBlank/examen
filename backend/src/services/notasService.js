const Nota = require('../models/Nota');

class NotasService {
  static async registrarNota(notaData) {
    try {
      if (notaData.nota < 0 || notaData.nota > 100) {
        throw new Error('La nota debe estar entre 0 y 100');
      }

      const result = await Nota.create(notaData);
      return { success: true, id: result.insertId };
    } catch (error) {
      throw error;
    }
  }

  static async obtenerNotasConPromedio(estudiante_id) {
    try {
      const notas = await Nota.getByEstudiante(estudiante_id);
      const promedio = await Nota.getPromedio(estudiante_id);
      
      return {
        notas,
        promedio: parseFloat(promedio).toFixed(2)
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = NotasService;