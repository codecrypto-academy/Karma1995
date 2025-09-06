import * as fs from 'fs';
import * as path from 'path';
import { createObjectCsvWriter } from 'csv-writer';
import csvParser from 'csv-parser';
import { SalesRecord, MonthlyStats, CSVSalesRecord, CSVMonthlyStats } from './types';

export class CSVHandler {
  /**
   * Escribe registros de ventas a un archivo CSV
   */
  static async writeSalesRecords(records: SalesRecord[], filePath: string): Promise<void> {
    // Asegurar que el directorio existe
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Convertir los registros al formato CSV
    const csvRecords: CSVSalesRecord[] = records.map(record => ({
      id: record.id,
      order_id: record.order_id,
      customer_id: record.customer_id,
      total: record.total,
      fecha: record.fecha.toISOString().split('T')[0] // Formato YYYY-MM-DD
    }));

    const csvWriter = createObjectCsvWriter({
      path: filePath,
      header: [
        { id: 'id', title: 'id' },
        { id: 'order_id', title: 'order_id' },
        { id: 'customer_id', title: 'customer_id' },
        { id: 'total', title: 'total' },
        { id: 'fecha', title: 'fecha' }
      ]
    });

    await csvWriter.writeRecords(csvRecords);
    console.log(`✅ Archivo de ventas generado: ${filePath}`);
  }

  /**
   * Escribe estadísticas mensuales a un archivo CSV
   */
  static async writeMonthlyStats(stats: MonthlyStats[], filePath: string): Promise<void> {
    // Asegurar que el directorio existe
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const csvWriter = createObjectCsvWriter({
      path: filePath,
      header: [
        { id: 'año', title: 'año' },
        { id: 'mes', title: 'mes' },
        { id: 'numero_ventas', title: 'numero_ventas' },
        { id: 'total_maximo', title: 'total_maximo' },
        { id: 'total_minimo', title: 'total_minimo' },
        { id: 'total_media', title: 'total_media' },
        { id: 'desviacion_tipica', title: 'desviacion_tipica' }
      ]
    });

    await csvWriter.writeRecords(stats);
    console.log(`✅ Archivo de estadísticas generado: ${filePath}`);
  }

  /**
   * Lee registros de ventas desde un archivo CSV
   */
  static async readSalesRecords(filePath: string): Promise<SalesRecord[]> {
    return new Promise((resolve, reject) => {
      const records: SalesRecord[] = [];

      if (!fs.existsSync(filePath)) {
        reject(new Error(`El archivo no existe: ${filePath}`));
        return;
      }

      fs.createReadStream(filePath)
        .pipe(csvParser())
        .on('data', (row: CSVSalesRecord) => {
          records.push({
            id: parseInt(row.id.toString()),
            order_id: parseInt(row.order_id.toString()),
            customer_id: parseInt(row.customer_id.toString()),
            total: parseFloat(row.total.toString()),
            fecha: new Date(row.fecha.toString())
          });
        })
        .on('end', () => {
          console.log(`✅ Leídos ${records.length} registros desde: ${filePath}`);
          resolve(records);
        })
        .on('error', (error: Error) => {
          reject(error);
        });
    });
  }

  /**
   * Obtiene el tamaño de un archivo en MB
   */
  static getFileSize(filePath: string): number {
    if (!fs.existsSync(filePath)) {
      return 0;
    }
    const stats = fs.statSync(filePath);
    return Math.round((stats.size / (1024 * 1024)) * 100) / 100; // MB con 2 decimales
  }
}
