import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'admin',
        loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
      },
      {
        path: 'workspace/:moduleId',
        loadComponent: () => import('./features/runtime/workspace/workspace.component').then(m => m.WorkspaceComponent)
      },
      {
        path: 'workspace/:moduleId/form/:formId',
        loadComponent: () => import('./features/runtime/record-form/record-form.component').then(m => m.RecordFormComponent)
      },
      {
        path: 'workspace/:moduleId/form/:formId/:recordId',
        loadComponent: () => import('./features/runtime/record-form/record-form.component').then(m => m.RecordFormComponent)
      },
      // {
      //   path: 'inbox',
      //   loadComponent: () => import('./features/runtime/inbox/inbox.component').then(m => m.InboxComponent)
      // },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
