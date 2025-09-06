export interface Task {
  id?: number;
  title: string;
  description?: string;
  completed: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  completed?: boolean;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  completed?: boolean;
}
