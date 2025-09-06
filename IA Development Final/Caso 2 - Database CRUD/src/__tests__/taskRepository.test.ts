import { TaskRepository } from '../taskRepository';
import { Database } from '../database';
import { CreateTaskInput, UpdateTaskInput, Task } from '../types';

// Mock de la base de datos
jest.mock('../database');

describe('TaskRepository', () => {
  let taskRepository: TaskRepository;
  let mockDatabase: jest.Mocked<Database>;
  let mockConnection: any;

  beforeEach(() => {
    // Setup mock connection
    mockConnection = {
      execute: jest.fn(),
    };

    // Setup mock database
    mockDatabase = {
      getInstance: jest.fn(),
      connect: jest.fn(),
      disconnect: jest.fn(),
      getConnection: jest.fn().mockReturnValue(mockConnection),
      testConnection: jest.fn(),
    } as any;

    (Database.getInstance as jest.Mock).mockReturnValue(mockDatabase);
    
    taskRepository = new TaskRepository();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new task successfully', async () => {
      const taskInput: CreateTaskInput = {
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
      };

      const mockInsertResult = [{ insertId: 1, affectedRows: 1 }];
      const mockSelectResult = [{
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
        created_at: new Date(),
        updated_at: new Date(),
      }];

      mockConnection.execute
        .mockResolvedValueOnce(mockInsertResult) // For INSERT
        .mockResolvedValueOnce([mockSelectResult]); // For SELECT

      const result = await taskRepository.create(taskInput);

      expect(mockConnection.execute).toHaveBeenCalledTimes(2);
      expect(result).toEqual(expect.objectContaining({
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
      }));
    });

    it('should create task with default values', async () => {
      const taskInput: CreateTaskInput = {
        title: 'Minimal Task',
      };

      const mockInsertResult = [{ insertId: 2, affectedRows: 1 }];
      const mockSelectResult = [{
        id: 2,
        title: 'Minimal Task',
        description: null,
        completed: false,
        created_at: new Date(),
        updated_at: new Date(),
      }];

      mockConnection.execute
        .mockResolvedValueOnce(mockInsertResult)
        .mockResolvedValueOnce([mockSelectResult]);

      const result = await taskRepository.create(taskInput);

      expect(result.completed).toBe(false);
      expect(result.description).toBeNull();
    });

    it('should throw error when creation fails', async () => {
      const taskInput: CreateTaskInput = {
        title: 'Test Task',
      };

      mockConnection.execute.mockRejectedValue(new Error('Database error'));

      await expect(taskRepository.create(taskInput)).rejects.toThrow('Database error');
    });
  });

  describe('findAll', () => {
    it('should return all tasks', async () => {
      const mockTasks = [
        {
          id: 1,
          title: 'Task 1',
          description: 'Description 1',
          completed: false,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: 2,
          title: 'Task 2',
          description: 'Description 2',
          completed: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ];

      mockConnection.execute.mockResolvedValue([mockTasks]);

      const result = await taskRepository.findAll();

      expect(result).toHaveLength(2);
      expect(result[0].title).toBe('Task 1');
      expect(result[1].completed).toBe(true);
    });

    it('should return empty array when no tasks exist', async () => {
      mockConnection.execute.mockResolvedValue([[]]);

      const result = await taskRepository.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findById', () => {
    it('should return task when found', async () => {
      const mockTask = {
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockConnection.execute.mockResolvedValue([[mockTask]]);

      const result = await taskRepository.findById(1);

      expect(result).toEqual(expect.objectContaining({
        id: 1,
        title: 'Test Task',
      }));
    });

    it('should return null when task not found', async () => {
      mockConnection.execute.mockResolvedValue([[]]);

      const result = await taskRepository.findById(999);

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update task successfully', async () => {
      const updateInput: UpdateTaskInput = {
        title: 'Updated Title',
        completed: true,
      };

      const mockUpdateResult = [{ affectedRows: 1 }];
      const mockUpdatedTask = {
        id: 1,
        title: 'Updated Title',
        description: 'Original Description',
        completed: true,
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockConnection.execute
        .mockResolvedValueOnce(mockUpdateResult) // For UPDATE
        .mockResolvedValueOnce([[mockUpdatedTask]]); // For SELECT

      const result = await taskRepository.update(1, updateInput);

      expect(result).toEqual(expect.objectContaining({
        id: 1,
        title: 'Updated Title',
        completed: true,
      }));
    });

    it('should return null when task to update does not exist', async () => {
      const updateInput: UpdateTaskInput = {
        title: 'Updated Title',
      };

      const mockUpdateResult = [{ affectedRows: 0 }];
      mockConnection.execute.mockResolvedValue(mockUpdateResult);

      const result = await taskRepository.update(999, updateInput);

      expect(result).toBeNull();
    });

    it('should throw error when no fields provided for update', async () => {
      await expect(taskRepository.update(1, {})).rejects.toThrow('No se proporcionaron campos para actualizar');
    });
  });

  describe('delete', () => {
    it('should delete task successfully', async () => {
      const mockDeleteResult = [{ affectedRows: 1 }];
      mockConnection.execute.mockResolvedValue(mockDeleteResult);

      const result = await taskRepository.delete(1);

      expect(result).toBe(true);
    });

    it('should return false when task to delete does not exist', async () => {
      const mockDeleteResult = [{ affectedRows: 0 }];
      mockConnection.execute.mockResolvedValue(mockDeleteResult);

      const result = await taskRepository.delete(999);

      expect(result).toBe(false);
    });
  });

  describe('findByCompleted', () => {
    it('should return completed tasks', async () => {
      const mockCompletedTasks = [
        {
          id: 1,
          title: 'Completed Task',
          description: 'Done',
          completed: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ];

      mockConnection.execute.mockResolvedValue([mockCompletedTasks]);

      const result = await taskRepository.findByCompleted(true);

      expect(result).toHaveLength(1);
      expect(result[0].completed).toBe(true);
    });

    it('should return pending tasks', async () => {
      const mockPendingTasks = [
        {
          id: 2,
          title: 'Pending Task',
          description: 'To do',
          completed: false,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ];

      mockConnection.execute.mockResolvedValue([mockPendingTasks]);

      const result = await taskRepository.findByCompleted(false);

      expect(result).toHaveLength(1);
      expect(result[0].completed).toBe(false);
    });
  });

  describe('count', () => {
    it('should return total count of tasks', async () => {
      const mockCountResult = [{ total: 5 }];
      mockConnection.execute.mockResolvedValue([mockCountResult]);

      const result = await taskRepository.count();

      expect(result).toBe(5);
    });

    it('should return 0 when no tasks exist', async () => {
      const mockCountResult = [{ total: 0 }];
      mockConnection.execute.mockResolvedValue([mockCountResult]);

      const result = await taskRepository.count();

      expect(result).toBe(0);
    });
  });
});
