import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../../../../shared/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  @Output() taskCreated = new EventEmitter<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>();
  @Output() cancelled = new EventEmitter<void>();

  taskForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      priority: ['', Validators.required],
      dueDate: ['', [Validators.required, this.dateValidator.bind(this)]],
      status: ['pending']
    });
  }

  private dateValidator(control: any): { [key: string]: any } | null {
    if (!control.value) return null;
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      return { invalidDate: true };
    }
    return null;
  }

  getFieldError(fieldName: string): string {
    const control = this.taskForm.get(fieldName);
    if (!control || !control.errors || !control.touched) return '';

    if (control.errors['required']) {
      return `${fieldName} es requerido`;
    }
    if (control.errors['minlength']) {
      return `${fieldName} debe tener al menos ${control.errors['minlength'].requiredLength} caracteres`;
    }
    if (control.errors['invalidDate']) {
      return 'La fecha no puede ser en el pasado';
    }
    return '';
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      const task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
        ...formValue,
        dueDate: new Date(formValue.dueDate)
      };
      this.taskCreated.emit(task);
      this.taskForm.reset({ status: 'pending' });
    }
  }

  onCancel(): void {
    this.cancelled.emit();
    this.taskForm.reset({ status: 'pending' });
  }
}
