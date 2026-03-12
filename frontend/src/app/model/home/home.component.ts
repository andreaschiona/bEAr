import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ObjectTypeService, ObjectType } from '../services/object-type.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  objectTypes: ObjectType[] = [];
  loading = true;
  error = '';

  constructor(private objectTypeService: ObjectTypeService) {}

  ngOnInit(): void {
    this.loadObjectTypes();
  }

  loadObjectTypes(): void {
    this.objectTypeService.getAll().subscribe({
      next: (data) => {
        this.objectTypes = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Errore nel caricamento dei tipi oggetto';
        this.loading = false;
      }
    });
  }
}
