import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./object-type-list/object-type-list.component').then(m => m.ObjectTypeListComponent)
  },
  { 
    path: 'object-types/new', 
    loadComponent: () => import('./object-type-edit/object-type-edit.component').then(m => m.ObjectTypeEditComponent)
  },
  { 
    path: 'object-types/:id', 
    loadComponent: () => import('./object-type-edit/object-type-edit.component').then(m => m.ObjectTypeEditComponent)
  }
];
