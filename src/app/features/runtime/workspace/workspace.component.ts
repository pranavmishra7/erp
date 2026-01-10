import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ModuleService } from '../../../core/services/module.service';
import { ERPModule, ERPRecord, ERPForm } from '../../../core/models/erp.models';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-workspace',
  standalone: true,
  imports: [CommonModule, RouterModule, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule, MatTooltipModule, MatCardModule],
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.scss']
})
export class WorkspaceComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private moduleService = inject(ModuleService);

  module?: ERPModule;
  records: ERPRecord[] = [];
  primaryForm?: ERPForm;
  displayedColumns: string[] = ['id', 'status', 'createdAt', 'actions'];

  ngOnInit() {
    this.route.params.subscribe(params => {
      const moduleId = params['moduleId'];
      this.module = this.moduleService.modules().find(m => m.id === moduleId);
      if (this.module) {
        this.records = this.moduleService.getRecordsByModule(this.module.id);
        this.primaryForm = this.moduleService.forms().find(f => f.id === this.module?.primaryFormId);
      }
    });
  }

  deleteRecord(id: string) {
    if (confirm('Are you sure you want to archive this record?')) {
      this.moduleService.archiveRecord(id);
      this.records = this.moduleService.getRecordsByModule(this.module!.id);
    }
  }
}
