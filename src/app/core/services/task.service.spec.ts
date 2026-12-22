import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { Task } from '../../shared/models/task.model';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all tasks', () => {
    const tasks = service.getTasks();
    expect(tasks.length).toBeGreaterThan(0);
  });

  it('should get task by id', () => {
    const tasks = service.getTasks();
    const task = service.getTaskById(tasks[0].id);
    expect(task).toBeDefined();
    expect(task?.id).toBe(tasks[0].id);
  });

  it('should add a new task', () => {
    const newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
      title: 'New Test Task',
      description: 'Test Description',
      priority: 'high',
      status: 'pending',
      dueDate: new Date()
    };

    const initialCount = service.getTasks().length;
    const created = service.addTask(newTask);

    expect(created.id).toBeDefined();
    expect(service.getTasks().length).toBe(initialCount + 1);
  });

  it('should update a task', () => {
    const tasks = service.getTasks();
    const taskId = tasks[0].id;
    const updated = service.updateTask(taskId, { status: 'done' });

    expect(updated?.status).toBe('done');
  });

  it('should delete a task', () => {
    const tasks = service.getTasks();
    const initialCount = tasks.length;
    const taskToDelete = tasks[0];

    service.deleteTask(taskToDelete.id);

    expect(service.getTasks().length).toBe(initialCount - 1);
    expect(service.getTaskById(taskToDelete.id)).toBeUndefined();
  });

  it('should get task summary', () => {
    const summary = service.getTasksSummary();

    expect(summary.total).toBeGreaterThan(0);
    expect(summary.pending).toBeGreaterThanOrEqual(0);
    expect(summary.completed).toBeGreaterThanOrEqual(0);
    expect(summary.overdue).toBeGreaterThanOrEqual(0);
  });

  it('should update task status', () => {
    const tasks = service.getTasks();
    const task = service.updateTaskStatus(tasks[0].id, 'in_progress');

    expect(task?.status).toBe('in_progress');
  });
});
