const crearTarea = (id, titulo, descripcion, estado, dificultad, vencimiento, ahora) =>
  Object.freeze({
    id,
    titulo,
    descripcion,
    estado,
    dificultad,
    vencimiento,
    creadaEn: ahora,
    ultimaEdicion: ahora,
  });

const agregarTarea = (tareas, tarea) =>
  Object.freeze([tarea, ...tareas]);

const actualizarTarea = (tareas, id, nuevosDatos, ahora) =>
  Object.freeze(
    tareas.map((t) =>
      t.id === id
        ? Object.freeze({ ...t, ...nuevosDatos, ultimaEdicion: ahora })
        : t
    )
  );

const eliminarTarea = (tareas, id) =>
  Object.freeze(tareas.filter((t) => t.id !== id));

const filtrarPorEstado = (estado) => (t) =>
  estado === 'TODAS' || t.estado === estado;

const buscarPorTitulo = (clave) => (t) =>
  t.titulo.toLowerCase().includes(clave.toLowerCase());

const ordenarPorCampo = (campo) => (a, b) =>
  a[campo] < b[campo] ? -1 : a[campo] > b[campo] ? 1 : 0;

export {
  crearTarea,
  agregarTarea,
  actualizarTarea,
  eliminarTarea,
  filtrarPorEstado,
  buscarPorTitulo,
  ordenarPorCampo,
};