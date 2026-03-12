import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ModelService, ModelObject } from '../../core/model.service';
import { userService } from '../../core/user.service';

@Component({
  selector: 'app-object-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div *ngIf="!canEdit" class="error">
      <p>Non hai i permessi per modificare o creare oggetti.</p>
      <a routerLink="/model">Torna alla lista</a>
    </div>
    <div *ngIf="canEdit">
      <h1>{{ isNew ? 'Nuovo' : 'Modifica' }} Oggetto</h1>
      <form (ngSubmit)="save()">
        <div>
          <label>Tipo:</label>
          <select [(ngModel)]="object.objectTypeId" name="objectTypeId" required>
            <option [value]="1">Application</option>
            <option [value]="2">Technology</option>
            <option [value]="3">Actor</option>
          </select>
        </div>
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
    </div>
  `,
  styles: [`
    form { max-width: 500px; }
    div { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; }
    input, textarea, select { width: 100%; padding: 0.5rem; }
    button { margin-right: 0.5rem; padding: 0.5rem 1rem; }
    .error { color: #dc3545; }
  `]
})
export class ObjectEditComponent implements OnInit {
  object: ModelObject = { objectTypeId: 1, name: '', description: '' };
  isNew = true;
  returnTypeId: number | null = null;
  canEdit = userService.hasEditAccess();

  constructor(
    private service: ModelService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['typeId']) {
        this.object.objectTypeId = +params['typeId'];
        this.returnTypeId = +params['typeId'];
      }
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isNew = false;
      this.service.getObject(+id).subscribe(data => this.object = data);
    }
  }

  save() {
    const navigateTo = this.returnTypeId 
      ? ['/model'] 
      : ['/model'];
    const queryParams = this.returnTypeId 
      ? { typeId: this.returnTypeId } 
      : {};

    if (this.isNew) {
      this.service.createObject(this.object).subscribe(() => {
        this.router.navigate(navigateTo, { queryParams });
      });
    } else {
      this.service.updateObject(this.object.id!, this.object).subscribe(() => {
        this.router.navigate(navigateTo, { queryParams });
      });
    }
  }

  cancel() {
    const queryParams = this.returnTypeId 
      ? { typeId: this.returnTypeId } 
      : {};
    this.router.navigate(['/model'], { queryParams });
  }
}
