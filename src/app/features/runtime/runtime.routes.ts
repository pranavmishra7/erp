import { Routes } from '@angular/router';

export const RUNTIME_ROUTES: Routes = [
  {
    path: 'forms',
    loadComponent: () => import('./forms-list/forms-list.component').then(m => m.FormsListComponent)
  },
  {
    path: 'render/:id',
    loadComponent: () => import('./renderer/renderer.component').then(m => m.RendererComponent)
  },
  {
    path: 'inbox',
    loadComponent: () => import('./inbox/inbox.component').then(m => m.InboxComponent)
  }
];
