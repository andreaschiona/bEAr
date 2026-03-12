import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MetamodelService, ObjectType } from '../../core/metamodel.service';

@Component({
  selector: 'app-object-type-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Tipi di Oggetto</h1>
    <a routerLink="/admin/object-types/new" class="btn">Nuovo Tipo Oggetto</a>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Descrizione</th>
          <th>Azioni</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let ot of objectTypes">
          <td>{{ ot.id }}</td>
          <td>{{ ot.name }}</td>
          <td>{{ ot.description }}</td>
          <td>
            <a [routerLink]="['/admin/object-types', ot.id]">Modifica</a>
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: [`
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background: #f5f5f5; }
    .btn { background: #007bff; color: white; padding: 0.5rem 1rem; text-decoration: none; border-radius: 4px; }
  `]
})
export class ObjectTypeListComponent implements OnInit {
  objectTypes: ObjectType[] = [];

  constructor(private service: MetamodelService) {}

  ngOnInit() {
    this.service.getObjectTypes().subscribe(data => this.objectTypes = data);
  }
}
