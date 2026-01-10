import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

interface WorkflowStep {
  id: string;
  name: string;
  type: 'start' | 'approval' | 'condition' | 'end';
  assignedRole?: string;
}

@Component({
  selector: 'app-workflow-designer',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatSelectModule, MatSnackBarModule],
  templateUrl: './workflow-designer.component.html',
  styleUrls: ['./workflow-designer.component.scss']
})
export class WorkflowDesignerComponent {
  steps: WorkflowStep[] = [
    { id: '1', name: 'Start', type: 'start' },
    { id: '2', name: 'Manager Approval', type: 'approval', assignedRole: 'MANAGER' },
    { id: '3', name: 'Completed', type: 'end' }
  ];

  constructor(private snackBar: MatSnackBar) {}

  getIcon(type: string): string {
    switch(type) {
      case 'start': return 'play_circle';
      case 'approval': return 'verified_user';
      case 'end': return 'flag';
      default: return 'help';
    }
  }

  addNode() {
    const newNode: WorkflowStep = {
      id: Math.random().toString(36).substring(7),
      name: 'New Approval Stage',
      type: 'approval',
      assignedRole: 'ADMIN'
    };
    // Insert before "End" node
    this.steps.splice(this.steps.length - 1, 0, newNode);
  }

  removeNode(index: number) {
    this.steps.splice(index, 1);
  }

  saveWorkflow() {
    localStorage.setItem('erp_active_workflow', JSON.stringify(this.steps));
    this.snackBar.open('Workflow Automation Saved!', 'OK', { duration: 3000 });
  }
}
