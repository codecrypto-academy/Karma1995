import { Database } from '../database';

// Mock de mysql2/promise
jest.mock('mysql2/promise', () => ({
  createConnection: jest.fn(),
}));

// Mock de dotenv
jest.mock('dotenv', () => ({
  config: jest.fn(),
}));

describe('Database', () => {
  let mockConnection: any;
  let database: Database;

  beforeEach(() => {
    // Reset singleton instance
    (Database as any).instance = undefined;
    
    // Create mock connection
    mockConnection = {
      ping: jest.fn(),
      end: jest.fn(),
      execute: jest.fn(),
    };

    // Mock mysql2
    const mysql = require('mysql2/promise');
    mysql.createConnection.mockResolvedValue(mockConnection);

    database = Database.getInstance();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getInstance', () => {
    it('should return the same instance (singleton)', () => {
      const instance1 = Database.getInstance();
      const instance2 = Database.getInstance();
      
      expect(instance1).toBe(instance2);
    });
  });

  describe('connect', () => {
    it('should create a connection successfully', async () => {
      await database.connect();
      
      expect(require('mysql2/promise').createConnection).toHaveBeenCalledWith({
        host: 'localhost',
        port: 3306,
        user: 'appuser',
        password: 'apppassword',
        database: 'ia',
      });
    });

    it('should not create multiple connections', async () => {
      await database.connect();
      await database.connect();
      
      expect(require('mysql2/promise').createConnection).toHaveBeenCalledTimes(1);
    });

    it('should throw error if connection fails', async () => {
      const mysql = require('mysql2/promise');
      mysql.createConnection.mockRejectedValue(new Error('Connection failed'));
      
      await expect(database.connect()).rejects.toThrow('Connection failed');
    });
  });

  describe('disconnect', () => {
    it('should close the connection', async () => {
      await database.connect();
      await database.disconnect();
      
      expect(mockConnection.end).toHaveBeenCalled();
    });

    it('should handle disconnect when not connected', async () => {
      await expect(database.disconnect()).resolves.not.toThrow();
    });
  });

  describe('getConnection', () => {
    it('should return connection when connected', async () => {
      await database.connect();
      
      const connection = database.getConnection();
      expect(connection).toBe(mockConnection);
    });

    it('should throw error when not connected', () => {
      expect(() => database.getConnection()).toThrow('Base de datos no conectada. Llama a connect() primero.');
    });
  });

  describe('testConnection', () => {
    it('should return true for successful ping', async () => {
      await database.connect();
      mockConnection.ping.mockResolvedValue(undefined);
      
      const result = await database.testConnection();
      expect(result).toBe(true);
      expect(mockConnection.ping).toHaveBeenCalled();
    });

    it('should return false for failed ping', async () => {
      await database.connect();
      mockConnection.ping.mockRejectedValue(new Error('Ping failed'));
      
      const result = await database.testConnection();
      expect(result).toBe(false);
    });

    it('should auto-connect if not connected', async () => {
      mockConnection.ping.mockResolvedValue(undefined);
      
      const result = await database.testConnection();
      expect(result).toBe(true);
      expect(require('mysql2/promise').createConnection).toHaveBeenCalled();
    });
  });
});
