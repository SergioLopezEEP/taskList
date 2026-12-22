import { Routes } from '@angular/router';
import { TasksListComponent } from './features/tasks/pages/tasks-list.component';
import { TaskDetailComponent } from './features/tasks/pages/task-detail.component';
import { TaskEditComponent } from './features/tasks/pages/task-edit.component';

export const routes: Routes = [
  {
    path: 'tasks',
    children: [
      {
        path: '',
        component: TasksListComponent
      },
      {
        path: ':id',
        component: TaskDetailComponent
      },
      {
        path: ':id/edit',
        component: TaskEditComponent
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tasks',
    pathMatch: 'full'
  }
];
