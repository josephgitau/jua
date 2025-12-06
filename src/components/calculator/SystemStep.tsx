'use client';

import { useCalculatorStore } from '@/store/calculator-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  ArrowRight,
  ArrowLeft,
  Settings,
  Battery,
  Sun,
  Zap,
  Info,
} from 'lucide-react';
import {
  calculateEnergyProfile,
  calculateSystemSizing,
  formatNumber,
} from '@/utils/solar-logic';

export function SystemStep() {
  const {
    appliances,
    location,
    sizingParams,
    updateSizingParams,
    calculate,
    prevStep,
    isCalculating,
  } = useCalculatorStore();

  const energyProfile = calculateEnergyProfile(appliances);
  const systemSizing = calculateSystemSizing(
    energyProfile,
    location?.peakSunHours || 5.5,
    sizingParams
  );

  const handleCalculate = () => {
    calculate();
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">System Configuration</h2>
        <p className="text-gray-600 mt-2">
          Review your energy needs and customize system parameters
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left Column - Energy Summary & Parameters */}
        <div className="space-y-4">
          {/* Energy Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="h-5 w-5 text-solar-500" />
                Energy Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Daily Energy</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {energyProfile.totalDailyEnergyKWh} kWh
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Peak Power</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {energyProfile.peakPowerLoadKW} kW
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Monthly Energy</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {energyProfile.monthlyEnergyKWh} kWh
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Annual Energy</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(energyProfile.annualEnergyKWh)} kWh
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Parameters */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-500" />
                Advanced Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="safety-margin" className="text-sm">
                    Safety Margin
                  </Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      id="safety-margin"
                      type="number"
                      min="1"
                      max="2"
                      step="0.05"
                      value={sizingParams.safetyMargin}
                      onChange={(e) =>
                        updateSizingParams({
                          safetyMargin: parseFloat(e.target.value) || 1.25,
                        })
                      }
                      className="h-9"
                    />
                    <span className="text-sm text-gray-500">×</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Inverter oversizing factor
                  </p>
                </div>
                <div>
                  <Label htmlFor="autonomy" className="text-sm">
                    Days of Autonomy
                  </Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      id="autonomy"
                      type="number"
                      min="0.5"
                      max="3"
                      step="0.5"
                      value={sizingParams.daysOfAutonomy}
                      onChange={(e) =>
                        updateSizingParams({
                          daysOfAutonomy: parseFloat(e.target.value) || 1,
                        })
                      }
                      className="h-9"
                    />
                    <span className="text-sm text-gray-500">days</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Backup without sun
                  </p>
                </div>
                <div>
                  <Label htmlFor="dod" className="text-sm">
                    Depth of Discharge
                  </Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      id="dod"
                      type="number"
                      min="0.5"
                      max="1"
                      step="0.05"
                      value={sizingParams.depthOfDischarge}
                      onChange={(e) =>
                        updateSizingParams({
                          depthOfDischarge: parseFloat(e.target.value) || 0.9,
                        })
                      }
                      className="h-9"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Battery DoD (0.9 for Lithium)
                  </p>
                </div>
                <div>
                  <Label htmlFor="efficiency" className="text-sm">
                    System Efficiency
                  </Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      id="efficiency"
                      type="number"
                      min="0.5"
                      max="1"
                      step="0.05"
                      value={sizingParams.efficiencyFactor}
                      onChange={(e) =>
                        updateSizingParams({
                          efficiencyFactor: parseFloat(e.target.value) || 0.75,
                        })
                      }
                      className="h-9"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Overall system efficiency
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - System Sizing Preview */}
        <div className="space-y-4">
          <Card className="border-primary-200 bg-gradient-to-br from-primary-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Recommended System</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Solar Panels */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-primary-100">
                <div className="p-3 bg-solar-100 rounded-full">
                  <Sun className="h-6 w-6 text-solar-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Solar Panels</p>
                  <p className="text-xl font-bold text-gray-900">
                    {systemSizing.panelCount} × 550W Panels
                  </p>
                  <p className="text-sm text-primary-600">
                    {systemSizing.solarArrayKW} kW total capacity
                  </p>
                </div>
              </div>

              {/* Battery Bank */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-primary-100">
                <div className="p-3 bg-green-100 rounded-full">
                  <Battery className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Battery Bank</p>
                  <p className="text-xl font-bold text-gray-900">
                    {systemSizing.batteryCount} × 5kWh Batteries
                  </p>
                  <p className="text-sm text-primary-600">
                    {systemSizing.batteryCapacityKWh} kWh required capacity
                  </p>
                </div>
              </div>

              {/* Inverter */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-primary-100">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Zap className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Hybrid Inverter</p>
                  <p className="text-xl font-bold text-gray-900">
                    {Math.ceil(systemSizing.inverterSizeKW / 5) * 5} kW
                  </p>
                  <p className="text-sm text-primary-600">
                    {systemSizing.inverterSizeKW} kW minimum required
                  </p>
                </div>
              </div>

              {/* Info Note */}
              <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
                <Info className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-700">
                  This is an estimate based on your inputs. Actual requirements may
                  vary based on site conditions and equipment specifications.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Location Info */}
          {location && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Sun className="h-5 w-5 text-solar-500" />
                  <div>
                    <p className="text-sm text-gray-600">Peak Sun Hours in {location.city}</p>
                    <p className="font-bold text-gray-900">{location.peakSunHours} hours/day</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={prevStep} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={handleCalculate}
          disabled={isCalculating}
          size="lg"
          className="gap-2 bg-primary-600 hover:bg-primary-700"
        >
          {isCalculating ? 'Calculating...' : 'Calculate & View Results'}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
