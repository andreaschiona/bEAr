import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ModelObject {
  id?: number;
  objectTypeId: number;
  name: string;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class ModelService {
  private baseUrl = '/api/model';

  constructor(private http: HttpClient) {}

  getObjects(): Observable<ModelObject[]> {
    return this.http.get<ModelObject[]>(`${this.baseUrl}/objects`);
  }

  getObject(id: number): Observable<ModelObject> {
    return this.http.get<ModelObject>(`${this.baseUrl}/objects/${id}`);
  }

  createObject(data: ModelObject): Observable<ModelObject> {
    return this.http.post<ModelObject>(`${this.baseUrl}/objects`, data);
  }

  updateObject(id: number, data: ModelObject): Observable<ModelObject> {
    return this.http.put<ModelObject>(`${this.baseUrl}/objects/${id}`, data);
  }

  deleteObject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/objects/${id}`);
  }
}
