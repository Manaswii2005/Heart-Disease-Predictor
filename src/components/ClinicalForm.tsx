import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Heart, Loader2 } from 'lucide-react';
import {
  PredictionFormData,
  SEX_OPTIONS,
  CHEST_PAIN_OPTIONS,
  FASTING_BLOOD_SUGAR_OPTIONS,
  RESTING_ECG_OPTIONS,
  EXERCISE_ANGINA_OPTIONS,
  ST_SLOPE_OPTIONS,
  NUM_VESSELS_OPTIONS,
  THAL_OPTIONS,
  VALIDATION_RANGES,
} from '@/types/prediction';
import { FormField } from './FormField';
import { Button } from '@/components/ui/button';

// Validation schema
const predictionSchema = z.object({
  age: z.number()
    .min(VALIDATION_RANGES.age.min, 'Age must be at least 1')
    .max(VALIDATION_RANGES.age.max, 'Age must be less than 120'),
  sex: z.number().min(0).max(1),
  chestPainType: z.number().min(0).max(3),
  restingBloodPressure: z.number()
    .min(VALIDATION_RANGES.restingBloodPressure.min, 'Blood pressure too low')
    .max(VALIDATION_RANGES.restingBloodPressure.max, 'Blood pressure too high'),
  cholesterol: z.number()
    .min(VALIDATION_RANGES.cholesterol.min, 'Cholesterol too low')
    .max(VALIDATION_RANGES.cholesterol.max, 'Cholesterol too high'),
  fastingBloodSugar: z.number().min(0).max(1),
  restingECG: z.number().min(0).max(2),
  maxHeartRate: z.number()
    .min(VALIDATION_RANGES.maxHeartRate.min, 'Heart rate too low')
    .max(VALIDATION_RANGES.maxHeartRate.max, 'Heart rate too high'),
  exerciseAngina: z.number().min(0).max(1),
  stDepression: z.number()
    .min(VALIDATION_RANGES.stDepression.min, 'ST depression cannot be negative')
    .max(VALIDATION_RANGES.stDepression.max, 'ST depression too high'),
  stSlope: z.number().min(0).max(2),
  numVessels: z.number().min(0).max(3),
  thal: z.number().min(0).max(3),
});

interface ClinicalFormProps {
  onSubmit: (data: PredictionFormData) => void;
  isLoading: boolean;
}

export function ClinicalForm({ onSubmit, isLoading }: ClinicalFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PredictionFormData>({
    resolver: zodResolver(predictionSchema),
    defaultValues: {
      age: undefined,
      sex: undefined,
      chestPainType: undefined,
      restingBloodPressure: undefined,
      cholesterol: undefined,
      fastingBloodSugar: undefined,
      restingECG: undefined,
      maxHeartRate: undefined,
      exerciseAngina: undefined,
      stDepression: undefined,
      stSlope: undefined,
      numVessels: undefined,
      thal: undefined,
    },
  });

  const handleFormSubmit = (data: PredictionFormData) => {
    onSubmit(data);
  };

  return (
    <div className="medical-card p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Heart className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Clinical Data Input</h2>
          <p className="text-sm text-muted-foreground">Enter patient clinical parameters for risk assessment</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Demographics Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">
            Demographics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="Age (years)"
              name="age"
              type="number"
              register={register}
              errors={errors}
              placeholder="e.g., 55"
              min={1}
              max={120}
              tooltip="Patient's age in years"
            />
            <FormField
              label="Sex"
              name="sex"
              type="select"
              register={register}
              errors={errors}
              options={[...SEX_OPTIONS]}
              tooltip="Biological sex"
            />
          </div>
        </div>

        {/* Symptoms Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">
            Symptoms & Vital Signs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <FormField
              label="Chest Pain Type"
              name="chestPainType"
              type="select"
              register={register}
              errors={errors}
              options={[...CHEST_PAIN_OPTIONS]}
              tooltip="Type of chest pain experienced"
            />
            <FormField
              label="Resting Blood Pressure (mmHg)"
              name="restingBloodPressure"
              type="number"
              register={register}
              errors={errors}
              placeholder="e.g., 120"
              min={50}
              max={250}
              tooltip="Blood pressure at rest"
            />
            <FormField
              label="Max Heart Rate (bpm)"
              name="maxHeartRate"
              type="number"
              register={register}
              errors={errors}
              placeholder="e.g., 150"
              min={60}
              max={220}
              tooltip="Maximum heart rate achieved during exercise"
            />
          </div>
        </div>

        {/* Lab Results Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">
            Lab Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <FormField
              label="Cholesterol (mg/dl)"
              name="cholesterol"
              type="number"
              register={register}
              errors={errors}
              placeholder="e.g., 200"
              min={100}
              max={600}
              tooltip="Serum cholesterol level"
            />
            <FormField
              label="Fasting Blood Sugar"
              name="fastingBloodSugar"
              type="select"
              register={register}
              errors={errors}
              options={[...FASTING_BLOOD_SUGAR_OPTIONS]}
              tooltip="Fasting blood sugar > 120 mg/dl"
            />
            <FormField
              label="Resting ECG"
              name="restingECG"
              type="select"
              register={register}
              errors={errors}
              options={[...RESTING_ECG_OPTIONS]}
              tooltip="Resting electrocardiographic results"
            />
          </div>
        </div>

        {/* Exercise Test Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">
            Exercise Test Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <FormField
              label="Exercise-Induced Angina"
              name="exerciseAngina"
              type="select"
              register={register}
              errors={errors}
              options={[...EXERCISE_ANGINA_OPTIONS]}
              tooltip="Angina induced by exercise"
            />
            <FormField
              label="ST Depression (Oldpeak)"
              name="stDepression"
              type="number"
              register={register}
              errors={errors}
              placeholder="e.g., 1.5"
              min={0}
              max={10}
              step={0.1}
              tooltip="ST depression induced by exercise relative to rest"
            />
            <FormField
              label="Slope of ST Segment"
              name="stSlope"
              type="select"
              register={register}
              errors={errors}
              options={[...ST_SLOPE_OPTIONS]}
              tooltip="Slope of the peak exercise ST segment"
            />
          </div>
        </div>

        {/* Additional Tests Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">
            Additional Tests
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="Number of Major Vessels (Fluoroscopy)"
              name="numVessels"
              type="select"
              register={register}
              errors={errors}
              options={[...NUM_VESSELS_OPTIONS]}
              tooltip="Number of major vessels colored by fluoroscopy (0-3)"
            />
            <FormField
              label="Thalassemia"
              name="thal"
              type="select"
              register={register}
              errors={errors}
              options={[...THAL_OPTIONS]}
              tooltip="Thalassemia type"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Button
            type="submit"
            variant="medical"
            size="lg"
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Heart className="w-5 h-5" />
                Predict Heart Disease Risk
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => reset()}
            disabled={isLoading}
          >
            Clear Form
          </Button>
        </div>
      </form>
    </div>
  );
}
