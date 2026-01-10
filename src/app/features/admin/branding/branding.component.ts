import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BrandingService } from '../../../core/services/branding.service';
import { DEFAULT_BRANDING } from '../../../core/models/branding.model';

@Component({
  selector: 'app-branding',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './branding.component.html',
  styleUrls: ['./branding.component.scss']
})
export class BrandingComponent implements OnInit {
  brandForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private brandingService: BrandingService,
    private snackBar: MatSnackBar
  ) {
    this.brandForm = this.fb.group({
      appTitle: ['', Validators.required],
      companyName: ['', Validators.required],
      primaryColor: ['#1a73e8'],
      secondaryColor: ['#5f6368'],
      logoUrl: ['', Validators.required],
      registrationDetails: [''],
      address: ['']
    });
  }

  ngOnInit() {
    this.brandForm.patchValue(this.brandingService.config());
  }

  save() {
    if (this.brandForm.valid) {
      this.brandingService.updateConfig(this.brandForm.value);
      this.snackBar.open('Branding configuration saved successfully!', 'OK', { duration: 3000 });
    }
  }

  reset() {
    this.brandForm.patchValue(DEFAULT_BRANDING);
    this.save();
  }
}
