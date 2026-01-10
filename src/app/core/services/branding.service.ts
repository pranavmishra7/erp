import { Injectable, signal } from '@angular/core';
import { BrandingConfig, DEFAULT_BRANDING } from '../models/branding.model';

@Injectable({
  providedIn: 'root'
})
export class BrandingService {
  private readonly STORAGE_KEY = 'erp_branding_config';
  config = signal<BrandingConfig>(this.loadConfig());

  private loadConfig(): BrandingConfig {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_BRANDING;
  }

  updateConfig(newConfig: BrandingConfig) {
    this.config.set(newConfig);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(newConfig));
    this.applyConfig();
  }

  applyConfig() {
    const root = document.documentElement;
    const current = this.config();
    root.style.setProperty('--primary-color', current.primaryColor);
    root.style.setProperty('--secondary-color', current.secondaryColor);
  }
}
