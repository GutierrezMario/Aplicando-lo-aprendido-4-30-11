import { generarId } from '../utils/idGenerator.js';
import { crearTarea, agregarTarea } from '../core/taskLogic.js';

const menuAgregarTarea = async (tareas, preguntar) => {
  console.log('\n Agregar nueva tarea');

  const titulo = await preguntar('Título: ');
  const descripcion = await preguntar('Descripción: ');
  const estado = await preguntar('Estado (PENDIENTE, EN_CURSO, TERMINADA): ');
  const dificultad = await preguntar('Dificultad (BAJA, MEDIA, ALTA): ');
  const vencimiento = await preguntar('Fecha de vencimiento (opcional): ');
  const ahora = Date.now();

  const nueva = crearTarea(
    generarId(),
    titulo,
    descripcion,
    estado,
    dificultad,
    vencimiento || null,
    ahora
  );

  console.log(' Tarea agregada.');
  return agregarTarea(tareas, nueva);
};

export { menuAgregarTarea };