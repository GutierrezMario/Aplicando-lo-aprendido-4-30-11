import { filtrarPorEstado, ordenarPorCampo } from '../core/taskLogic.js';
import { mostrarDetalles } from './detallesTareaUI.js';

const menuVerTareas = async (tareas, preguntar) => {
  console.log('\n Ver tareas');
  console.log('1. Todas\n2. Pendientes\n3. En curso\n4. Terminadas\n0. Volver');
  const opcion = await preguntar('Elegí una opción: ');

  const estados = {
    '1': 'TODAS',
    '2': 'PENDIENTE',
    '3': 'EN_CURSO',
    '4': 'TERMINADA',
  };

  if (opcion === '0') return tareas;
  if (!estados[opcion]) {
    console.log('Opción inválida.');
    return tareas;
  }

  const filtradas = tareas.filter(filtrarPorEstado(estados[opcion]));
  const campo = await preguntar('Ordenar por (titulo, creadaEn, vencimiento): ');
  const ordenadas = [...filtradas].sort(ordenarPorCampo(campo));

  ordenadas.forEach((t) =>
    console.log(`- ${t.titulo} | Estado: ${t.estado} | ID: ${t.id}`)
  );

  const id = await preguntar('Ver detalles de tarea (ID) o 0 para volver: ');
  if (id === '0') return tareas;

  const seleccionada = tareas.find((t) => t.id === id);
  if (!seleccionada) console.log('ID no encontrado.');
  else await mostrarDetalles(seleccionada, preguntar, tareas);

  return tareas;
};

export { menuVerTareas };