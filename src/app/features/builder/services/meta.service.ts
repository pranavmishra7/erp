import { Injectable, signal } from '@angular/core';

export interface FormField {
  id: string;
  type: 'text' | 'number' | 'date' | 'lookup' | 'decimal';
  label: string;
  placeholder?: string;
  required: boolean;
  value?: any;
}

export interface FormMetadata {
  id: string;
  name: string;
  version: string;
  status: 'Draft' | 'Published';
  createdAt: Date;
  fields: FormField[];
}

@Injectable({
  providedIn: 'root'
})
export class MetaService {
  private readonly FORMS_KEY = 'erp_meta_forms';
  forms = signal<FormMetadata[]>(this.loadForms());

  private loadForms(): FormMetadata[] {
    const saved = localStorage.getItem(this.FORMS_KEY);
    return saved ? JSON.parse(saved) : [];
  }

  saveForm(meta: FormMetadata) {
    const current = this.forms().filter(f => f.id !== meta.id);
    const updated = [...current, meta];
    this.forms.set(updated);
    localStorage.setItem(this.FORMS_KEY, JSON.stringify(updated));
  }
}
