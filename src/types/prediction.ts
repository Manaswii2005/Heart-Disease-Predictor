// Heart Disease Prediction Form Data Types
// Based on UCI Heart Disease Dataset

export interface PredictionFormData {
  age: number;
  sex: 0 | 1; // 0 = Female, 1 = Male
  chestPainType: 0 | 1 | 2 | 3; // 0-3 types
  restingBloodPressure: number;
  cholesterol: number;
  fastingBloodSugar: 0 | 1; // > 120 mg/dl
  restingECG: 0 | 1 | 2;
  maxHeartRate: number;
  exerciseAngina: 0 | 1;
  stDepression: number;
  stSlope: 0 | 1 | 2;
  numVessels: 0 | 1 | 2 | 3;
  thal: 0 | 1 | 2 | 3;
}

export interface PredictionResult {
  prediction: 'high_risk' | 'low_risk';
  confidence: number;
  modelUsed: string;
  featureImportance: FeatureImportance[];
  riskFactors: string[];
  recommendations: string[];
}

export interface FeatureImportance {
  feature: string;
  importance: number;
  value: number | string;
}

export interface ImagePredictionResult {
  prediction: string;
  riskCategory: 'high_risk' | 'moderate_risk' | 'low_risk';
  confidence: number;
  findings: string[];
  disclaimer: string;
}

// Form field options for dropdowns
export const SEX_OPTIONS = [
  { value: 0, label: 'Female' },
  { value: 1, label: 'Male' },
] as const;

export const CHEST_PAIN_OPTIONS = [
  { value: 0, label: 'Typical Angina' },
  { value: 1, label: 'Atypical Angina' },
  { value: 2, label: 'Non-anginal Pain' },
  { value: 3, label: 'Asymptomatic' },
] as const;

export const FASTING_BLOOD_SUGAR_OPTIONS = [
  { value: 0, label: '≤ 120 mg/dl' },
  { value: 1, label: '> 120 mg/dl' },
] as const;

export const RESTING_ECG_OPTIONS = [
  { value: 0, label: 'Normal' },
  { value: 1, label: 'ST-T Wave Abnormality' },
  { value: 2, label: 'Left Ventricular Hypertrophy' },
] as const;

export const EXERCISE_ANGINA_OPTIONS = [
  { value: 0, label: 'No' },
  { value: 1, label: 'Yes' },
] as const;

export const ST_SLOPE_OPTIONS = [
  { value: 0, label: 'Upsloping' },
  { value: 1, label: 'Flat' },
  { value: 2, label: 'Downsloping' },
] as const;

export const NUM_VESSELS_OPTIONS = [
  { value: 0, label: '0' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
] as const;

export const THAL_OPTIONS = [
  { value: 0, label: 'Normal' },
  { value: 1, label: 'Fixed Defect' },
  { value: 2, label: 'Reversible Defect' },
  { value: 3, label: 'Thalassemia' },
] as const;

// Validation ranges
export const VALIDATION_RANGES = {
  age: { min: 1, max: 120 },
  restingBloodPressure: { min: 50, max: 250 },
  cholesterol: { min: 100, max: 600 },
  maxHeartRate: { min: 60, max: 220 },
  stDepression: { min: 0, max: 10 },
} as const;
