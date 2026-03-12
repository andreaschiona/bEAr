import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ModelService, ModelObject } from '../../core/model.service';
import { userService } from '../../core/user.service';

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
      <div class="actions">
        <a [routerLink]="['/model/objects', object.id, 'edit']">Modifica</a>
        <button *ngIf="canDelete" (click)="confirmDelete()" class="btn-delete">Elimina</button>
      </div>
      <a [routerLink]="['/model']" [queryParams]="queryParams">Torna alla lista</a>
    </div>

    <div *ngIf="showConfirm" class="confirm-dialog">
      <p>Sei sicuro di voler eliminare questo oggetto?</p>
      <button (click)="delete()" class="btn-delete">Conferma</button>
      <button (click)="cancelDelete()">Annulla</button>
    </div>
  `,
  styles: [`
    p { margin: 0.5rem 0; }
    .actions { display: flex; gap: 1rem; margin: 1rem 0; }
    .btn-delete { background: #dc3545; color: white; padding: 0.5rem 1rem; border: none; cursor: pointer; }
    .confirm-dialog { 
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      background: white; padding: 2rem; border: 1px solid #ddd; box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
  `]
})
export class ObjectDetailComponent implements OnInit {
  object?: ModelObject;
  showConfirm = false;
  canDelete = userService.hasDeleteAccess();
  queryParams: any = {};

  constructor(
    private service: ModelService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.route.queryParams.subscribe(params => {
      if (params['typeId']) {
        this.queryParams = { typeId: params['typeId'] };
      }
    });
    if (id) {
      this.service.getObject(+id).subscribe(data => this.object = data);
    }
  }

  confirmDelete() {
    this.showConfirm = true;
  }

  cancelDelete() {
    this.showConfirm = false;
  }

  delete() {
    if (this.object?.id) {
      this.service.deleteObject(this.object.id).subscribe(() => {
        this.router.navigate(['/model'], { queryParams: this.queryParams });
      });
    }
  }
}
