import { DataGenerator } from './dataGenerator';
import { DataAnalyzer } from './dataAnalyzer';
import { CSVHandler } from './csvHandler';
import * as path from 'path';

export class CSVProcessorApp {
  private readonly dataDir: string;
  private readonly salesFile: string;
  private readonly statsFile: string;

  constructor(dataDir: string = 'data') {
    this.dataDir = dataDir;
    this.salesFile = path.join(dataDir, 'sales_data.csv');
    this.statsFile = path.join(dataDir, 'monthly_stats.csv');
  }

  /**
   * Ejecuta el proceso completo: genera datos, los analiza y crea los archivos CSV
   */
  async run(recordCount: number = 1000000): Promise<void> {
    console.log('🚀 Iniciando generación de datos CSV...');
    console.log(`📊 Generando ${recordCount.toLocaleString()} registros de ventas...`);

    const startTime = Date.now();

    try {
      // 1. Generar datos aleatorios
      console.log('⏳ Generando datos aleatorios...');
      const salesData = DataGenerator.generateSalesRecords(recordCount);
      
      // 2. Escribir archivo de ventas
      console.log('💾 Escribiendo archivo de ventas...');
      await CSVHandler.writeSalesRecords(salesData, this.salesFile);
      
      // 3. Analizar datos por mes
      console.log('📈 Analizando datos por año y mes...');
      const monthlyStats = DataAnalyzer.analyzeByMonth(salesData);
      
      // 4. Escribir archivo de estadísticas
      console.log('💾 Escribiendo archivo de estadísticas...');
      await CSVHandler.writeMonthlyStats(monthlyStats, this.statsFile);

      // 5. Mostrar resumen
      const endTime = Date.now();
      const processingTime = (endTime - startTime) / 1000;
      
      console.log('\n✅ ¡Proceso completado exitosamente!');
      console.log('📄 Archivos generados:');
      console.log(`   • ${this.salesFile} (${CSVHandler.getFileSize(this.salesFile)} MB)`);
      console.log(`   • ${this.statsFile} (${CSVHandler.getFileSize(this.statsFile)} MB)`);
      console.log(`⏱️  Tiempo de procesamiento: ${processingTime} segundos`);

      // Mostrar resumen de datos
      const summary = DataAnalyzer.getGeneralSummary(salesData);
      console.log('\n📊 Resumen de datos:');
      console.log(`   • Total de registros: ${summary.totalRecords.toLocaleString()}`);
      console.log(`   • Rango de fechas: ${summary.dateRange.start.toDateString()} - ${summary.dateRange.end.toDateString()}`);
      console.log(`   • Ingresos totales: $${summary.totalRevenue.toLocaleString()}`);
      console.log(`   • Valor promedio por pedido: $${summary.averageOrderValue}`);
      console.log(`   • Períodos analizados: ${monthlyStats.length} meses`);

    } catch (error) {
      console.error('❌ Error durante el procesamiento:', error);
      throw error;
    }
  }

  /**
   * Lee y analiza un archivo existente
   */
  async analyzeExistingFile(filePath: string): Promise<void> {
    console.log(`📖 Leyendo archivo existente: ${filePath}`);
    
    try {
      const salesData = await CSVHandler.readSalesRecords(filePath);
      const monthlyStats = DataAnalyzer.analyzeByMonth(salesData);
      
      await CSVHandler.writeMonthlyStats(monthlyStats, this.statsFile);
      
      console.log('✅ Análisis completado');
      console.log(`📄 Archivo de estadísticas generado: ${this.statsFile}`);
      
    } catch (error) {
      // Solo registrar el error si no es un test (detectado por la variable NODE_ENV o jest)
      if (process.env.NODE_ENV !== 'test' && !process.env.JEST_WORKER_ID) {
        console.error('❌ Error al analizar el archivo:', error);
      }
      throw error;
    }
  }

  /**
   * Getters para los archivos
   */
  get salesFilePath(): string {
    return this.salesFile;
  }

  get statsFilePath(): string {
    return this.statsFile;
  }
}
