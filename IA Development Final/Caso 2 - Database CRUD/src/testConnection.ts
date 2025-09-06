import { Database } from './database';
import { TaskRepository } from './taskRepository';

async function testConnection() {
  const db = Database.getInstance();
  const taskRepo = new TaskRepository();

  try {
    console.log('🔗 Probando conexión a MySQL...');
    
    // Conectar a la base de datos
    await db.connect();
    console.log('✅ Conexión establecida correctamente');

    // Probar la conexión
    const isConnected = await db.testConnection();
    console.log(`🔍 Test de conexión: ${isConnected ? '✅ EXITOSO' : '❌ FALLÓ'}`);

    if (isConnected) {
      // Probar operaciones básicas
      console.log('\n📊 Probando operaciones básicas...');
      
      // Contar tareas existentes
      const totalTasks = await taskRepo.count();
      console.log(`📈 Total de tareas en la base de datos: ${totalTasks}`);
      
      // Obtener todas las tareas
      const allTasks = await taskRepo.findAll();
      console.log(`📋 Tareas encontradas: ${allTasks.length}`);
      
      if (allTasks.length > 0) {
        console.log('\n🔍 Primeras tareas:');
        allTasks.slice(0, 3).forEach((task, index) => {
          console.log(`  ${index + 1}. ${task.title} - ${task.completed ? '✅' : '⏳'}`);
        });
      }

      // Crear una nueva tarea de prueba
      console.log('\n✏️  Creando tarea de prueba...');
      const newTask = await taskRepo.create({
        title: `Test de conexión - ${new Date().toLocaleString('es-ES')}`,
        description: 'Tarea creada para probar la conexión a la base de datos',
        completed: false
      });
      
      console.log(`✅ Nueva tarea creada con ID: ${newTask.id}`);
      
      // Verificar la creación
      const finalCount = await taskRepo.count();
      console.log(`📊 Total de tareas después de crear: ${finalCount}`);

      console.log('\n🎉 ¡Todas las pruebas de conexión fueron exitosas!');
    }

  } catch (error) {
    console.error('❌ Error durante las pruebas:', error);
  } finally {
    // Cerrar conexión
    await db.disconnect();
    console.log('🔌 Conexión cerrada');
  }
}

// Ejecutar las pruebas
testConnection().catch(console.error);
