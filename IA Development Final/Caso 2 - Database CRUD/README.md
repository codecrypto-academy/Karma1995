# MySQL CRUD Application con TypeScript

Una aplicación TypeScript completa que implementa operaciones CRUD (Create, Read, Update, Delete) para una base de datos MySQL. La aplicación incluye un sistema de gestión de tareas con tests unitarios y configuración Docker para desarrollo.

## 🚀 Características

- **TypeScript**: Tipado estático para mejor desarrollo y mantenimiento
- **MySQL**: Base de datos relacional con Docker Compose
- **CRUD Completo**: Operaciones Create, Read, Update, Delete
- **Tests Unitarios**: Tests completos con Jest
- **Docker**: Configuración lista para desarrollo
- **Patrón Singleton**: Gestión eficiente de conexiones a la base de datos
- **Manejo de Errores**: Gestión robusta de errores y excepciones

## 📋 Estructura del Proyecto

```
.
├── src/
│   ├── __tests__/           # Tests unitarios
│   │   ├── database.test.ts
│   │   └── taskRepository.test.ts
│   ├── database.ts          # Clase de conexión a la base de datos
│   ├── taskRepository.ts    # Operaciones CRUD para tareas
│   ├── types.ts            # Interfaces y tipos TypeScript
│   └── main.ts             # Archivo principal con demos CRUD
├── database/
│   └── init.sql            # Script de inicialización de la base de datos
├── docker-compose.yml       # Configuración de Docker Compose
├── package.json
├── tsconfig.json
├── jest.config.js
└── .env                    # Variables de entorno
```

## 🗄️ Esquema de Base de Datos

La tabla `task` contiene:

- `id`: INT (Primary Key, Auto Increment)
- `title`: VARCHAR(255) (NOT NULL)
- `description`: TEXT
- `completed`: BOOLEAN (Default: FALSE)
- `created_at`: DATETIME (Default: CURRENT_TIMESTAMP)
- `updated_at`: DATETIME (Default: CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)

## 🛠️ Instalación

1. **Clonar el repositorio** (si aplica):
   ```bash
   git clone <repository-url>
   cd mysql-crud-app
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**:
   El archivo `.env` ya está configurado con los valores por defecto:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=appuser
   DB_PASSWORD=apppassword
   DB_NAME=ia
   ```

## 🐳 Configuración con Docker

1. **Levantar la base de datos**:
   ```bash
   npm run docker:up
   ```

2. **Verificar que MySQL esté corriendo**:
   ```bash
   npm run docker:logs
   ```

3. **Detener la base de datos** (cuando termines):
   ```bash
   npm run docker:down
   ```

## 🚀 Uso

### Desarrollo

```bash
# Ejecutar en modo desarrollo (con ts-node)
npm run dev

# Compilar TypeScript
npm run build

# Ejecutar la aplicación compilada
npm start
```

### Testing

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch
```

## 📚 API del Repositorio

### TaskRepository

La clase `TaskRepository` proporciona las siguientes operaciones:

#### `create(taskInput: CreateTaskInput): Promise<Task>`
Crea una nueva tarea.

```typescript
const task = await taskRepo.create({
  title: 'Mi nueva tarea',
  description: 'Descripción opcional',
  completed: false
});
```

#### `findAll(): Promise<Task[]>`
Obtiene todas las tareas ordenadas por fecha de creación.

```typescript
const tasks = await taskRepo.findAll();
```

#### `findById(id: number): Promise<Task | null>`
Busca una tarea por su ID.

```typescript
const task = await taskRepo.findById(1);
```

#### `update(id: number, taskInput: UpdateTaskInput): Promise<Task | null>`
Actualiza una tarea existente.

```typescript
const updatedTask = await taskRepo.update(1, {
  title: 'Título actualizado',
  completed: true
});
```

#### `delete(id: number): Promise<boolean>`
Elimina una tarea por su ID.

```typescript
const deleted = await taskRepo.delete(1);
```

#### `findByCompleted(completed: boolean): Promise<Task[]>`
Filtra tareas por estado de completado.

```typescript
const completedTasks = await taskRepo.findByCompleted(true);
const pendingTasks = await taskRepo.findByCompleted(false);
```

#### `count(): Promise<number>`
Cuenta el total de tareas.

```typescript
const total = await taskRepo.count();
```

## 🏗️ Arquitectura

### Patrón Singleton para Base de Datos
La clase `Database` implementa el patrón Singleton para asegurar una sola instancia de conexión a la base de datos.

### Separación de Responsabilidades
- **Database**: Manejo de conexiones
- **TaskRepository**: Operaciones CRUD específicas para tareas
- **Types**: Definiciones de tipos TypeScript
- **Main**: Demostración y punto de entrada

### Manejo de Errores
Cada operación incluye manejo robusto de errores con logs informativos.

## 🧪 Tests

Los tests incluyen:

- **Database Tests**: Conexión, desconexión, singleton pattern
- **TaskRepository Tests**: Todas las operaciones CRUD
- **Mocking**: MySQL y dependencias mockeadas para tests unitarios
- **Cobertura**: Tests completos para casos exitosos y de error

## 📝 Scripts Disponibles

```json
{
  "build": "tsc",                    // Compilar TypeScript
  "start": "node dist/main.js",      // Ejecutar aplicación compilada
  "dev": "ts-node src/main.ts",      // Ejecutar en desarrollo
  "test": "jest",                    // Ejecutar tests
  "test:watch": "jest --watch",      // Tests en modo watch
  "docker:up": "docker-compose up -d",     // Levantar MySQL
  "docker:down": "docker-compose down",    // Bajar MySQL
  "docker:logs": "docker-compose logs -f mysql"  // Ver logs de MySQL
}
```

## 🔧 Configuración

### TypeScript
Configurado para ES2020 con strict mode y tipos completos.

### Jest
Configurado para TypeScript con cobertura de código.

### Docker Compose
MySQL 8.0 con inicialización automática de la base de datos.

## 🤝 Contribuciones

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Troubleshooting

### Error de conexión a MySQL
1. Verificar que Docker esté corriendo
2. Verificar que el puerto 3306 esté disponible
3. Revisar las variables de entorno en `.env`

### Errores de compilación TypeScript
1. Verificar que todas las dependencias estén instaladas: `npm install`
2. Limpiar y recompilar: `rm -rf dist && npm run build`

### Tests fallando
1. Verificar que las dependencias de desarrollo estén instaladas
2. Ejecutar tests individualmente para identificar problemas específicos
