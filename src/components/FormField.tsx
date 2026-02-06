import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { PredictionFormData } from '@/types/prediction';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  name: keyof PredictionFormData;
  type: 'number' | 'select';
  register: UseFormRegister<PredictionFormData>;
  errors: FieldErrors<PredictionFormData>;
  options?: { value: number; label: string }[];
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  tooltip?: string;
}

export function FormField({
  label,
  name,
  type,
  register,
  errors,
  options,
  placeholder,
  min,
  max,
  step = 1,
  tooltip,
}: FormFieldProps) {
  const error = errors[name];

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="medical-label flex items-center gap-2">
        {label}
        {tooltip && (
          <span className="text-xs text-muted-foreground" title={tooltip}>
            ⓘ
          </span>
        )}
      </label>

      {type === 'number' ? (
        <input
          id={name}
          type="number"
          {...register(name, { valueAsNumber: true })}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          className={cn(
            'medical-input',
            error && 'border-destructive focus:ring-destructive'
          )}
        />
      ) : (
        <select
          id={name}
          {...register(name, { valueAsNumber: true })}
          className={cn(
            'medical-input',
            error && 'border-destructive focus:ring-destructive'
          )}
        >
          <option value="">Select...</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}

      {error && (
        <p className="text-sm text-destructive mt-1">
          {error.message as string}
        </p>
      )}
    </div>
  );
}
