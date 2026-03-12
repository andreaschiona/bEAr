import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RelationType {
  id: number;
  name: string;
  description?: string;
  sourceObjectTypeId: number;
  targetObjectTypeId: number;
}

@Injectable({
  providedIn: 'root'
})
export class RelationTypeService {
  private apiUrl = 'http://localhost:8081/api/relation-types';

  constructor(private http: HttpClient) {}

  getAll(): Observable<RelationType[]> {
    return this.http.get<RelationType[]>(this.apiUrl);
  }

  getById(id: number): Observable<RelationType> {
    return this.http.get<RelationType>(`${this.apiUrl}/${id}`);
  }

  getBySourceType(sourceTypeId: number): Observable<RelationType[]> {
    return this.http.get<RelationType[]>(`${this.apiUrl}/by-source-type/${sourceTypeId}`);
  }
}
