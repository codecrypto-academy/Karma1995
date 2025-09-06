import { SalesRecord } from './types';

export class DataGenerator {
  /**
   * Genera un número aleatorio entre min y max (inclusive)
   */
  private static randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Genera un número decimal aleatorio entre min y max
   */
  private static randomFloat(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  /**
   * Genera una fecha aleatoria entre dos fechas
   */
  private static randomDate(start: Date, end: Date): Date {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  }

  /**
   * Genera un registro de venta aleatorio
   */
  static generateSalesRecord(id: number): SalesRecord {
    // Rango de fechas: desde 2020 hasta 2024
    const startDate = new Date(2020, 0, 1);
    const endDate = new Date(2024, 11, 31);

    return {
      id,
      order_id: this.randomInt(1, 100000),
      customer_id: this.randomInt(1, 10000),
      total: Math.round(this.randomFloat(10.0, 5000.0) * 100) / 100, // Redondeo a 2 decimales
      fecha: this.randomDate(startDate, endDate)
    };
  }

  /**
   * Genera múltiples registros de ventas
   */
  static generateSalesRecords(count: number): SalesRecord[] {
    const records: SalesRecord[] = [];
    for (let i = 1; i <= count; i++) {
      records.push(this.generateSalesRecord(i));
    }
    return records;
  }
}
