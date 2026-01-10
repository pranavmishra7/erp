import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { FormSchema, FormField } from '../models/form-builder.model';

@Injectable({
  providedIn: 'root'
})
export class FormStorageService {
  private readonly STORAGE_KEY = 'erp_form_schemas';
  private formsSubject = new BehaviorSubject<FormSchema[]>([]);

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      this.formsSubject.next(JSON.parse(data));
    }
  }

  saveForm(schema: FormSchema): Observable<FormSchema> {
    const currentForms = this.formsSubject.value;
    const index = currentForms.findIndex(f => f.id === schema.id);
    
    if (index > -1) {
      currentForms[index] = { ...schema, updatedAt: new Date() };
    } else {
      currentForms.push({ ...schema, createdAt: new Date(), updatedAt: new Date() });
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(currentForms));
    this.formsSubject.next([...currentForms]);
    return of(schema);
  }

  getFormsByModule(moduleId: string): Observable<FormSchema[]> {
    return of(this.formsSubject.value.filter(f => f.moduleId === moduleId));
  }

  getFormById(id: string): Observable<FormSchema | undefined> {
    return of(this.formsSubject.value.find(f => f.id === id));
  }

  deleteForm(id: string): void {
    const updated = this.formsSubject.value.filter(f => f.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    this.formsSubject.next(updated);
  }
}
