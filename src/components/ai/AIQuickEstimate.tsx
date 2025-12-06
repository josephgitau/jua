'use client';

import { useState } from 'react';
import { useAI, QuickEstimate } from '@/hooks/useAI';
import { useCalculatorStore } from '@/store/calculator-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Sparkles,
  Loader2,
  Zap,
  Sun,
  Battery,
  ArrowRight,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { formatKES } from '@/utils/solar-logic';

export function AIQuickEstimate() {
  const [description, setDescription] = useState('');
  const [estimate, setEstimate] = useState<QuickEstimate | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const { getQuickEstimate, loading, error } = useAI();
  const { location } = useCalculatorStore();

  const handleEstimate = async () => {
    if (!description.trim()) return;
    setLocalError(null);

    try {
      const result = await getQuickEstimate(
        description,
        location?.city || 'Nairobi',
        location?.peakSunHours || 5.5
      );
      
      // Validate the response has required fields
      if (!result || typeof result.dailyEnergy !== 'number') {
        throw new Error('Invalid response from AI. Please try again.');
      }
      
      setEstimate(result);
    } catch (err: any) {
      console.error('Quick estimate failed:', err);
      setLocalError(err?.message || 'Failed to get estimate. Please try again.');
    }
  };
  
  const displayError = localError || error;

  const presets = [
    { label: '2-bedroom apartment', value: 'Small 2-bedroom apartment with basic appliances: fridge, TV, lights, phone charging' },
    { label: '3-bedroom house', value: 'Medium 3-bedroom house with fridge, TV, washing machine, lights, fans, laptop' },
    { label: '4-bedroom home', value: 'Large 4-bedroom home with 2 fridges, AC, multiple TVs, washing machine, water heater' },
    { label: 'Small office', value: 'Small office with 5 computers, printer, lights, AC, water dispenser' },
    { label: 'Shop/Kiosk', value: 'Small retail shop with fridge, lights, TV, phone charging station, security lights' },
  ];

  const confidenceColors = {
    high: 'text-green-600 bg-green-50',
    medium: 'text-yellow-600 bg-yellow-50',
    low: 'text-red-600 bg-red-50',
  };

  if (!showForm && !estimate) {
    return (
      <button
        onClick={() => setShowForm(true)}
        className="w-full p-4 border-2 border-dashed border-primary-200 rounded-xl hover:border-primary-400 hover:bg-primary-50/50 transition-all group"
      >
        <div className="flex items-center justify-center gap-3">
          <div className="p-2 bg-gradient-to-br from-primary-100 to-solar-100 rounded-lg group-hover:scale-110 transition-transform">
            <Sparkles className="h-5 w-5 text-primary-600" />
          </div>
          <div className="text-left">
            <p className="font-medium text-gray-900">AI Quick Estimate</p>
            <p className="text-sm text-gray-500">Describe your needs, get instant sizing</p>
          </div>
          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
        </div>
      </button>
    );
  }

  return (
    <Card className="border-primary-200 bg-gradient-to-br from-primary-50/50 to-solar-50/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">AI Quick Estimate</CardTitle>
              <CardDescription>Describe your property for instant sizing</CardDescription>
            </div>
          </div>
          <button
            onClick={() => {
              setShowForm(false);
              setEstimate(null);
            }}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Close
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {!estimate ? (
          <>
            {/* Presets */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Quick select:</p>
              <div className="flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setDescription(preset.value)}
                    className={`px-3 py-1.5 text-xs rounded-full transition-all ${
                      description === preset.value
                        ? 'bg-primary-500 text-white'
                        : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-600'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Or describe your needs:</p>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="E.g., 3-bedroom house in Nairobi with fridge, TV, washing machine, and AC..."
                className="w-full p-3 border border-gray-200 rounded-lg text-sm resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows={3}
              />
            </div>

            {displayError && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{displayError}</span>
              </div>
            )}

            <Button
              onClick={handleEstimate}
              disabled={loading || !description.trim()}
              className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Get AI Estimate
                </>
              )}
            </Button>
          </>
        ) : (
          <>
            {/* Results */}
            <div className="space-y-4">
              {/* Confidence Badge */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">AI Confidence:</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${confidenceColors[estimate.confidence]}`}>
                  {estimate.confidence.charAt(0).toUpperCase() + estimate.confidence.slice(1)}
                </span>
              </div>

              {/* System Components */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-white rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="h-4 w-4 text-blue-500" />
                    <span className="text-xs text-gray-500">Daily Energy</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{estimate.dailyEnergy} kWh</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Sun className="h-4 w-4 text-solar-500" />
                    <span className="text-xs text-gray-500">Solar Panels</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{estimate.panels} × 550W</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Battery className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-gray-500">Batteries</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{estimate.batteries} × 5kWh</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="h-4 w-4 text-purple-500" />
                    <span className="text-xs text-gray-500">Inverter</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{estimate.inverterSize} kW</p>
                </div>
              </div>

              {/* Estimated Cost */}
              <div className="p-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg text-white">
                <p className="text-sm text-primary-100">Estimated Total Cost</p>
                <p className="text-2xl font-bold">{formatKES(estimate.estimatedCost)}</p>
              </div>

              {/* Explanation */}
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">{estimate.explanation}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setEstimate(null)}
                  className="flex-1"
                >
                  Try Again
                </Button>
                <Button
                  onClick={() => {
                    setShowForm(false);
                    setEstimate(null);
                  }}
                  className="flex-1 bg-primary-500 hover:bg-primary-600 gap-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  Use Calculator
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
