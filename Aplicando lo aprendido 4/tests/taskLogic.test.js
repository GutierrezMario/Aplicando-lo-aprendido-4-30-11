import {
  agregarTarea,
  actualizarTarea,
  eliminarTarea,
  filtrarPorEstado,
  ordenarPorCampo,
} from '../src/core/taskLogic.js';

const ahora = Date.now();

test('agrega una tarea', () => {
  const tareas = agregarTarea([], '1', 'Estudiar', ahora);
  expect(tareas).toHaveLength(1);
  expect(tareas[0].titulo).toBe('Estudiar');
});

test('actualiza el estado de una tarea', () => {
  const tareas = agregarTarea([], '1', 'Estudiar', ahora);
  const actualizadas = actualizarTarea(tareas, '1', ahora + 1000);
  expect(actualizadas[0].estado).toBe('COMPLETADA');
});

test('elimina una tarea', () => {
  const tareas = agregarTarea([], '1', 'Estudiar', ahora);
  const resultado = eliminarTarea(tareas, '1');
  expect(resultado).toHaveLength(0);
});

test('filtra por estado', () => {
  let tareas = agregarTarea([], '1', 'A', ahora);
  tareas = actualizarTarea(tareas, '1', ahora + 1000);
  const filtradas = tareas.filter(filtrarPorEstado('COMPLETADA'));
  expect(filtradas).toHaveLength(1);
});

test('ordena por título', () => {
  let tareas = [];
  tareas = agregarTarea(tareas, '1', 'B', ahora);
  tareas = agregarTarea(tareas, '2', 'A', ahora);
  const ordenadas = [...tareas].sort(ordenarPorCampo('titulo'));
  expect(ordenadas[0].titulo).toBe('A');
});