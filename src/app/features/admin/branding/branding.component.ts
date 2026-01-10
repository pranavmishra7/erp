import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BrandingService } from '../../../core/services/branding.service';

@Component({
  selector: 'app-branding',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './branding.component.html',
  styleUrls: ['./branding.component.scss']
})
export class BrandingComponent implements OnInit {
  brandingForm: FormGroup;

  constructor(private fb: FormBuilder, private branding: BrandingService) {
    this.brandingForm = this.fb.group({
      companyName: [''],
      logoUrl: [''],
      primaryColor: [''],
      secondaryColor: [''],
      appTitle: ['']
    });
  }

  ngOnInit() {
    this.brandingForm.patchValue(this.branding.config());
  }

  save() {
    this.branding.updateBranding(this.brandingForm.value);
    alert('Branding updated successfully!');
  }
}
