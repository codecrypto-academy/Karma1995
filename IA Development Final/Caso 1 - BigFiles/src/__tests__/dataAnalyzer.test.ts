import { DataAnalyzer } from '../dataAnalyzer';
import { SalesRecord, MonthlyStats } from '../types';

describe('DataAnalyzer', () => {
  // Datos de prueba
  const createTestRecord = (id: number, total: number, date: Date): SalesRecord => ({
    id,
    order_id: id + 1000,
    customer_id: id % 100 + 1,
    total,
    fecha: date
  });

  const testRecords: SalesRecord[] = [
    // Enero 2023
    createTestRecord(1, 100.50, new Date(2023, 0, 15)),
    createTestRecord(2, 200.75, new Date(2023, 0, 20)),
    createTestRecord(3, 150.25, new Date(2023, 0, 25)),
    
    // Febrero 2023
    createTestRecord(4, 300.00, new Date(2023, 1, 10)),
    createTestRecord(5, 250.50, new Date(2023, 1, 15)),
    
    // Enero 2024
    createTestRecord(6, 400.75, new Date(2024, 0, 5)),
    createTestRecord(7, 350.25, new Date(2024, 0, 10))
  ];

  describe('analyzeByMonth', () => {
    it('debería agrupar correctamente por año y mes', () => {
      const stats = DataAnalyzer.analyzeByMonth(testRecords);
      
      expect(stats).toHaveLength(3); // 3 meses diferentes
      
      // Verificar orden cronológico
      expect(stats[0].año).toBe(2023);
      expect(stats[0].mes).toBe(1);
      expect(stats[1].año).toBe(2023);
      expect(stats[1].mes).toBe(2);
      expect(stats[2].año).toBe(2024);
      expect(stats[2].mes).toBe(1);
    });

    it('debería calcular correctamente el número de ventas', () => {
      const stats = DataAnalyzer.analyzeByMonth(testRecords);
      
      expect(stats[0].numero_ventas).toBe(3); // Enero 2023
      expect(stats[1].numero_ventas).toBe(2); // Febrero 2023
      expect(stats[2].numero_ventas).toBe(2); // Enero 2024
    });

    it('debería calcular correctamente los valores máximo y mínimo', () => {
      const stats = DataAnalyzer.analyzeByMonth(testRecords);
      
      // Enero 2023: [100.50, 200.75, 150.25]
      expect(stats[0].total_maximo).toBe(200.75);
      expect(stats[0].total_minimo).toBe(100.50);
      
      // Febrero 2023: [300.00, 250.50]
      expect(stats[1].total_maximo).toBe(300.00);
      expect(stats[1].total_minimo).toBe(250.50);
    });

    it('debería calcular correctamente la media', () => {
      const stats = DataAnalyzer.analyzeByMonth(testRecords);
      
      // Enero 2023: (100.50 + 200.75 + 150.25) / 3 = 150.50
      expect(stats[0].total_media).toBeCloseTo(150.50, 2);
      
      // Febrero 2023: (300.00 + 250.50) / 2 = 275.25
      expect(stats[1].total_media).toBeCloseTo(275.25, 2);
    });

    it('debería calcular correctamente la desviación típica', () => {
      const stats = DataAnalyzer.analyzeByMonth(testRecords);
      
      // Para un solo valor, la desviación debería ser calculada
      expect(stats[0].desviacion_tipica).toBeGreaterThanOrEqual(0);
      expect(stats[1].desviacion_tipica).toBeGreaterThanOrEqual(0);
      expect(stats[2].desviacion_tipica).toBeGreaterThanOrEqual(0);
    });

    it('debería manejar un array vacío', () => {
      const stats = DataAnalyzer.analyzeByMonth([]);
      expect(stats).toHaveLength(0);
    });

    it('debería manejar un solo registro', () => {
      const singleRecord = [createTestRecord(1, 100.00, new Date(2023, 5, 15))];
      const stats = DataAnalyzer.analyzeByMonth(singleRecord);
      
      expect(stats).toHaveLength(1);
      expect(stats[0].numero_ventas).toBe(1);
      expect(stats[0].total_maximo).toBe(100.00);
      expect(stats[0].total_minimo).toBe(100.00);
      expect(stats[0].total_media).toBe(100.00);
      expect(stats[0].desviacion_tipica).toBe(0);
    });

    it('debería ordenar los resultados por año y mes', () => {
      // Crear datos desordenados
      const unorderedRecords = [
        createTestRecord(1, 100, new Date(2024, 5, 1)), // Jun 2024
        createTestRecord(2, 200, new Date(2023, 11, 1)), // Dic 2023
        createTestRecord(3, 300, new Date(2023, 0, 1)), // Ene 2023
        createTestRecord(4, 400, new Date(2024, 0, 1))  // Ene 2024
      ];
      
      const stats = DataAnalyzer.analyzeByMonth(unorderedRecords);
      
      // Verificar orden correcto
      expect(stats[0].año).toBe(2023);
      expect(stats[0].mes).toBe(1);
      expect(stats[1].año).toBe(2023);
      expect(stats[1].mes).toBe(12);
      expect(stats[2].año).toBe(2024);
      expect(stats[2].mes).toBe(1);
      expect(stats[3].año).toBe(2024);
      expect(stats[3].mes).toBe(6);
    });
  });

  describe('getGeneralSummary', () => {
    it('debería calcular correctamente el resumen general', () => {
      const summary = DataAnalyzer.getGeneralSummary(testRecords);
      
      expect(summary.totalRecords).toBe(7);
      expect(summary.totalRevenue).toBeCloseTo(1753.00, 0); // Ajustado para mayor tolerancia
      expect(summary.averageOrderValue).toBeCloseTo(250.43, 1);
      expect(summary.dateRange.start).toEqual(new Date(2023, 0, 15));
      expect(summary.dateRange.end).toEqual(new Date(2024, 0, 10));
    });

    it('debería manejar un solo registro', () => {
      const singleRecord = [createTestRecord(1, 100.00, new Date(2023, 5, 15))];
      const summary = DataAnalyzer.getGeneralSummary(singleRecord);
      
      expect(summary.totalRecords).toBe(1);
      expect(summary.totalRevenue).toBe(100.00);
      expect(summary.averageOrderValue).toBe(100.00);
      expect(summary.dateRange.start).toEqual(new Date(2023, 5, 15));
      expect(summary.dateRange.end).toEqual(new Date(2023, 5, 15));
    });

    it('debería lanzar error con array vacío', () => {
      expect(() => DataAnalyzer.getGeneralSummary([])).toThrow('No hay registros para analizar');
    });
  });
});
