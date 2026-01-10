import { Component, computed, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService, User } from '../services/auth.service';
import { BrandingService } from '../services/branding.service';
import { BrandingConfig } from '../models/branding.model';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive,
    MatToolbarModule, 
    MatSidenavModule, 
    MatListModule, 
    MatIconModule, 
    MatButtonModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {
  
user!: WritableSignal<User | null>;
  branding!: WritableSignal<BrandingConfig | null> ;
  
  constructor(
    private authService: AuthService,
    private brandingService: BrandingService
  ) {
    this.user = this.authService.currentUser;
    this.branding = this.brandingService.config;
  }

  logout() {
    this.authService.logout();
  }
}
