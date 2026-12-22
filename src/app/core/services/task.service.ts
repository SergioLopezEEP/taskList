import { Injectable, signal, effect } from '@angular/core';
import { Task, TaskPriority, TaskStatus } from '../../shared/models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks = signal<Task[]>([]);
  public tasks$ = this.tasks.asReadonly();

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    const mockTasks: Task[] = [
      {
        id: '1',
        title: 'Implementar autenticación',
        description: 'Agregar sistema de login y registro',
        priority: 'high',
        status: 'in_progress',
        dueDate: new Date(2026, 3, 15),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        title: 'Diseñar base de datos',
        description: 'Crear esquema de base de datos para tareas',
        priority: 'high',
        status: 'pending',
        dueDate: new Date(2026, 3, 10),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '3',
        title: 'Revisar código',
        description: 'Code review para módulo de reportes',
        priority: 'medium',
        status: 'pending',
        dueDate: new Date(2026, 3, 20),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '4',
        title: 'Escribir documentación',
        description: 'Documentar APIs REST',
        priority: 'low',
        status: 'done',
        dueDate: new Date(2026, 2, 28),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '5',
        title: 'Tarea vencida',
        description: 'Esta tarea ya vencióı',
        priority: 'high',
        status: 'pending',
        dueDate: new Date(2026, 2, 15),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    this.tasks.set(mockTasks);
  }

  getTasks(): Task[] {
    return this.tasks();
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks().find(task => task.id === id);
  }

  addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.tasks.update(tasks => [...tasks, newTask]);
    return newTask;
  }

  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    let updatedTask: Task | undefined;
    this.tasks.update(tasks =>
      tasks.map(task => {
        if (task.id === id) {
          updatedTask = {
            ...task,
            ...updates,
            updatedAt: new Date()
          };
          return updatedTask;
        }
        return task;
      })
    );
    return updatedTask;
  }

  deleteTask(id: string): void {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
  }

  updateTaskStatus(id: string, status: TaskStatus): Task | undefined {
    return this.updateTask(id, { status });
  }

  getTasksSummary() {
    const tasks = this.tasks();
    const now = new Date();
    return {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      completed: tasks.filter(t => t.status === 'done').length,
      overdue: tasks.filter(t => new Date(t.dueDate) < now && t.status !== 'done').length
    };
  }
}
