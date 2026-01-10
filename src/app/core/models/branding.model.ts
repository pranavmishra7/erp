export interface BrandingConfig {
  companyName: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  appTitle: string;
  registrationDetails: string;
  address: string;
}

export const DEFAULT_BRANDING: BrandingConfig = {
  companyName: 'Acme Enterprise Solutions',
  logoUrl: 'https://cdn-icons-png.flaticon.com/512/5968/5968204.png',
  primaryColor: '#1a73e8',
  secondaryColor: '#5f6368',
  appTitle: 'Nexus ERP',
  registrationDetails: 'REG-2024-X99-GLOBAL',
  address: '123 Tech Park, Innovation Way, CA 94043'
};
