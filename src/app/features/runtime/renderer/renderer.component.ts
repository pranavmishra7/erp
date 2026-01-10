import { Component, OnInit, Input } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MetaService, FormMetadata } from '../../builder/services/meta.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-renderer',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatSelectModule, MatIconModule, MatSnackBarModule
  ],
  templateUrl: './renderer.component.html',
  styleUrls: ['./renderer.component.scss']
})
export class RendererComponent implements OnInit {
  @Input() id!: string;
  formMeta?: FormMetadata;
  formGroup: FormGroup = new FormGroup({});

  constructor(
    private metaService: MetaService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private location: Location,
    private router: Router
  ) {}

  ngOnInit() {
    this.formMeta = this.metaService.forms().find(f => f.id === this.id);
    if (this.formMeta) {
      this.buildForm();
    }
  }

  private buildForm() {
    const group: any = {};
    this.formMeta?.fields.forEach(field => {
      group[field.id] = new FormControl(
        field.value || '', 
        field.required ? Validators.required : []
      );
    });
    this.formGroup = new FormGroup(group);
  }

  submit() {
    if (this.formGroup.valid) {
      const submissions = JSON.parse(localStorage.getItem('erp_submissions') || '[]');
      const newEntry = {
          id: 'sub_' + Math.random().toString(36).substring(7),
          formName: this.formMeta?.name,
          data: this.formGroup.value,
          submittedBy: 'System User',
          date: new Date(),
          status: 'PENDING'
      };
      submissions.push(newEntry);
      localStorage.setItem('erp_submissions', JSON.stringify(submissions));

      this.snackBar.open('Transaction successfully submitted for approval!', 'OK', { duration: 5000 });
      this.router.navigate(['/runtime/inbox']);
    }
  }

  goBack() {
    this.location.back();
  }
}
