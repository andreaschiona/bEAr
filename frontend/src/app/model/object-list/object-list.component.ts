import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ModelService, ModelObject } from '../../core/model.service';
import { ObjectTypeService, ObjectType } from '../services/object-type.service';
import { userService } from '../../core/user.service';

@Component({
  selector: 'app-object-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="list-header">
      <a routerLink="/model" class="back-link">&larr; Torna ai tipi</a>
      <h1 *ngIf="selectedType">{{ selectedType.name }}</h1>
      <h1 *ngIf="!selectedType">Tutti gli oggetti</h1>
      <a *ngIf="selectedType && canEdit" [routerLink]="['/model/objects/new']" [queryParams]="{typeId: selectedType.id}" class="btn">Nuovo {{ selectedType.name }}</a>
    </div>

    <div *ngIf="loading" class="loading">Caricamento...</div>

    <table *ngIf="!loading && objects.length > 0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Descrizione</th>
          <th>Azioni</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let obj of objects">
          <td>{{ obj.id }}</td>
          <td>{{ obj.name }}</td>
          <td>{{ obj.description || '-' }}</td>
          <td>
            <a [routerLink]="['/model/objects', obj.id]">Dettagli</a>
          </td>
        </tr>
      </tbody>
    </table>

    <div *ngIf="!loading && objects.length === 0" class="empty">
      Nessun oggetto di questo tipo
    </div>
  `,
  styles: [`
    .list-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
    .back-link { color: #666; text-decoration: none; }
    .back-link:hover { color: #007bff; }
    h1 { flex: 1; margin: 0; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background: #f5f5f5; }
    .btn { background: #007bff; color: white; padding: 0.5rem 1rem; text-decoration: none; border-radius: 4px; }
    .loading, .empty { text-align: center; padding: 2rem; color: #666; }
  `]
})
export class ObjectListComponent implements OnInit {
  objects: ModelObject[] = [];
  selectedType: ObjectType | null = null;
  loading = true;
  typeId: number | null = null;
  canEdit = userService.hasEditAccess();

  constructor(
    private service: ModelService,
    private objectTypeService: ObjectTypeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const typeName = params['type'];
      const typeId = params['typeId'];

      if (typeName) {
        this.loadTypeByName(typeName);
      } else if (typeId) {
        this.typeId = +typeId;
        this.loadTypeById(this.typeId);
        this.loadObjects();
      } else {
        this.loadObjects();
      }
    });
  }

  loadTypeById(id: number) {
    this.objectTypeService.getById(id).subscribe(type => {
      this.selectedType = type;
    });
  }

  loadTypeByName(name: string) {
    this.objectTypeService.getAll().subscribe(types => {
      const found = types.find(t => t.name === name);
      if (found) {
        this.selectedType = found;
        this.typeId = found.id;
      }
      this.loadObjects();
    });
  }

  loadObjects() {
    this.loading = true;
    if (this.typeId) {
      this.service.getObjects().subscribe(data => {
        this.objects = data.filter(obj => obj.objectTypeId === this.typeId);
        this.loading = false;
      });
    } else {
      this.service.getObjects().subscribe(data => {
        this.objects = data;
        this.loading = false;
      });
    }
  }
}
