import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  today = new Date();
  pendingCount = 0;
  totalCount = 0;

  constructor(public authService: AuthService) {}

  ngOnInit() {
    const submissions = JSON.parse(localStorage.getItem('erp_submissions') || '[]');
    this.totalCount = submissions.length;
    this.pendingCount = submissions.filter((s: any) => s.status === 'PENDING').length;
  }
}
