export type CalculatorCategory =
  | 'simple'
  | 'financial'
  | 'date'
  | 'health'
  | 'math'
  | 'education'
  | 'science';

export type InputFieldType =
  | 'number'
  | 'slider'
  | 'dropdown'
  | 'checkbox'
  | 'radio'
  | 'date'
  | 'unit-selector'
  | 'course-list';

export interface UnitOption {
  value: string;
  label: string;
  ratioToBase?: number; // e.g., 1 inch = 2.54 cm
  isCustomConversion?: boolean;
}

export interface OptionItem {
  label: string;
  value: string | number;
  description?: string;
  iconName?: string;
}

export interface InputValidation {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: string;
  customMessage?: string;
  customValidator?: (value: any, allInputs: Record<string, any>) => string | null;
}

export interface InputFieldConfig {
  id: string;
  label: string;
  type: InputFieldType;
  defaultValue: any;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  tooltip?: string;
  helpText?: string;
  options?: OptionItem[];
  units?: UnitOption[];
  defaultUnit?: string;
  validation?: InputValidation;
  dependsOn?: {
    fieldId: string;
    value: any;
  };
}

export interface SecondaryOutput {
  id: string;
  label: string;
  value: string | number;
  formattedValue: string;
  unit?: string;
  highlight?: boolean;
  description?: string;
}

export interface CalculationStep {
  stepNumber: number;
  title: string;
  expression: string;
  explanation: string;
}

export interface ChartSeries {
  name: string;
  value: number;
  fill?: string;
}

export interface ChartConfig {
  type: 'pie' | 'bar' | 'gauge' | 'line';
  title?: string;
  subtitle?: string;
  data?: ChartSeries[];
  gaugeMin?: number;
  gaugeMax?: number;
  gaugeValue?: number;
  gaugeRanges?: Array<{ label: string; min: number; max: number; color: string }>;
}

export interface PrimaryOutput {
  label: string;
  value: string | number;
  formattedValue: string;
  unit?: string;
  badge?: {
    text: string;
    color: 'emerald' | 'amber' | 'rose' | 'blue' | 'purple' | 'indigo' | 'slate';
  };
  subtitle?: string;
}

export interface CalculationResult {
  primaryOutput: PrimaryOutput;
  secondaryOutputs?: SecondaryOutput[];
  steps?: CalculationStep[];
  chart?: ChartConfig;
  explanation?: string;
  summaryText?: string;
}

export interface FormulaDefinition {
  title: string;
  formula: string; // Plain math or LaTeX syntax string
  variables: Array<{
    symbol: string;
    name: string;
    description: string;
  }>;
  explanation?: string;
}

export interface BlogSuggestion {
  title: string;
  slug: string;
  excerpt: string;
  readTime?: string;
}

export interface CalculatorDefinition {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  calculatorCategory: CalculatorCategory;
  iconName: string;
  tags: string[];
  estimatedTime?: string;
  author?: string;
  version?: string;
  
  // Engine Core Configuration
  inputs: InputFieldConfig[];
  formula: FormulaDefinition;
  calculate: (inputs: Record<string, any>) => CalculationResult;
  
  // Extension & Content Features
  faqs: Array<{ question: string; answer: string }>;
  blogSuggestions?: BlogSuggestion[];
  seo: {
    title: string;
    metaDescription: string;
    keywords: string[];
    canonicalUrl?: string;
  };
  howToSteps?: Array<{ step: number; title: string; text: string }>;
  features?: string[];
}

export interface CalculationHistoryItem {
  id: string;
  calculatorId: string;
  calculatorName: string;
  timestamp: number;
  inputs: Record<string, any>;
  primaryResult: PrimaryOutput;
  summaryText: string;
}
