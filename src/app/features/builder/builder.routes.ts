import { Routes } from '@angular/router';

export const BUILDER_ROUTES: Routes = [
  {
    path: 'forms',
    loadComponent: () => import('./form-builder/form-builder.component').then(m => m.FormBuilderComponent)
  },
  {
    path: 'workflows',
    loadComponent: () => import('./workflow-designer/workflow-designer.component').then(m => m.WorkflowDesignerComponent)
  }
];
