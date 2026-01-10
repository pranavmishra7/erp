import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-inbox',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatMenuModule, MatIconModule, MatButtonModule],
  templateUrl: './inbox.component.html',
  styleUrls: ['./inbox.component.scss']
})
export class InboxComponent implements OnInit {
  displayedColumns: string[] = ['formName', 'submittedBy', 'date', 'status', 'actions'];
  dataSource: any[] = [];

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    const data = localStorage.getItem('erp_submissions');
    this.dataSource = data ? JSON.parse(data) : [];
  }

  updateStatus(index: number, status: string) {
    this.dataSource[index].status = status;
    localStorage.setItem('erp_submissions', JSON.stringify(this.dataSource));
  }
}
