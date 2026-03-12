import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MetamodelService, ObjectType } from '../../core/metamodel.service';

@Component({
  selector: 'app-object-type-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>{{ isNew ? 'Nuovo' : 'Modifica' }} Tipo Oggetto</h1>
    <form (ngSubmit)="save()">
      <div>
        <label>Nome:</label>
        <input [(ngModel)]="objectType.name" name="name" required>
      </div>
      <div>
        <label>Descrizione:</label>
        <textarea [(ngModel)]="objectType.description" name="description"></textarea>
      </div>
      <button type="submit" [disabled]="!objectType.name">Salva</button>
      <button type="button" (click)="cancel()">Annulla</button>
    </form>
  `,
  styles: [`
    form { max-width: 500px; }
    div { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; }
    input, textarea { width: 100%; padding: 0.5rem; }
    button { margin-right: 0.5rem; padding: 0.5rem 1rem; }
  `]
})
export class ObjectTypeEditComponent implements OnInit {
  objectType: ObjectType = { name: '', description: '' };
  isNew = true;

  constructor(
    private service: MetamodelService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isNew = false;
      this.service.getObjectType(+id).subscribe(data => this.objectType = data);
    }
  }

  save() {
    if (this.isNew) {
      this.service.createObjectType(this.objectType).subscribe(() => this.router.navigate(['/admin']));
    } else {
      this.service.updateObjectType(this.objectType.id!, this.objectType).subscribe(() => this.router.navigate(['/admin']));
    }
  }

  cancel() {
    this.router.navigate(['/admin']);
  }
}
