import { menuEditarTarea } from './editarTareaUI.js';

const mostrarDetalles = async (tarea, preguntar, tareas) => {
  console.log('\n Detalles de la tarea');
  console.log(`Título: ${tarea.titulo}`);
  console.log(`Descripción: ${tarea.descripcion || 'Sin datos'}`);
  console.log(`Estado: ${tarea.estado}`);
  console.log(`Dificultad: ${tarea.dificultad || '+--'}`);
  console.log(`Vencimiento: ${tarea.vencimiento || 'Sin datos'}`);
  console.log(`Creada en: ${new Date(tarea.creadaEn).toLocaleString()}`);
  console.log(`Última edición: ${new Date(tarea.ultimaEdicion).toLocaleString()}`);

  const accion = await preguntar('Presioná E para editar o 0 para volver: ');
  if (accion.toUpperCase() === 'E') {
    const nuevas = await menuEditarTarea(tarea, preguntar, tareas);
    return nuevas;
  }

  return tareas;
};

export { mostrarDetalles };