import { PredictionFormData, PredictionResult, ImagePredictionResult } from '@/types/prediction';

// Simulated API base URL - replace with your Flask backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Mock prediction function for tabular data
 * In production, this would call your Flask backend
 */
export async function predictHeartDisease(
  formData: PredictionFormData
): Promise<PredictionResult> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock prediction logic based on key risk factors
  const riskScore = calculateRiskScore(formData);
  const isHighRisk = riskScore > 0.5;

  const riskFactors: string[] = [];
  const recommendations: string[] = [];

  // Identify risk factors
  if (formData.age > 55) riskFactors.push('Age above 55');
  if (formData.cholesterol > 240) riskFactors.push('High cholesterol (>240 mg/dl)');
  if (formData.restingBloodPressure > 140) riskFactors.push('High blood pressure (>140 mmHg)');
  if (formData.chestPainType === 0) riskFactors.push('Typical angina present');
  if (formData.exerciseAngina === 1) riskFactors.push('Exercise-induced angina');
  if (formData.stDepression > 2) riskFactors.push('Significant ST depression');
  if (formData.numVessels > 0) riskFactors.push(`${formData.numVessels} major vessel(s) colored by fluoroscopy`);

  // Generate recommendations
  if (formData.cholesterol > 200) {
    recommendations.push('Consider dietary changes to reduce cholesterol');
  }
  if (formData.restingBloodPressure > 130) {
    recommendations.push('Monitor blood pressure regularly');
  }
  if (formData.maxHeartRate < 100) {
    recommendations.push('Consider cardiovascular exercise program');
  }
  recommendations.push('Schedule a follow-up with your cardiologist');
  recommendations.push('Maintain a heart-healthy diet');

  return {
    prediction: isHighRisk ? 'high_risk' : 'low_risk',
    confidence: Math.round(riskScore * 100) / 100,
    modelUsed: 'Random Forest Classifier (Accuracy: 87.5%)',
    featureImportance: [
      { feature: 'Chest Pain Type', importance: 0.23, value: formData.chestPainType },
      { feature: 'Number of Vessels', importance: 0.19, value: formData.numVessels },
      { feature: 'Thalassemia', importance: 0.15, value: formData.thal },
      { feature: 'ST Depression', importance: 0.12, value: formData.stDepression },
      { feature: 'Max Heart Rate', importance: 0.10, value: formData.maxHeartRate },
      { feature: 'Age', importance: 0.08, value: formData.age },
      { feature: 'Exercise Angina', importance: 0.07, value: formData.exerciseAngina },
      { feature: 'Cholesterol', importance: 0.06, value: formData.cholesterol },
    ],
    riskFactors,
    recommendations,
  };
}

/**
 * Mock image prediction function
 * In production, this would call your TensorFlow/Keras backend
 */
export async function predictFromImage(
  imageFile: File
): Promise<ImagePredictionResult> {
  // Simulate API call delay for image processing
  await new Promise(resolve => setTimeout(resolve, 2500));

  // Mock prediction - in reality, this would be CNN inference
  const mockPredictions = [
    {
      prediction: 'Mild arrhythmia pattern detected',
      riskCategory: 'moderate_risk' as const,
      confidence: 0.78,
      findings: [
        'Irregular R-R intervals observed',
        'P-wave morphology within normal limits',
        'QRS complex duration normal',
        'No significant ST-segment changes',
      ],
    },
    {
      prediction: 'Normal sinus rhythm',
      riskCategory: 'low_risk' as const,
      confidence: 0.92,
      findings: [
        'Regular R-R intervals',
        'Normal P-wave morphology',
        'QRS complex within normal limits',
        'No ST-segment abnormalities',
      ],
    },
    {
      prediction: 'Possible ischemic changes detected',
      riskCategory: 'high_risk' as const,
      confidence: 0.65,
      findings: [
        'ST-segment depression observed',
        'T-wave inversion in leads V5-V6',
        'Recommend further cardiac evaluation',
        'Consider stress test or angiography',
      ],
    },
  ];

  const randomResult = mockPredictions[Math.floor(Math.random() * mockPredictions.length)];

  return {
    ...randomResult,
    disclaimer: 'This is an AI-assisted analysis for screening purposes only. It is NOT a medical diagnosis. Please consult a qualified healthcare professional for proper evaluation and treatment.',
  };
}

/**
 * Calculate a mock risk score based on clinical features
 */
function calculateRiskScore(data: PredictionFormData): number {
  let score = 0;

  // Age factor
  if (data.age > 60) score += 0.15;
  else if (data.age > 50) score += 0.1;
  else if (data.age > 40) score += 0.05;

  // Sex factor (males have higher risk)
  if (data.sex === 1) score += 0.05;

  // Chest pain type
  if (data.chestPainType === 0) score += 0.2;
  else if (data.chestPainType === 1) score += 0.1;

  // Blood pressure
  if (data.restingBloodPressure > 160) score += 0.15;
  else if (data.restingBloodPressure > 140) score += 0.1;
  else if (data.restingBloodPressure > 130) score += 0.05;

  // Cholesterol
  if (data.cholesterol > 280) score += 0.15;
  else if (data.cholesterol > 240) score += 0.1;
  else if (data.cholesterol > 200) score += 0.05;

  // Fasting blood sugar
  if (data.fastingBloodSugar === 1) score += 0.05;

  // Resting ECG
  if (data.restingECG === 2) score += 0.1;
  else if (data.restingECG === 1) score += 0.05;

  // Max heart rate (lower is worse for older patients)
  const expectedMaxHR = 220 - data.age;
  if (data.maxHeartRate < expectedMaxHR * 0.7) score += 0.1;

  // Exercise angina
  if (data.exerciseAngina === 1) score += 0.15;

  // ST depression
  if (data.stDepression > 4) score += 0.15;
  else if (data.stDepression > 2) score += 0.1;
  else if (data.stDepression > 1) score += 0.05;

  // ST slope
  if (data.stSlope === 2) score += 0.1;
  else if (data.stSlope === 1) score += 0.05;

  // Number of vessels
  score += data.numVessels * 0.1;

  // Thalassemia
  if (data.thal === 2 || data.thal === 3) score += 0.1;
  else if (data.thal === 1) score += 0.05;

  // Normalize to 0-1 range
  return Math.min(1, Math.max(0, score));
}

/**
 * Real API call function (to be used when Flask backend is running)
 */
export async function predictHeartDiseaseAPI(
  formData: PredictionFormData
): Promise<PredictionResult> {
  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    throw new Error('Prediction failed');
  }

  return response.json();
}

/**
 * Real API call function for image prediction
 */
export async function predictFromImageAPI(
  imageFile: File
): Promise<ImagePredictionResult> {
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await fetch(`${API_BASE_URL}/api/predict-image`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Image prediction failed');
  }

  return response.json();
}
