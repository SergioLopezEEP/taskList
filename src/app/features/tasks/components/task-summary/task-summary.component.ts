import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TaskSummary {
  total: number;
  pending: number;
  completed: number;
  overdue: number;
}

@Component({
  selector: 'app-task-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-summary.component.html',
  styleUrls: ['./task-summary.component.css']
})
export class TaskSummaryComponent {
  @Input() summary: TaskSummary = {
    total: 0,
    pending: 0,
    completed: 0,
    overdue: 0
  };
}
