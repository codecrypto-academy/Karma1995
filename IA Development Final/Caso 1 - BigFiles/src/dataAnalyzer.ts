import { SalesRecord, MonthlyStats } from './types';

export class DataAnalyzer {
  /**
   * Calcula la desviación típica de un array de números
   */
  private static calculateStandardDeviation(values: number[]): number {
    if (values.length === 0) return 0;
    
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    const squaredDifferences = values.map(value => Math.pow(value - mean, 2));
    const variance = squaredDifferences.reduce((sum, diff) => sum + diff, 0) / values.length;
    
    return Math.sqrt(variance);
  }

  /**
   * Crea una clave única para año-mes
   */
  private static createMonthKey(year: number, month: number): string {
    return `${year}-${month.toString().padStart(2, '0')}`;
  }

  /**
   * Agrupa los registros por año y mes, calculando estadísticas
   */
  static analyzeByMonth(records: SalesRecord[]): MonthlyStats[] {
    // Agrupar por año-mes
    const groupedData = new Map<string, SalesRecord[]>();

    for (const record of records) {
      const year = record.fecha.getFullYear();
      const month = record.fecha.getMonth() + 1; // getMonth() retorna 0-11
      const key = this.createMonthKey(year, month);

      if (!groupedData.has(key)) {
        groupedData.set(key, []);
      }
      groupedData.get(key)!.push(record);
    }

    // Calcular estadísticas para cada grupo
    const monthlyStats: MonthlyStats[] = [];

    for (const [key, monthRecords] of groupedData.entries()) {
      const [yearStr, monthStr] = key.split('-');
      const year = parseInt(yearStr);
      const month = parseInt(monthStr);

      // Calcular estadísticas de manera optimizada
      let minTotal = monthRecords[0].total;
      let maxTotal = monthRecords[0].total;
      let sumTotal = 0;

      for (const record of monthRecords) {
        const total = record.total;
        if (total < minTotal) minTotal = total;
        if (total > maxTotal) maxTotal = total;
        sumTotal += total;
      }

      const meanTotal = sumTotal / monthRecords.length;
      
      const stats: MonthlyStats = {
        año: year,
        mes: month,
        numero_ventas: monthRecords.length,
        total_maximo: maxTotal,
        total_minimo: minTotal,
        total_media: Math.round(meanTotal * 100) / 100,
        desviacion_tipica: Math.round(this.calculateStandardDeviation(monthRecords.map(r => r.total)) * 100) / 100
      };

      monthlyStats.push(stats);
    }

    // Ordenar por año y mes
    return monthlyStats.sort((a, b) => {
      if (a.año !== b.año) {
        return a.año - b.año;
      }
      return a.mes - b.mes;
    });
  }

  /**
   * Obtiene un resumen general de los datos
   */
  static getGeneralSummary(records: SalesRecord[]): {
    totalRecords: number;
    dateRange: { start: Date; end: Date };
    totalRevenue: number;
    averageOrderValue: number;
  } {
    if (records.length === 0) {
      throw new Error('No hay registros para analizar');
    }

    let minDate = records[0].fecha;
    let maxDate = records[0].fecha;
    let totalRevenue = 0;

    // Proceso optimizado para evitar stack overflow
    for (const record of records) {
      if (record.fecha < minDate) minDate = record.fecha;
      if (record.fecha > maxDate) maxDate = record.fecha;
      totalRevenue += record.total;
    }

    return {
      totalRecords: records.length,
      dateRange: {
        start: minDate,
        end: maxDate
      },
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      averageOrderValue: Math.round((totalRevenue / records.length) * 100) / 100
    };
  }
}
