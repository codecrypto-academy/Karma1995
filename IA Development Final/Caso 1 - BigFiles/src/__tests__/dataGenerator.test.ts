import { DataGenerator } from '../dataGenerator';
import { SalesRecord } from '../types';

describe('DataGenerator', () => {
  describe('generateSalesRecord', () => {
    it('debería generar un registro de venta válido', () => {
      const id = 1;
      const record = DataGenerator.generateSalesRecord(id);

      expect(record.id).toBe(id);
      expect(record.order_id).toBeGreaterThan(0);
      expect(record.order_id).toBeLessThanOrEqual(100000);
      expect(record.customer_id).toBeGreaterThan(0);
      expect(record.customer_id).toBeLessThanOrEqual(10000);
      expect(record.total).toBeGreaterThanOrEqual(10.0);
      expect(record.total).toBeLessThanOrEqual(5000.0);
      expect(record.fecha).toBeInstanceOf(Date);
    });

    it('debería generar fechas dentro del rango esperado', () => {
      const record = DataGenerator.generateSalesRecord(1);
      const year = record.fecha.getFullYear();
      
      expect(year).toBeGreaterThanOrEqual(2020);
      expect(year).toBeLessThanOrEqual(2024);
    });

    it('debería generar totales con máximo 2 decimales', () => {
      const record = DataGenerator.generateSalesRecord(1);
      const decimals = (record.total.toString().split('.')[1] || '').length;
      
      expect(decimals).toBeLessThanOrEqual(2);
    });

    it('debería generar IDs únicos cuando se especifican', () => {
      const record1 = DataGenerator.generateSalesRecord(1);
      const record2 = DataGenerator.generateSalesRecord(2);
      
      expect(record1.id).toBe(1);
      expect(record2.id).toBe(2);
      expect(record1.id).not.toBe(record2.id);
    });
  });

  describe('generateSalesRecords', () => {
    it('debería generar el número correcto de registros', () => {
      const count = 100;
      const records = DataGenerator.generateSalesRecords(count);
      
      expect(records).toHaveLength(count);
    });

    it('debería generar registros con IDs secuenciales', () => {
      const count = 10;
      const records = DataGenerator.generateSalesRecords(count);
      
      records.forEach((record, index) => {
        expect(record.id).toBe(index + 1);
      });
    });

    it('debería generar registros válidos', () => {
      const records = DataGenerator.generateSalesRecords(5);
      
      records.forEach((record) => {
        expect(record.id).toBeGreaterThan(0);
        expect(record.order_id).toBeGreaterThan(0);
        expect(record.customer_id).toBeGreaterThan(0);
        expect(record.total).toBeGreaterThan(0);
        expect(record.fecha).toBeInstanceOf(Date);
      });
    });

    it('debería manejar correctamente un count de 0', () => {
      const records = DataGenerator.generateSalesRecords(0);
      expect(records).toHaveLength(0);
    });

    it('debería generar datos variados', () => {
      const records = DataGenerator.generateSalesRecords(100);
      
      // Verificar que hay variación en los datos
      const orderIds = records.map(r => r.order_id);
      const customerIds = records.map(r => r.customer_id);
      const totals = records.map(r => r.total);
      
      // Verificar que no todos los valores son iguales
      expect(new Set(orderIds).size).toBeGreaterThan(1);
      expect(new Set(customerIds).size).toBeGreaterThan(1);
      expect(new Set(totals).size).toBeGreaterThan(1);
    });
  });
});
