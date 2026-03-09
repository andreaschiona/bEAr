import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ModelService, ModelObject } from '../../core/model.service';

@Component({
  selector: 'app-object-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>{{ isNew ? 'Nuovo' : 'Modifica' }} Oggetto</h1>
    <form (ngSubmit)="save()">
      <div>
        <label>Nome:</label>
        <input [(ngModel)]="object.name" name="name" required>
      </div>
      <div>
        <label>Descrizione:</label>
        <textarea [(ngModel)]="object.description" name="description"></textarea>
      </div>
      <button type="submit" [disabled]="!object.name">Salva</button>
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
export class ObjectEditComponent implements OnInit {
  object: ModelObject = { objectTypeId: 1, name: '', description: '' };
  isNew = true;

  constructor(
    private service: ModelService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isNew = false;
      this.service.getObject(+id).subscribe(data => this.object = data);
    }
  }

  save() {
    if (this.isNew) {
      this.service.createObject(this.object).subscribe(() => this.router.navigate(['/model']));
    } else {
      this.service.updateObject(this.object.id!, this.object).subscribe(() => this.router.navigate(['/model']));
    }
  }

  cancel() {
    this.router.navigate(['/model']);
  }
}
