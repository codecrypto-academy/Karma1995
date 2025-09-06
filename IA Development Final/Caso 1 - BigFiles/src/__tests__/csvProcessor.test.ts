import { CSVProcessorApp } from '../csvProcessor';
import * as fs from 'fs';
import * as path from 'path';

describe('CSVProcessorApp', () => {
  const testDataDir = path.join(__dirname, '../../test-app-data');
  let app: CSVProcessorApp;

  beforeEach(() => {
    app = new CSVProcessorApp(testDataDir);
  });

  afterEach(() => {
    // Limpiar archivos de prueba
    if (fs.existsSync(testDataDir)) {
      fs.rmSync(testDataDir, { recursive: true, force: true });
    }
  });

  describe('constructor', () => {
    it('debería inicializarse con directorio personalizado', () => {
      const customDir = 'custom-data';
      const customApp = new CSVProcessorApp(customDir);
      
      expect(customApp.salesFilePath).toContain('custom-data');
      expect(customApp.statsFilePath).toContain('custom-data');
    });

    it('debería usar directorio por defecto', () => {
      const defaultApp = new CSVProcessorApp();
      
      expect(defaultApp.salesFilePath).toContain('data');
      expect(defaultApp.statsFilePath).toContain('data');
    });
  });

  describe('run', () => {
    it('debería generar archivos con pocos registros', async () => {
      const recordCount = 10;
      
      await app.run(recordCount);

      // Verificar que se crearon los archivos
      expect(fs.existsSync(app.salesFilePath)).toBe(true);
      expect(fs.existsSync(app.statsFilePath)).toBe(true);

      // Verificar que los archivos no están vacíos
      const salesSize = fs.statSync(app.salesFilePath).size;
      const statsSize = fs.statSync(app.statsFilePath).size;
      
      expect(salesSize).toBeGreaterThan(0);
      expect(statsSize).toBeGreaterThan(0);
    }, 30000); // Timeout extendido para operaciones de archivo

    it('debería manejar diferentes tamaños de registros', async () => {
      const recordCounts = [1, 5, 50];
      
      for (const count of recordCounts) {
        // Limpiar antes de cada prueba
        if (fs.existsSync(testDataDir)) {
          fs.rmSync(testDataDir, { recursive: true, force: true });
        }
        
        await app.run(count);
        
        expect(fs.existsSync(app.salesFilePath)).toBe(true);
        expect(fs.existsSync(app.statsFilePath)).toBe(true);
      }
    }, 30000);

    it('debería generar estadísticas válidas', async () => {
      await app.run(100);

      // Leer el archivo de estadísticas y verificar su contenido
      const statsContent = fs.readFileSync(app.statsFilePath, 'utf8');
      const lines = statsContent.split('\n').filter(line => line.trim() !== '');
      
      expect(lines.length).toBeGreaterThan(1); // Header + al menos una línea de datos
      expect(lines[0]).toContain('año,mes,numero_ventas,total_maximo,total_minimo,total_media,desviacion_tipica');
    }, 30000);
  });

  describe('analyzeExistingFile', () => {
    it('debería analizar un archivo CSV existente', async () => {
      // Primero crear un archivo
      await app.run(50);
      const salesFile = app.salesFilePath;
      
      // Limpiar el archivo de estadísticas
      if (fs.existsSync(app.statsFilePath)) {
        fs.unlinkSync(app.statsFilePath);
      }

      // Analizar el archivo existente
      await app.analyzeExistingFile(salesFile);

      expect(fs.existsSync(app.statsFilePath)).toBe(true);
    }, 30000);

    it('debería manejar archivo inexistente', async () => {
      const nonExistentFile = path.join(testDataDir, 'non-existent.csv');
      
      await expect(app.analyzeExistingFile(nonExistentFile)).rejects.toThrow('El archivo no existe');
    });
  });

  describe('getters', () => {
    it('debería retornar las rutas correctas', () => {
      expect(app.salesFilePath).toContain('sales_data.csv');
      expect(app.statsFilePath).toContain('monthly_stats.csv');
      expect(app.salesFilePath).toContain(testDataDir);
      expect(app.statsFilePath).toContain(testDataDir);
    });
  });
});
