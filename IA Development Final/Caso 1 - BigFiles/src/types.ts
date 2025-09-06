export interface SalesRecord {
  id: number;
  order_id: number;
  customer_id: number;
  total: number;
  fecha: Date;
}

export interface MonthlyStats {
  año: number;
  mes: number;
  numero_ventas: number;
  total_maximo: number;
  total_minimo: number;
  total_media: number;
  desviacion_tipica: number;
}

export interface CSVSalesRecord {
  id: number;
  order_id: number;
  customer_id: number;
  total: number;
  fecha: string;
}

export interface CSVMonthlyStats {
  año: number;
  mes: number;
  numero_ventas: number;
  total_maximo: number;
  total_minimo: number;
  total_media: number;
  desviacion_tipica: number;
}
