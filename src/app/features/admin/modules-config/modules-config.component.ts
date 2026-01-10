import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-modules-config',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatSlideToggleModule, MatIconModule, MatSnackBarModule],
  templateUrl: './modules-config.component.html',
  styleUrls: ['./modules-config.component.scss']
})
export class ModulesConfigComponent {
  modules = [
    { id: '1', name: 'Finance & Accounts', description: 'General ledger, payments and journals.', icon: 'payments', color: '#1565c0', enabled: true },
    { id: '2', name: 'Human Resources', description: 'Payroll, attendance and leaves.', icon: 'groups', color: '#00796b', enabled: true },
    { id: '3', name: 'Supply Chain', description: 'Inventory, procurement and logistics.', icon: 'inventory_2', color: '#ef6c00', enabled: false },
    { id: '4', name: 'Asset Management', description: 'Track physical and digital assets.', icon: 'category', color: '#4527a0', enabled: false }
  ];

  constructor(private snackBar: MatSnackBar) {}

  save() {
    this.snackBar.open('Module settings updated!', 'OK', { duration: 2000 });
  }
}
