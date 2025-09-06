# Generador y Analizador de CSV

Un programa en TypeScript que genera aleatoriamente un archivo CSV con millones de registros de ventas y crea un análisis estadístico agrupado por año y mes.

## 🚀 Características

- **Generación de datos aleatorios**: Crea 1,000,000 registros de ventas por defecto (configurable)
- **Análisis estadístico**: Agrupa datos por año y mes calculando:
  - Número de ventas
  - Total máximo
  - Total mínimo
  - Media aritmética
  - Desviación típica
- **Archivos CSV**: Exporta tanto los datos originales como las estadísticas
- **Tests unitarios**: Cobertura completa con Jest
- **TypeScript**: Código tipado y robusto

## 📊 Estructura de Datos

### Registro de Venta
```typescript
interface SalesRecord {
  id: number;           // ID único del registro
  order_id: number;     // ID del pedido (1-100,000)
  customer_id: number;  // ID del cliente (1-10,000)
  total: number;        // Total de la venta (10.00-5,000.00)
  fecha: Date;          // Fecha aleatoria (2020-2024)
}
```

### Estadísticas Mensuales
```typescript
interface MonthlyStats {
  año: number;              // Año
  mes: number;              // Mes (1-12)
  numero_ventas: number;    // Cantidad de ventas
  total_maximo: number;     // Venta máxima del mes
  total_minimo: number;     // Venta mínima del mes
  total_media: number;      // Promedio de ventas
  desviacion_tipica: number; // Desviación estándar
}
```

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd csv-generator-analyzer

# Instalar dependencias
npm install

# Compilar TypeScript
npm run build
```

## 🎯 Uso

### Ejecución básica (1,000,000 registros)
```bash
npm start
```

### Ejecución con número personalizado de registros
```bash
npm run dev -- 500000    # 500,000 registros
npm start 100000         # 100,000 registros (compilado)
```

### Desarrollo
```bash
npm run dev              # Ejecutar con ts-node
```

## 🧪 Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

## 📁 Estructura del Proyecto

```
src/
├── types.ts              # Interfaces y tipos TypeScript
├── dataGenerator.ts      # Generador de datos aleatorios
├── dataAnalyzer.ts       # Analizador estadístico
├── csvHandler.ts         # Manejo de archivos CSV
├── csvProcessor.ts       # Aplicación principal
├── index.ts             # Punto de entrada
└── __tests__/           # Tests unitarios
    ├── dataGenerator.test.ts
    ├── dataAnalyzer.test.ts
    ├── csvHandler.test.ts
    └── csvProcessor.test.ts
```

## 📄 Archivos Generados

### `data/sales_data.csv`
Archivo principal con todos los registros de ventas:
```csv
id,order_id,customer_id,total,fecha
1,45623,7892,1247.53,2023-03-15
2,78912,2341,876.22,2022-11-28
...
```

### `data/monthly_stats.csv`
Estadísticas agrupadas por año y mes:
```csv
año,mes,numero_ventas,total_maximo,total_minimo,total_media,desviacion_tipica
2020,1,8234,4999.87,10.05,2504.23,1445.67
2020,2,7892,4998.12,10.12,2498.45,1441.23
...
```

## 🔧 API

### DataGenerator
```typescript
// Generar un registro individual
const record = DataGenerator.generateSalesRecord(1);

// Generar múltiples registros
const records = DataGenerator.generateSalesRecords(1000);
```

### DataAnalyzer
```typescript
// Analizar datos por mes
const monthlyStats = DataAnalyzer.analyzeByMonth(records);

// Obtener resumen general
const summary = DataAnalyzer.getGeneralSummary(records);
```

### CSVHandler
```typescript
// Escribir registros de ventas
await CSVHandler.writeSalesRecords(records, 'sales.csv');

// Escribir estadísticas
await CSVHandler.writeMonthlyStats(stats, 'stats.csv');

// Leer registros
const records = await CSVHandler.readSalesRecords('sales.csv');
```

### CSVProcessorApp
```typescript
const app = new CSVProcessorApp('data');

// Ejecutar proceso completo
await app.run(1000000);

// Analizar archivo existente
await app.analyzeExistingFile('existing-sales.csv');
```

## 📈 Rendimiento

- **1,000,000 registros**: ~150-200 MB archivo CSV
- **Tiempo de procesamiento**: ~30-60 segundos (dependiendo del hardware)
- **Memoria utilizada**: ~500-800 MB durante el procesamiento
- **Estadísticas generadas**: ~60 meses (2020-2024)

## 🎯 Ejemplos de Salida

```
🚀 Iniciando generación de datos CSV...
📊 Generando 1,000,000 registros de ventas...
⏳ Generando datos aleatorios...
💾 Escribiendo archivo de ventas...
✅ Archivo de ventas generado: data/sales_data.csv
📈 Analizando datos por año y mes...
💾 Escribiendo archivo de estadísticas...
✅ Archivo de estadísticas generado: data/monthly_stats.csv

✅ ¡Proceso completado exitosamente!
📄 Archivos generados:
   • data/sales_data.csv (152.3 MB)
   • data/monthly_stats.csv (0.003 MB)
⏱️  Tiempo de procesamiento: 45.2 segundos

📊 Resumen de datos:
   • Total de registros: 1,000,000
   • Rango de fechas: Mon Jan 01 2020 - Tue Dec 31 2024
   • Ingresos totales: $2,504,567,891.23
   • Valor promedio por pedido: $2,504.57
   • Períodos analizados: 60 meses
```

## 🤝 Contribución

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -am 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Crea un Pull Request

## 📋 Requisitos

- Node.js >= 16.0.0
- npm >= 7.0.0
- TypeScript >= 5.0.0

## 📝 Licencia

MIT License - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🐛 Troubleshooting

### Error de memoria
Si encuentras errores de memoria con datasets muy grandes:
```bash
node --max-old-space-size=4096 dist/index.js 5000000
```

### Permisos de escritura
Asegúrate de que el directorio de datos tenga permisos de escritura:
```bash
chmod 755 data/
```

### Dependencias faltantes
Si tienes problemas con las dependencias:
```bash
rm -rf node_modules package-lock.json
npm install
```
