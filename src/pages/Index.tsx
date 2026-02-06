import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { ClinicalForm } from '@/components/ClinicalForm';
import { ImageUpload } from '@/components/ImageUpload';
import { ResultsDisplay } from '@/components/ResultsDisplay';
import { ImageResultsDisplay } from '@/components/ImageResultsDisplay';
import {
  PredictionFormData,
  PredictionResult,
  ImagePredictionResult,
} from '@/types/prediction';
import { predictHeartDisease, predictFromImage } from '@/services/predictionService';
import { toast } from 'sonner';
import heroImage from '@/assets/hero-heart.jpg';

const Index = () => {
  const [activeTab, setActiveTab] = useState<'clinical' | 'image'>('clinical');
  const [isLoading, setIsLoading] = useState(false);
  const [clinicalResult, setClinicalResult] = useState<PredictionResult | null>(null);
  const [imageResult, setImageResult] = useState<ImagePredictionResult | null>(null);

  const handleClinicalSubmit = async (data: PredictionFormData) => {
    setIsLoading(true);
    setClinicalResult(null);
    
    try {
      const result = await predictHeartDisease(data);
      setClinicalResult(result);
      
      if (result.prediction === 'high_risk') {
        toast.warning('High risk indicators detected. Please consult a healthcare professional.');
      } else {
        toast.success('Analysis complete. Low risk indicators detected.');
      }
    } catch (error) {
      toast.error('Failed to process prediction. Please try again.');
      console.error('Prediction error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    setIsLoading(true);
    setImageResult(null);
    
    try {
      const result = await predictFromImage(file);
      setImageResult(result);
      
      if (result.riskCategory === 'high_risk') {
        toast.warning('Potential abnormalities detected. Please consult a cardiologist.');
      } else if (result.riskCategory === 'moderate_risk') {
        toast.info('Some findings require attention. Review the analysis below.');
      } else {
        toast.success('Image analysis complete. No significant abnormalities detected.');
      }
    } catch (error) {
      toast.error('Failed to analyze image. Please try again.');
      console.error('Image analysis error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetClinical = () => {
    setClinicalResult(null);
  };

  const handleResetImage = () => {
    setImageResult(null);
  };

  return (
    <div className="min-h-screen bg-hero-gradient">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Hero Section */}
      <section className="relative py-8 md:py-12 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Hero Text */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                AI-Powered{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Heart Disease
                </span>{' '}
                Detection
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Leverage machine learning and deep learning to assess cardiac health risks 
                using clinical data and medical imaging analysis.
              </p>
            </div>

            {/* Hero Image */}
            <div className="flex-1 max-w-md lg:max-w-lg">
              <img
                src={heroImage}
                alt="Heart with ECG line"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div>
            {activeTab === 'clinical' ? (
              <ClinicalForm onSubmit={handleClinicalSubmit} isLoading={isLoading} />
            ) : (
              <ImageUpload onUpload={handleImageUpload} isLoading={isLoading} />
            )}
          </div>

          {/* Results Section */}
          <div>
            {activeTab === 'clinical' ? (
              clinicalResult ? (
                <ResultsDisplay result={clinicalResult} onReset={handleResetClinical} />
              ) : (
                <div className="medical-card p-8 flex flex-col items-center justify-center min-h-[400px] text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <svg
                      className="w-10 h-10 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Ready for Analysis
                  </h3>
                  <p className="text-muted-foreground max-w-sm">
                    Fill in the clinical data form on the left to receive your 
                    AI-powered heart disease risk assessment.
                  </p>
                </div>
              )
            ) : imageResult ? (
              <ImageResultsDisplay result={imageResult} onReset={handleResetImage} />
            ) : (
              <div className="medical-card p-8 flex flex-col items-center justify-center min-h-[400px] text-center">
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <svg
                    className="w-10 h-10 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Upload Medical Image
                </h3>
                <p className="text-muted-foreground max-w-sm">
                  Upload an ECG, X-ray, or heart scan image on the left for 
                  AI-powered analysis and abnormality detection.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Info Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Clinical Data Analysis',
              description: 'Uses machine learning models (Random Forest, SVM, Logistic Regression) trained on the UCI Heart Disease dataset.',
              icon: '📊',
            },
            {
              title: 'Image Analysis',
              description: 'Deep learning CNN analyzes ECG strips, X-rays, and scans to detect patterns indicative of heart conditions.',
              icon: '🔬',
            },
            {
              title: 'Comprehensive Assessment',
              description: 'Get risk scores, feature importance, identified risk factors, and personalized recommendations.',
              icon: '📋',
            },
          ].map((card, index) => (
            <div key={index} className="medical-card p-6">
              <div className="text-4xl mb-3">{card.icon}</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{card.title}</h3>
              <p className="text-sm text-muted-foreground">{card.description}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Heart Disease Detection System - Final Year Project © 2024
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            For educational and research purposes only. Not for clinical use.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
