import readline from 'readline';
import { menuAgregarTarea } from './AgregarTareaUI.js';
import { menuVerTareas } from './verTareasUI.js';
import { menuBuscarTarea } from './buscarTareaUI.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let tareas = Object.freeze([]);

const preguntar = (texto) =>
  new Promise((res) => rl.question(texto, res));

const menuPrincipal = async () => {
  console.log('\n Lista de Tareas - Funcional');

  while (true) {
    console.log('\n1. Ver tareas\n2. Buscar tarea\n3. Agregar tarea\n0. Salir');
    const opcion = await preguntar('Elegí una opción: ');

    if (opcion === '1') tareas = await menuVerTareas(tareas, preguntar);
    else if (opcion === '2') tareas = await menuBuscarTarea(tareas, preguntar);
    else if (opcion === '3') tareas = await menuAgregarTarea(tareas, preguntar);
    else if (opcion === '0') break;
    else console.log('Opción inválida. Intentá de nuevo.');
  }

  console.log(' Nos vemos');
  rl.close();
};
export { menuPrincipal };