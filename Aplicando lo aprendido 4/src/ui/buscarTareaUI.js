import { buscarPorTitulo, ordenarPorCampo } from '../core/taskLogic.js';
import { mostrarDetalles } from './detallesTareaUI.js';

const menuBuscarTarea = async (tareas, preguntar) => {
  console.log('\n🔍 Buscar tarea');
  const clave = await preguntar('Palabra clave: ');
  const resultados = tareas.filter(buscarPorTitulo(clave));

  if (resultados.length === 0) {
    console.log('No se encontraron tareas.');
    return tareas;
  }

  const campo = await preguntar('Ordenar por (titulo, creadaEn, vencimiento): ');
  const ordenadas = [...resultados].sort(ordenarPorCampo(campo));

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

export { menuBuscarTarea };