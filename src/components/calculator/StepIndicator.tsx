'use client';

import { cn } from '@/lib/utils';
import { MapPin, Zap, Settings, BarChart3, Check, Sparkles } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  { id: 0, title: 'Location', subtitle: 'Where are you?', icon: MapPin, color: 'blue' },
  { id: 1, title: 'Appliances', subtitle: 'What to power?', icon: Zap, color: 'yellow' },
  { id: 2, title: 'System', subtitle: 'Customize', icon: Settings, color: 'purple' },
  { id: 3, title: 'Results', subtitle: 'Your solution', icon: BarChart3, color: 'green' },
];

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  const progress = ((currentStep) / (steps.length - 1)) * 100;

  return (
    <div className="w-full py-6">
      {/* Progress bar background */}
      <div className="relative mb-8">
        {/* Background track */}
        <div className="absolute top-5 left-0 right-0 h-1 bg-gray-100 rounded-full" />
        
        {/* Animated progress fill */}
        <div 
          className="absolute top-5 left-0 h-1 bg-gradient-to-r from-primary-500 via-solar-500 to-primary-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
        
        {/* Glowing dot at progress end */}
        {currentStep < steps.length - 1 && (
          <div 
            className="absolute top-5 w-3 h-3 -mt-1 bg-solar-400 rounded-full shadow-lg shadow-solar-400/50 animate-pulse transition-all duration-500"
            style={{ left: `calc(${progress}% - 6px)` }}
          />
        )}

        {/* Step indicators */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const Icon = step.icon;

            return (
              <div 
                key={step.id} 
                className="flex flex-col items-center"
                style={{ width: index === 0 || index === steps.length - 1 ? 'auto' : undefined }}
              >
                {/* Step circle */}
                <div className="relative">
                  {/* Glow effect for current step */}
                  {isCurrent && (
                    <div className="absolute inset-0 bg-primary-400 rounded-2xl blur-md opacity-40 animate-pulse" />
                  )}
                  
                  {/* Main circle */}
                  <div
                    className={cn(
                      'relative w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 transform',
                      isCompleted && 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30 scale-100',
                      isCurrent && 'bg-gradient-to-br from-primary-500 to-solar-500 text-white shadow-xl shadow-primary-500/40 scale-110 ring-4 ring-primary-100',
                      !isCompleted && !isCurrent && 'bg-gray-100 text-gray-400 scale-95'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5" strokeWidth={3} />
                    ) : isCurrent ? (
                      <div className="relative">
                        <Icon className="w-5 h-5" />
                        <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-solar-300 animate-pulse" />
                      </div>
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>

                  {/* Completion checkmark badge */}
                  {isCompleted && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center shadow-sm">
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                  )}
                </div>

                {/* Labels */}
                <div className="mt-3 text-center">
                  <p
                    className={cn(
                      'text-sm font-semibold transition-colors duration-300',
                      isCurrent && 'text-primary-600',
                      isCompleted && 'text-primary-600',
                      !isCompleted && !isCurrent && 'text-gray-400'
                    )}
                  >
                    {step.title}
                  </p>
                  <p
                    className={cn(
                      'text-xs mt-0.5 transition-colors duration-300 hidden sm:block',
                      isCurrent && 'text-gray-600',
                      isCompleted && 'text-gray-500',
                      !isCompleted && !isCurrent && 'text-gray-300'
                    )}
                  >
                    {step.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step counter pill */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-50 rounded-full border border-gray-100">
          <span className="text-xs text-gray-500">Step</span>
          <span className="text-sm font-bold text-primary-600">{currentStep + 1}</span>
          <span className="text-xs text-gray-400">of</span>
          <span className="text-sm font-medium text-gray-600">{steps.length}</span>
        </div>
      </div>
    </div>
  );
}
