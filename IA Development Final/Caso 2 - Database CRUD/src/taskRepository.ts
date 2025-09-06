import { Database } from './database';
import { Task, CreateTaskInput, UpdateTaskInput } from './types';
import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';

export class TaskRepository {
  private db: Database;

  constructor() {
    this.db = Database.getInstance();
  }

  async create(taskInput: CreateTaskInput): Promise<Task> {
    const connection = this.db.getConnection();
    
    const query = `
      INSERT INTO task (title, description, completed) 
      VALUES (?, ?, ?)
    `;
    
    const values = [
      taskInput.title,
      taskInput.description || null,
      taskInput.completed || false
    ];

    try {
      const [result] = await connection.execute<ResultSetHeader>(query, values);
      const insertId = result.insertId;
      
      // Obtener la tarea recién creada
      const createdTask = await this.findById(insertId);
      if (!createdTask) {
        throw new Error('Error al crear la tarea');
      }
      
      return createdTask;
    } catch (error) {
      console.error('Error al crear tarea:', error);
      throw error;
    }
  }

  async findAll(): Promise<Task[]> {
    const connection = this.db.getConnection();
    
    const query = `
      SELECT id, title, description, completed, created_at, updated_at 
      FROM task 
      ORDER BY created_at DESC
    `;

    try {
      const [rows] = await connection.execute<RowDataPacket[]>(query);
      return rows.map(row => this.mapRowToTask(row));
    } catch (error) {
      console.error('Error al obtener tareas:', error);
      throw error;
    }
  }

  async findById(id: number): Promise<Task | null> {
    const connection = this.db.getConnection();
    
    const query = `
      SELECT id, title, description, completed, created_at, updated_at 
      FROM task 
      WHERE id = ?
    `;

    try {
      const [rows] = await connection.execute<RowDataPacket[]>(query, [id]);
      
      if (rows.length === 0) {
        return null;
      }
      
      return this.mapRowToTask(rows[0]);
    } catch (error) {
      console.error('Error al obtener tarea por ID:', error);
      throw error;
    }
  }

  async update(id: number, taskInput: UpdateTaskInput): Promise<Task | null> {
    const connection = this.db.getConnection();
    
    // Construir query dinámicamente basado en campos proporcionados
    const fields: string[] = [];
    const values: any[] = [];
    
    if (taskInput.title !== undefined) {
      fields.push('title = ?');
      values.push(taskInput.title);
    }
    
    if (taskInput.description !== undefined) {
      fields.push('description = ?');
      values.push(taskInput.description);
    }
    
    if (taskInput.completed !== undefined) {
      fields.push('completed = ?');
      values.push(taskInput.completed);
    }
    
    if (fields.length === 0) {
      throw new Error('No se proporcionaron campos para actualizar');
    }
    
    // Agregar updated_at
    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);
    
    const query = `
      UPDATE task 
      SET ${fields.join(', ')} 
      WHERE id = ?
    `;

    try {
      const [result] = await connection.execute<ResultSetHeader>(query, values);
      
      if (result.affectedRows === 0) {
        return null;
      }
      
      // Obtener la tarea actualizada
      return await this.findById(id);
    } catch (error) {
      console.error('Error al actualizar tarea:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<boolean> {
    const connection = this.db.getConnection();
    
    const query = 'DELETE FROM task WHERE id = ?';

    try {
      const [result] = await connection.execute<ResultSetHeader>(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al eliminar tarea:', error);
      throw error;
    }
  }

  async findByCompleted(completed: boolean): Promise<Task[]> {
    const connection = this.db.getConnection();
    
    const query = `
      SELECT id, title, description, completed, created_at, updated_at 
      FROM task 
      WHERE completed = ? 
      ORDER BY created_at DESC
    `;

    try {
      const [rows] = await connection.execute<RowDataPacket[]>(query, [completed]);
      return rows.map(row => this.mapRowToTask(row));
    } catch (error) {
      console.error('Error al obtener tareas por estado:', error);
      throw error;
    }
  }

  async count(): Promise<number> {
    const connection = this.db.getConnection();
    
    const query = 'SELECT COUNT(*) as total FROM task';

    try {
      const [rows] = await connection.execute<RowDataPacket[]>(query);
      return rows[0].total;
    } catch (error) {
      console.error('Error al contar tareas:', error);
      throw error;
    }
  }

  private mapRowToTask(row: RowDataPacket): Task {
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      completed: Boolean(row.completed),
      created_at: row.created_at,
      updated_at: row.updated_at
    };
  }
}
