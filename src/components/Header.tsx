import { Heart, Activity, Shield, AlertTriangle } from 'lucide-react';

interface HeaderProps {
  activeTab: 'clinical' | 'image';
  onTabChange: (tab: 'clinical' | 'image') => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Heart className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-success flex items-center justify-center">
                <Activity className="w-2.5 h-2.5 text-success-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Heart Disease Detection System
              </h1>
              <p className="text-sm text-muted-foreground">
                AI-Powered Cardiac Risk Assessment
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex gap-2">
            <button
              onClick={() => onTabChange('clinical')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'clinical'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              <Activity className="w-4 h-4" />
              Clinical Data
            </button>
            <button
              onClick={() => onTabChange('image')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'image'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              <Shield className="w-4 h-4" />
              Image Analysis
            </button>
          </nav>
        </div>

        {/* Disclaimer Banner */}
        <div className="mt-4 flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning/20">
          <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground/80">
            <strong>Medical Disclaimer:</strong> This system is for educational and screening purposes only. 
            It is NOT a substitute for professional medical diagnosis. Always consult a qualified healthcare provider.
          </p>
        </div>
      </div>
    </header>
  );
}
