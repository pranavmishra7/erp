import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop, moveItemInArray, copyArrayItem } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';
import { FormField, FieldType, FormSchema } from '../../models/form-builder.model';
import { FormStorageService } from '../../services/form-storage.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-form-builder',
  standalone: true,
  imports: [
    CommonModule, DragDropModule, FormsModule, ReactiveFormsModule,
    MatButtonModule, MatIconModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatCheckboxModule, MatDividerModule
  ],
  templateUrl: './form-builder.component.html',
  styleUrls: ['./form-builder.component.scss']
})
export class FormBuilderComponent implements OnInit {
  moduleId: string = '';
  formId: string = '';
  formName: string = 'New Data Entry Form';
  
  // Available tools for the toolbox
  toolboxFields: Partial<FormField>[] = [
    { type: 'text', label: 'Short Text', placeholder: 'Enter text...', required: false, gridWidth: 12 },
    { type: 'textarea', label: 'Long Text', placeholder: 'Enter details...', required: false, gridWidth: 12 },
    { type: 'number', label: 'Number Input', placeholder: '0', required: false, gridWidth: 6 },
    { type: 'date', label: 'Date Picker', required: false, gridWidth: 6 },
    { type: 'select', label: 'Dropdown Select', required: false, gridWidth: 6, options: [{label: 'Option 1', value: '1'}] },
    { type: 'checkbox', label: 'Checkbox', required: false, gridWidth: 6 }
  ];

  // The actual fields in the form
  canvasFields: FormField[] = [];
  selectedField: FormField | null = null;

  constructor(
    private formService: FormStorageService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.moduleId = this.route.snapshot.params['moduleId'] || 'default';
    this.formId = this.route.snapshot.params['formId'] || Math.random().toString(36).substr(2, 9);
    
    this.formService.getFormById(this.formId).subscribe(form => {
      if (form) {
        this.formName = form.name;
        this.canvasFields = form.fields;
      }
    });
  }

  onDrop(event: CdkDragDrop<any[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const fieldTemplate = event.previousContainer.data[event.previousIndex];
      const newField: FormField = {
        ...fieldTemplate,
        id: 'field_' + Math.random().toString(36).substr(2, 9),
      } as FormField;
      
      this.canvasFields.splice(event.currentIndex, 0, newField);
      this.selectField(newField);
    }
  }

  selectField(field: FormField) {
    this.selectedField = field;
  }

  removeField(index: number, event: Event) {
    event.stopPropagation();
    this.canvasFields.splice(index, 1);
    if (this.selectedField === this.canvasFields[index]) {
      this.selectedField = null;
    }
  }

  addOption() {
    if (this.selectedField && this.selectedField.options) {
      this.selectedField.options.push({ label: 'New Option', value: '' });
    }
  }

  removeOption(index: number) {
    this.selectedField?.options?.splice(index, 1);
  }

  saveForm() {
    const schema: FormSchema = {
      id: this.formId,
      moduleId: this.moduleId,
      name: this.formName,
      description: '',
      fields: this.canvasFields,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.formService.saveForm(schema).subscribe(() => {
      alert('Form saved successfully!');
    });
  }
}
