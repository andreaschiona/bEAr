import { Routes } from '@angular/router';

export const MODEL_ROUTES: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
  },
  { 
    path: 'list', 
    loadComponent: () => import('./object-list/object-list.component').then(m => m.ObjectListComponent)
  },
  { 
    path: 'objects/new', 
    loadComponent: () => import('./object-edit/object-edit.component').then(m => m.ObjectEditComponent)
  },
  { 
    path: 'objects/:id/edit', 
    loadComponent: () => import('./object-edit/object-edit.component').then(m => m.ObjectEditComponent)
  },
  { 
    path: 'objects/:id', 
    loadComponent: () => import('./object-detail/object-detail.component').then(m => m.ObjectDetailComponent)
  }
];
