import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ModuleService } from '../../../core/services/module.service';
import { ERPForm, ERPRecord } from '../../../core/models/erp.models';

@Component({
  selector: 'app-record-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule, MatCardModule, 
    MatFormFieldModule, MatInputModule, MatDatepickerModule, 
    MatNativeDateModule, MatButtonModule, MatIconModule
  ],
  templateUrl: './record-form.component.html',
  styleUrls: ['./record-form.component.scss']
})
export class RecordFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private moduleService = inject(ModuleService);
  private fb = inject(FormBuilder);

  formConfig?: ERPForm;
  recordId?: string;
  moduleId?: string;
  dynamicForm: FormGroup = this.fb.group({});

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.moduleId = params['moduleId'];
      this.recordId = params['recordId'];
      const formId = params['formId'];
      
      this.formConfig = this.moduleService.forms().find(f => f.id === formId);
      if (this.formConfig) {
        this.buildForm();
        if (this.recordId) {
          const record = this.moduleService.records().find(r => r.id === this.recordId);
          if (record) this.dynamicForm.patchValue(record.data);
        }
      }
    });
  }

  private buildForm() {
    const group: any = {};
    this.formConfig?.sections.forEach(sec => {
      sec.fields.forEach(field => {
        group[field.name] = ['', field.required ? Validators.required : null];
      });
    });
    this.dynamicForm = this.fb.group(group);
  }

  onSubmit() {
    if (this.dynamicForm.invalid) return;
    
    this.moduleService.saveRecord({
      id: this.recordId,
      moduleId: this.moduleId,
      formId: this.formConfig?.id,
      data: this.dynamicForm.value
    });
    
    this.router.navigate(['/workspace', this.moduleId]);
  }
}
