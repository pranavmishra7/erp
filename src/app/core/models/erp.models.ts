export type FieldType = 'text' | 'number' | 'decimal' | 'date' | 'lookup' | 'grid' | 'file';

export interface FormField {
  id: string;
  label: string;
  name: string;
  type: FieldType;
  required: boolean;
  options?: string[]; // For lookups
  formula?: string; // For calculated fields
  gridColumns?: FormField[]; // For nested grids
  visibilityCondition?: string; // Simple logic
}

export interface ERPForm {
  id: string;
  name: string;
  moduleId: string;
  status: 'Draft' | 'Published';
  version: number;
  sections: {
    title: string;
    fields: FormField[];
  }[];
}

export interface ERPModule {
  id: string;
  name: string;
  icon: string;
  description: string;
  primaryFormId?: string;
  workflowId?: string;
  isDeleted: boolean;
}

export interface WorkflowStep {
  id: string;
  name: string;
  type: 'Approval' | 'Task' | 'Condition';
  role: string;
  nextStepId?: string;
}

export interface ERPWorkflow {
  id: string;
  name: string;
  moduleId: string;
  steps: WorkflowStep[];
}

export interface ERPRecord {
  id: string;
  moduleId: string;
  formId: string;
  data: any;
  status: 'Draft' | 'Submitted' | 'In Approval' | 'Approved' | 'Rejected' | 'Archived';
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  currentStepId?: string;
  isArchived: boolean;
}

export interface BrandingConfig {
  companyName: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  appTitle: string;
}
