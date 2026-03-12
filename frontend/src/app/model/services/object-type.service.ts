import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ObjectType {
  id: number;
  name: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ObjectTypeService {
  private apiUrl = 'http://localhost:8081/api/object-types';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ObjectType[]> {
    return this.http.get<ObjectType[]>(this.apiUrl);
  }

  getById(id: number): Observable<ObjectType> {
    return this.http.get<ObjectType>(`${this.apiUrl}/${id}`);
  }
}
