import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ModuleService } from '../../../core/services/module.service';

@Component({
  selector: 'app-module-manager',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatTableModule],
  templateUrl: './module-manager.component.html',
  styleUrls: ['./module-manager.component.scss']
})
export class ModuleManagerComponent {
  moduleForm: FormGroup;
  displayedColumns: string[] = ['icon', 'name', 'id'];

  constructor(private fb: FormBuilder, public moduleService: ModuleService) {
    this.moduleForm = this.fb.group({
      name: ['', Validators.required],
      icon: ['extension', Validators.required]
    });
  }

  addModule() {
    if (this.moduleForm.invalid) return;
    const { name, icon } = this.moduleForm.value;
    this.moduleService.addModule(name, icon);
    this.moduleForm.reset({ icon: 'extension' });
  }
}
