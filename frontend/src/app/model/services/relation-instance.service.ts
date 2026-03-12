import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RelationInstance {
  id?: number;
  relationTypeId: number;
  sourceObjectId: number;
  targetObjectId: number;
}

@Injectable({
  providedIn: 'root'
})
export class RelationInstanceService {
  private apiUrl = 'http://localhost:8082/api/relations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<RelationInstance[]> {
    return this.http.get<RelationInstance[]>(this.apiUrl);
  }

  getById(id: number): Observable<RelationInstance> {
    return this.http.get<RelationInstance>(`${this.apiUrl}/${id}`);
  }

  getByObjectId(objectId: number): Observable<RelationInstance[]> {
    return this.http.get<RelationInstance[]>(`${this.apiUrl}/by-object/${objectId}`);
  }

  create(data: RelationInstance): Observable<RelationInstance> {
    return this.http.post<RelationInstance>(this.apiUrl, data);
  }

  update(id: number, data: RelationInstance): Observable<RelationInstance> {
    return this.http.put<RelationInstance>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
