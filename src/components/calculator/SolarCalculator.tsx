'use client';

import { useCalculatorStore } from '@/store/calculator-store';
import { Card, CardContent } from '@/components/ui/card';
import { StepIndicator } from './StepIndicator';
import { LocationStep } from './LocationStep';
import { AppliancesStep } from './AppliancesStep';
import { SystemStep } from './SystemStep';
import { ResultsStep } from './ResultsStep';

export function SolarCalculator() {
  const { currentStep } = useCalculatorStore();

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <LocationStep />;
      case 1:
        return <AppliancesStep />;
      case 2:
        return <SystemStep />;
      case 3:
        return <ResultsStep />;
      default:
        return <LocationStep />;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Step Indicator */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <StepIndicator currentStep={currentStep} totalSteps={4} />
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent className="pt-6">
          {renderStep()}
        </CardContent>
      </Card>
    </div>
  );
}
