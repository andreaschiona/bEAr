import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RelationType, RelationTypeService } from '../services/relation-type.service';
import { RelationInstance, RelationInstanceService } from '../services/relation-instance.service';
import { ObjectTypeService } from '../services/object-type.service';
import { ModelService } from '../../core/model.service';

@Component({
  selector: 'app-relation-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Nuova Relazione</h1>
    <form (ngSubmit)="save()">
      <div>
        <label>Tipo Relazione:</label>
        <select [(ngModel)]="relation.relationTypeId" name="relationTypeId" required>
          <option *ngFor="let rt of validRelationTypes" [value]="rt.id">
            {{ rt.name }}
          </option>
        </select>
      </div>
      <div>
        <label>Oggetto Sorgente:</label>
        <select [(ngModel)]="relation.sourceObjectId" name="sourceObjectId" required>
          <option *ngFor="let obj of sourceObjects" [value]="obj.id">
            {{ obj.name }}
          </option>
        </select>
      </div>
      <div>
        <label>Oggetto Destinazione:</label>
        <select [(ngModel)]="relation.targetObjectId" name="targetObjectId" required>
          <option *ngFor="let obj of targetObjects" [value]="obj.id">
            {{ obj.name }}
          </option>
        </select>
      </div>
      <button type="submit" [disabled]="!relation.relationTypeId || !relation.sourceObjectId || !relation.targetObjectId">Salva</button>
      <button type="button" (click)="cancel()">Annulla</button>
    </form>
  `,
  styles: [`
    form { max-width: 500px; }
    div { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; }
    input, select { width: 100%; padding: 0.5rem; }
    button { margin-right: 0.5rem; padding: 0.5rem 1rem; }
  `]
})
export class RelationEditComponent implements OnInit {
  relation: RelationInstance = { relationTypeId: 0, sourceObjectId: 0, targetObjectId: 0 };
  validRelationTypes: RelationType[] = [];
  sourceObjects: any[] = [];
  targetObjects: any[] = [];
  objectTypeId: number = 0;

  constructor(
    private relationTypeService: RelationTypeService,
    private relationInstanceService: RelationInstanceService,
    private objectTypeService: ObjectTypeService,
    private modelService: ModelService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.objectTypeId = +params['typeId'] || 0;
      this.loadRelationTypes();
    });
  }

  loadRelationTypes() {
    this.relationTypeService.getAll().subscribe(types => {
      if (this.objectTypeId) {
        this.validRelationTypes = types.filter(t => t.sourceObjectTypeId === this.objectTypeId);
      } else {
        this.validRelationTypes = types;
      }
      
      if (this.validRelationTypes.length > 0) {
        this.relation.relationTypeId = this.validRelationTypes[0].id;
        this.loadObjectsForRelationType();
      }
    });
  }

  loadObjectsForRelationType() {
    const rt = this.validRelationTypes.find(r => r.id === this.relation.relationTypeId);
    if (!rt) return;

    this.modelService.getObjects().subscribe(objects => {
      this.sourceObjects = objects.filter(o => o.objectTypeId === rt.sourceObjectTypeId);
      this.targetObjects = objects.filter(o => o.objectTypeId === rt.targetObjectTypeId);
    });
  }

  save() {
    this.relationInstanceService.create(this.relation).subscribe(() => {
      this.router.navigate(['/model/objects', this.relation.sourceObjectId]);
    });
  }

  cancel() {
    this.router.navigate(['/model']);
  }
}
