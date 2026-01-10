import { Injectable, signal } from '@angular/core';
import { BrandingConfig } from '../models/erp.models';

@Injectable({
  providedIn: 'root'
})
export class BrandingService {
  private readonly STORAGE_KEY = 'erp_branding';
  
  config = signal<BrandingConfig>({
    companyName: 'NexGen ERP',
    logoUrl: 'https://cdn-icons-png.flaticon.com/512/1063/1063300.png',
    primaryColor: '#3f51b5',
    secondaryColor: '#f50057',
    appTitle: 'Enterprise Resource OS'
  });

  constructor() {
    this.loadBranding();
  }

  updateBranding(newConfig: BrandingConfig) {
    this.config.set(newConfig);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(newConfig));
    this.applyColors(newConfig.primaryColor, newConfig.secondaryColor);
  }

  private loadBranding() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      this.config.set(parsed);
      this.applyColors(parsed.primaryColor, parsed.secondaryColor);
    } else {
      this.applyColors(this.config().primaryColor, this.config().secondaryColor);
    }
  }

  private applyColors(primary: string, secondary: string) {
    document.documentElement.style.setProperty('--primary-color', primary);
    document.documentElement.style.setProperty('--secondary-color', secondary);
  }
}
