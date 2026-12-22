import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../shared/models/task.model';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './task-edit.component.html',
  styleUrls: ['./task-edit.component.css']
})
export class TaskEditComponent implements OnInit {
  task: Task | undefined;
  taskForm: FormGroup | undefined;
  private taskService = new TaskService();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.task = this.taskService.getTaskById(id);
        if (this.task) {
          this.initializeForm();
        }
      }
    });
  }

  private initializeForm(): void {
    if (this.task) {
      this.taskForm = this.fb.group({
        title: [this.task.title, [Validators.required, Validators.minLength(3)]],
        description: [this.task.description],
        priority: [this.task.priority, Validators.required],
        status: [this.task.status],
        dueDate: [this.formatDateForInput(this.task.dueDate), Validators.required]
      });
    }
  }

  private formatDateForInput(date: Date): string {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  }

  getFieldError(fieldName: string): string {
    if (!this.taskForm) return '';
    const control = this.taskForm.get(fieldName);
    if (!control || !control.errors || !control.touched) return '';

    if (control.errors['required']) {
      return `${fieldName} es requerido`;
    }
    if (control.errors['minlength']) {
      return `${fieldName} debe tener al menos ${control.errors['minlength'].requiredLength} caracteres`;
    }
    return '';
  }

  onSubmit(): void {
    if (this.taskForm?.valid && this.task) {
      const updates = {
        ...this.taskForm.value,
        dueDate: new Date(this.taskForm.value.dueDate)
      };
      this.taskService.updateTask(this.task.id, updates);
      this.router.navigate(['/tasks', this.task.id]);
    }
  }
}
