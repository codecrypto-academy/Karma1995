import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export class Database {
  private static instance: Database;
  private connection: mysql.Connection | null = null;

  private constructor() {}

  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  async connect(): Promise<void> {
    if (this.connection) {
      return;
    }

    try {
      this.connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '3306'),
        user: process.env.DB_USER || 'appuser',
        password: process.env.DB_PASSWORD || 'apppassword',
        database: process.env.DB_NAME || 'ia',
      });
      
      console.log('Conexión a MySQL establecida');
    } catch (error) {
      console.error('Error al conectar con MySQL:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.connection) {
      await this.connection.end();
      this.connection = null;
      console.log('Conexión a MySQL cerrada');
    }
  }

  getConnection(): mysql.Connection {
    if (!this.connection) {
      throw new Error('Base de datos no conectada. Llama a connect() primero.');
    }
    return this.connection;
  }

  async testConnection(): Promise<boolean> {
    try {
      if (!this.connection) {
        await this.connect();
      }
      await this.connection!.ping();
      return true;
    } catch (error) {
      console.error('Error de conexión:', error);
      return false;
    }
  }
}
