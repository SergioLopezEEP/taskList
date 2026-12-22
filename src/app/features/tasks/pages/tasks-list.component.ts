import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';
import { Task, TaskStatus } from '../../../shared/models/task.model';
import { TaskListComponent } from '../components/task-list/task-list.component';
import { TaskSummaryComponent } from '../components/task-summary/task-summary.component';
import { TaskFormComponent } from '../components/task-form/task-form.component';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    TaskListComponent,
    TaskSummaryComponent,
    TaskFormComponent
  ],
  templateUrl: './tasks-list.component.html',
  styleUrls: ['./tasks-list.component.css']
})
export class TasksListComponent implements OnInit {
  private taskService = new TaskService();
  
  tasks = signal<Task[]>([]);
  filtersForm: FormGroup;
  showNewTaskForm = signal(false);
  filtersTrigger = signal(0); // Trigger para forzar actualizaciones

  filteredAndSortedTasks = computed(() => {
    this.filtersTrigger(); // Acceder al trigger para hacer el computed reactivo
    const tasks = this.tasks();
    const searchText = this.filtersForm.get('searchText')?.value || '';
    const status = this.filtersForm.get('status')?.value || '';
    const priority = this.filtersForm.get('priority')?.value || '';
    const sortBy = this.filtersForm.get('sortBy')?.value || 'dueDate';

    let filtered = tasks;

    // Aplicar filtros
    if (searchText) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (status) {
      filtered = filtered.filter(task => task.status === status);
    }

    if (priority) {
      filtered = filtered.filter(task => task.priority === priority);
    }

    // Aplicar ordenación
    return filtered.sort((a, b) => {
      if (sortBy === 'dueDate') {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return 0;
    });
  });

  summary = computed(() => this.taskService.getTasksSummary());

  constructor(private fb: FormBuilder) {
    this.filtersForm = this.fb.group({
      searchText: [''],
      status: [''],
      priority: [''],
      sortBy: ['dueDate']
    });
  }

  ngOnInit(): void {
    this.loadTasks();
    // Actualizar el trigger cada vez que cambien los filtros
    this.filtersForm.valueChanges.subscribe(() => {
      this.filtersTrigger.update(prev => prev + 1);
    });
  }

  private loadTasks(): void {
    this.tasks.set(this.taskService.getTasks());
  }

  toggleNewTaskForm(): void {
    this.showNewTaskForm.update(value => !value);
  }

  onTaskCreated(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.taskService.addTask(task);
    this.loadTasks();
    this.showNewTaskForm.set(false);
  }

  onStatusChanged(event: { id: string; status: TaskStatus }): void {
    this.taskService.updateTaskStatus(event.id, event.status);
    this.loadTasks();
  }

  onTaskDeleted(id: string): void {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }
}
