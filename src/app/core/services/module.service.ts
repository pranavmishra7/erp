import { Injectable, signal } from '@angular/core';
import { ERPModule, ERPForm, ERPRecord, ERPWorkflow } from '../models/erp.models';
import { of, delay, Observable } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  modules = signal<ERPModule[]>([]);
  forms = signal<ERPForm[]>([]);
  records = signal<ERPRecord[]>([]);
  workflows = signal<ERPWorkflow[]>([]);

  constructor() {
    this.loadFromStorage();
    if (this.modules().length === 0) {
      this.seedInitialData();
    }
  }

  private loadFromStorage() {
    const m = localStorage.getItem('erp_modules');
    const f = localStorage.getItem('erp_forms');
    const r = localStorage.getItem('erp_records');
    const w = localStorage.getItem('erp_workflows');

    if (m) this.modules.set(JSON.parse(m));
    if (f) this.forms.set(JSON.parse(f));
    if (r) this.records.set(JSON.parse(r));
    if (w) this.workflows.set(JSON.parse(w));
  }

  private save() {
    localStorage.setItem('erp_modules', JSON.stringify(this.modules()));
    localStorage.setItem('erp_forms', JSON.stringify(this.forms()));
    localStorage.setItem('erp_records', JSON.stringify(this.records()));
    localStorage.setItem('erp_workflows', JSON.stringify(this.workflows()));
  }

  // --- Modules ---
  addModule(name: string, icon: string) {
    const newMod: ERPModule = {
      id: uuidv4(),
      name,
      icon,
      description: `Module for ${name}`,
      isDeleted: false
    };
    this.modules.update(prev => [...prev, newMod]);
    this.save();
    return newMod;
  }

  // --- Forms ---
  saveForm(form: ERPForm) {
    this.forms.update(prev => {
      const idx = prev.findIndex(f => f.id === form.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = form;
        return updated;
      }
      return [...prev, form];
    });
    this.save();
  }

  // --- Records ---
  getRecordsByModule(moduleId: string, includeArchived = false) {
    return this.records().filter(r => r.moduleId === moduleId && (includeArchived || !r.isArchived));
  }

  saveRecord(record: Partial<ERPRecord>) {
    const recs = [...this.records()];
    if (record.id) {
      const idx = recs.findIndex(r => r.id === record.id);
      recs[idx] = { ...recs[idx], ...record, updatedAt: new Date().toISOString() } as ERPRecord;
    } else {
      const newRec: ERPRecord = {
        id: uuidv4(),
        moduleId: record.moduleId!,
        formId: record.formId!,
        data: record.data,
        status: 'Draft',
        createdBy: 'admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isArchived: false
      };
      recs.push(newRec);
    }
    this.records.set(recs);
    this.save();
  }

  archiveRecord(id: string) {
    this.records.update(prev => prev.map(r => r.id === id ? { ...r, isArchived: true } : r));
    this.save();
  }

  private seedInitialData() {
    const purchaseMod = this.addModule('Purchasing', 'shopping_cart');
    const poForm: ERPForm = {
      id: uuidv4(),
      name: 'Purchase Order',
      moduleId: purchaseMod.id,
      status: 'Published',
      version: 1,
      sections: [{
        title: 'General Info',
        fields: [
          { id: 'f1', name: 'vendor', label: 'Vendor Name', type: 'text', required: true },
          { id: 'f2', name: 'orderDate', label: 'Order Date', type: 'date', required: true },
          { id: 'f3', name: 'amount', label: 'Total Amount', type: 'number', required: true }
        ]
      }]
    };
    this.saveForm(poForm);
    this.modules.update(prev => prev.map(m => m.id === purchaseMod.id ? { ...m, primaryFormId: poForm.id } : m));
    this.save();
  }
}
