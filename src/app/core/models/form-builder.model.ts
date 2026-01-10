export type FieldType = 'text' | 'number' | 'date' | 'select' | 'checkbox' | 'textarea';

export interface FormFieldOption {
  label: string;
  value: any;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: FormFieldOption[]; // For select/dropdown
  defaultValue?: any;
  validationPattern?: string;
  gridWidth: number; // 1-12 (Bootstrap/Flex styling)
}

export interface FormSchema {
  id: string;
  moduleId: string;
  name: string;
  description: string;
  fields: FormField[];
  createdAt: Date;
  updatedAt: Date;
}
