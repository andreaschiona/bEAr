import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/model', pathMatch: 'full' },
  { 
    path: 'admin', 
    loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  { 
    path: 'model', 
    loadChildren: () => import('./model/model.routes').then(m => m.MODEL_ROUTES)
  }
];
