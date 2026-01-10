import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'branding',
    loadComponent: () => import('./branding/branding.component').then(m => m.BrandingComponent)
  },
  {
    path: 'modules',
    loadComponent: () => import('./module-manager/module-manager.component').then(m => m.ModuleManagerComponent)
  }
];
