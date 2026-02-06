import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Activity,
  FileWarning,
} from 'lucide-react';
import { ImagePredictionResult } from '@/types/prediction';
import { Button } from '@/components/ui/button';

interface ImageResultsDisplayProps {
  result: ImagePredictionResult;
  onReset: () => void;
}

export function ImageResultsDisplay({ result, onReset }: ImageResultsDisplayProps) {
  const getRiskConfig = () => {
    switch (result.riskCategory) {
      case 'high_risk':
        return {
          icon: AlertTriangle,
          color: 'text-destructive',
          bgColor: 'bg-destructive/10',
          borderColor: 'border-destructive/50',
          label: 'High Risk',
        };
      case 'moderate_risk':
        return {
          icon: AlertCircle,
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/50',
          label: 'Moderate Risk',
        };
      default:
        return {
          icon: CheckCircle2,
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/50',
          label: 'Low Risk',
        };
    }
  };

  const config = getRiskConfig();
  const Icon = config.icon;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main Result Card */}
      <div className={`medical-card p-6 md:p-8 border-2 ${config.borderColor}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${config.bgColor}`}>
              <Icon className={`w-8 h-8 ${config.color} ${result.riskCategory === 'high_risk' ? 'heartbeat' : ''}`} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">{config.label}</h2>
              <p className="text-muted-foreground">{result.prediction}</p>
            </div>
          </div>

          {/* Confidence Score */}
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground mb-1">Confidence Score</p>
            <div className="flex items-center gap-2 justify-center md:justify-end">
              <span className="text-3xl font-bold text-foreground">
                {Math.round(result.confidence * 100)}%
              </span>
            </div>
            <div className="confidence-bar w-32 mt-2 mx-auto md:ml-auto md:mr-0">
              <div
                className="confidence-fill"
                style={{ width: `${result.confidence * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Findings */}
      <div className="medical-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Analysis Findings</h3>
        </div>
        <ul className="space-y-2">
          {result.findings.map((finding, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-foreground/80"
            >
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              {finding}
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="medical-card p-6 bg-warning/5 border-warning/30">
        <div className="flex items-start gap-3">
          <FileWarning className="w-6 h-6 text-warning flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Important Disclaimer</h3>
            <p className="text-sm text-foreground/80">{result.disclaimer}</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-center">
        <Button onClick={onReset} variant="outline" size="lg">
          <Activity className="w-5 h-5" />
          Analyze Another Image
        </Button>
      </div>
    </div>
  );
}
