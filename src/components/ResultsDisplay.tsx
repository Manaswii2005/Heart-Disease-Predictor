import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Heart,
  Activity,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';
import { PredictionResult } from '@/types/prediction';
import { Button } from '@/components/ui/button';

interface ResultsDisplayProps {
  result: PredictionResult;
  onReset: () => void;
}

export function ResultsDisplay({ result, onReset }: ResultsDisplayProps) {
  const isHighRisk = result.prediction === 'high_risk';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main Result Card */}
      <div
        className={`medical-card p-6 md:p-8 border-2 ${
          isHighRisk ? 'border-destructive/50' : 'border-success/50'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center ${
                isHighRisk ? 'bg-destructive/10' : 'bg-success/10'
              }`}
            >
              {isHighRisk ? (
                <AlertTriangle className="w-8 h-8 text-destructive heartbeat" />
              ) : (
                <CheckCircle2 className="w-8 h-8 text-success" />
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {isHighRisk ? 'High Risk Detected' : 'Low Risk Detected'}
              </h2>
              <p className="text-muted-foreground">
                Model: {result.modelUsed}
              </p>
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

      {/* Risk Factors */}
      {result.riskFactors.length > 0 && (
        <div className="medical-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-warning" />
            <h3 className="text-lg font-semibold text-foreground">Identified Risk Factors</h3>
          </div>
          <ul className="space-y-2">
            {result.riskFactors.map((factor, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-foreground/80"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ChevronRight className="w-4 h-4 text-destructive flex-shrink-0 mt-1" />
                {factor}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Feature Importance Chart */}
      <div className="medical-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Feature Importance</h3>
        </div>
        <div className="space-y-3">
          {result.featureImportance.slice(0, 6).map((feature, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-foreground">{feature.feature}</span>
                <span className="text-muted-foreground">
                  {Math.round(feature.importance * 100)}%
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                  style={{
                    width: `${feature.importance * 100}%`,
                    animationDelay: `${index * 150}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="medical-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Recommendations</h3>
        </div>
        <ul className="space-y-2">
          {result.recommendations.map((rec, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-foreground/80"
            >
              <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-1" />
              {rec}
            </li>
          ))}
        </ul>
      </div>

      {/* Action Button */}
      <div className="flex justify-center">
        <Button onClick={onReset} variant="outline" size="lg">
          <Activity className="w-5 h-5" />
          Perform Another Analysis
        </Button>
      </div>
    </div>
  );
}
