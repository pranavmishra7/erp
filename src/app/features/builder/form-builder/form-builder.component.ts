import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray, copyArrayItem } from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MetaService, FormMetadata, FormField } from '../services/meta.service';

@Component({
  selector: 'app-form-builder',
  standalone: true,
  imports: [
    CommonModule, DragDropModule, FormsModule, 
    MatIconModule, MatButtonModule, MatCheckboxModule,
    MatInputModule, MatCardModule, MatDividerModule, MatSnackBarModule
  ],
  templateUrl: './form-builder.component.html',
  styleUrls: ['./form-builder.component.scss']
})
export class FormBuilderComponent {
  isPreview = false;
  paletteItems: Partial<FormField>[] = [
    { type: 'text', label: 'Short Text' },
    { type: 'number', label: 'Number Input' },
    { type: 'decimal', label: 'Currency/Decimal' },
    { type: 'date', label: 'Date Picker' },
    { type: 'lookup', label: 'Master Lookup' }
  ];

  currentForm: FormMetadata = {
    id: Math.random().toString(36).substring(7),
    name: 'New Business Form',
    version: '1.0.0',
    status: 'Draft',
    createdAt: new Date(),
    fields: []
  };

  constructor(private metaService: MetaService, private snackBar: MatSnackBar) {}

  getIcon(type: string): string {
    switch(type) {
      case 'text': return 'title';
      case 'number': return '123';
      case 'decimal': return 'payments';
      case 'date': return 'calendar_month';
      case 'lookup': return 'search';
      default: return 'help';
    }
  }

  drop(event: CdkDragDrop<any[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const fieldType = event.previousContainer.data[event.previousIndex];
      const newField: FormField = {
        id: 'field_' + Math.random().toString(36).substring(7),
        type: fieldType,
        label: 'New ' + fieldType + ' Field',
        required: false,
        placeholder: 'Enter value...'
      };
      this.currentForm.fields.splice(event.currentIndex, 0, newField);
    }
  }

  removeField(index: number) {
    this.currentForm.fields.splice(index, 1);
  }

  saveForm() {
    this.currentForm.status = 'Published';
    this.metaService.saveForm(this.currentForm);
    this.snackBar.open('Form Metadata Published Successfully!', 'CLOSE', { duration: 3000 });
  }
}
