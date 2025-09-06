import { Database } from './database';
import { TaskRepository } from './taskRepository';
import { Task, CreateTaskInput, UpdateTaskInput } from './types';

async function demonstrateCRUD() {
  const db = Database.getInstance();
  const taskRepo = new TaskRepository();

  try {
    // Conectar a la base de datos
    console.log('🔗 Conectando a la base de datos...');
    await db.connect();

    // Verificar conexión
    const isConnected = await db.testConnection();
    if (!isConnected) {
      throw new Error('No se pudo establecer conexión con la base de datos');
    }
    console.log('✅ Conexión establecida correctamente');

    // **CREATE - Crear nuevas tareas**
    console.log('\n📝 CREANDO NUEVAS TAREAS...');
    
    const newTask1: CreateTaskInput = {
      title: 'Aprender TypeScript',
      description: 'Estudiar los fundamentos de TypeScript y sus tipos',
      completed: false
    };

    const newTask2: CreateTaskInput = {
      title: 'Configurar Docker',
      description: 'Instalar y configurar Docker para desarrollo',
      completed: true
    };

    const createdTask1 = await taskRepo.create(newTask1);
    const createdTask2 = await taskRepo.create(newTask2);
    
    console.log('Tarea creada 1:', createdTask1);
    console.log('Tarea creada 2:', createdTask2);

    // **READ - Leer todas las tareas**
    console.log('\n📚 LEYENDO TODAS LAS TAREAS...');
    const allTasks = await taskRepo.findAll();
    console.log(`Se encontraron ${allTasks.length} tareas:`);
    allTasks.forEach((task, index) => {
      console.log(`${index + 1}. ${task.title} - ${task.completed ? '✅' : '❌'}`);
    });

    // **READ - Leer tarea por ID**
    console.log('\n🔍 LEYENDO TAREA POR ID...');
    if (createdTask1.id) {
      const taskById = await taskRepo.findById(createdTask1.id);
      console.log('Tarea encontrada por ID:', taskById);
    }

    // **UPDATE - Actualizar una tarea**
    console.log('\n✏️  ACTUALIZANDO TAREA...');
    if (createdTask1.id) {
      const updateData: UpdateTaskInput = {
        title: 'Dominar TypeScript',
        description: 'Estudiar TypeScript avanzado con generics y decoradores',
        completed: true
      };

      const updatedTask = await taskRepo.update(createdTask1.id, updateData);
      console.log('Tarea actualizada:', updatedTask);
    }

    // **READ - Filtrar tareas completadas**
    console.log('\n✅ LEYENDO TAREAS COMPLETADAS...');
    const completedTasks = await taskRepo.findByCompleted(true);
    console.log(`Tareas completadas (${completedTasks.length}):`);
    completedTasks.forEach(task => {
      console.log(`- ${task.title}`);
    });

    // **READ - Filtrar tareas pendientes**
    console.log('\n⏳ LEYENDO TAREAS PENDIENTES...');
    const pendingTasks = await taskRepo.findByCompleted(false);
    console.log(`Tareas pendientes (${pendingTasks.length}):`);
    pendingTasks.forEach(task => {
      console.log(`- ${task.title}`);
    });

    // **COUNT - Contar tareas**
    console.log('\n📊 CONTANDO TAREAS...');
    const totalTasks = await taskRepo.count();
    console.log(`Total de tareas en la base de datos: ${totalTasks}`);

    // **DELETE - Eliminar una tarea**
    console.log('\n🗑️  ELIMINANDO TAREA...');
    if (createdTask2.id) {
      const deleted = await taskRepo.delete(createdTask2.id);
      console.log(`Tarea eliminada: ${deleted ? 'Sí' : 'No'}`);
      
      // Verificar que se eliminó
      const deletedTask = await taskRepo.findById(createdTask2.id);
      console.log('Verificación - Tarea después de eliminar:', deletedTask);
    }

    // **READ FINAL - Estado final de las tareas**
    console.log('\n📋 ESTADO FINAL DE LAS TAREAS...');
    const finalTasks = await taskRepo.findAll();
    console.log(`Tareas restantes: ${finalTasks.length}`);
    finalTasks.forEach(task => {
      console.log(`ID: ${task.id} | ${task.title} | ${task.completed ? '✅' : '❌'}`);
    });

  } catch (error) {
    console.error('❌ Error en la demostración CRUD:', error);
  } finally {
    // Cerrar conexión
    await db.disconnect();
    console.log('\n🔌 Conexión cerrada');
  }
}

// Función principal
async function main() {
  console.log('🚀 Iniciando aplicación CRUD de Tareas con MySQL');
  console.log('='.repeat(50));
  
  await demonstrateCRUD();
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ Demostración completada');
}

// Ejecutar si este archivo es el punto de entrada
if (require.main === module) {
  main().catch((error) => {
    console.error('Error fatal:', error);
    process.exit(1);
  });
}

export { main, demonstrateCRUD };
