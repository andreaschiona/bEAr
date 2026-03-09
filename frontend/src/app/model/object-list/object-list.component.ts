import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ModelService, ModelObject } from '../../core/model.service';

@Component({
  selector: 'app-object-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Oggetti</h1>
    <a routerLink="/model/objects/new" class="btn">Nuovo Oggetto</a>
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
        <tr *ngFor="let obj of objects">
          <td>{{ obj.id }}</td>
          <td>{{ obj.name }}</td>
          <td>{{ obj.description }}</td>
          <td>
            <a [routerLink]="['/model/objects', obj.id]">Dettagli</a>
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
export class ObjectListComponent implements OnInit {
  objects: ModelObject[] = [];

  constructor(private service: ModelService) {}

  ngOnInit() {
    this.service.getObjects().subscribe(data => this.objects = data);
  }
}
