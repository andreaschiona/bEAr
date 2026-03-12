import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ObjectType {
  id?: number;
  name: string;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class MetamodelService {
  private baseUrl = '/api/metamodel';

  constructor(private http: HttpClient) {}

  getObjectTypes(): Observable<ObjectType[]> {
    return this.http.get<ObjectType[]>(`${this.baseUrl}/object-types`);
  }

  getObjectType(id: number): Observable<ObjectType> {
    return this.http.get<ObjectType>(`${this.baseUrl}/object-types/${id}`);
  }

  createObjectType(data: ObjectType): Observable<ObjectType> {
    return this.http.post<ObjectType>(`${this.baseUrl}/object-types`, data);
  }

  updateObjectType(id: number, data: ObjectType): Observable<ObjectType> {
    return this.http.put<ObjectType>(`${this.baseUrl}/object-types/${id}`, data);
  }

  deleteObjectType(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/object-types/${id}`);
  }
}
