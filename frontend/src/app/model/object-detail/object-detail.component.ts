import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ModelService, ModelObject } from '../../core/model.service';

@Component({
  selector: 'app-object-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Dettagli Oggetto</h1>
    <div *ngIf="object">
      <p><strong>ID:</strong> {{ object.id }}</p>
      <p><strong>Nome:</strong> {{ object.name }}</p>
      <p><strong>Descrizione:</strong> {{ object.description }}</p>
      <a [routerLink]="['/model/objects']">Torna alla lista</a>
    </div>
  `,
  styles: [`p { margin: 0.5rem 0; }`]
})
export class ObjectDetailComponent implements OnInit {
  object?: ModelObject;

  constructor(
    private service: ModelService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.getObject(+id).subscribe(data => this.object = data);
    }
  }
}
