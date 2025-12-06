'use client';

import { useState } from 'react';
import { useCalculatorStore } from '@/store/calculator-store';
import { APPLIANCE_PRESETS, CATEGORY_LABELS, getCategories } from '@/data/appliances';
import { AISuggestions } from '@/components/ai';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plus,
  Trash2,
  Zap,
  ArrowRight,
  ArrowLeft,
  Lightbulb,
  Tv,
  UtensilsCrossed,
  Fan,
  Laptop,
  Droplets,
  Package,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { calculateApplianceDailyEnergy, formatNumber } from '@/utils/solar-logic';
import type { Appliance, ApplianceCategory, AppliancePreset } from '@/types';

const CATEGORY_ICON_MAP: Record<ApplianceCategory, React.ReactNode> = {
  lighting: <Lightbulb className="h-4 w-4" />,
  entertainment: <Tv className="h-4 w-4" />,
  kitchen: <UtensilsCrossed className="h-4 w-4" />,
  cooling: <Fan className="h-4 w-4" />,
  computing: <Laptop className="h-4 w-4" />,
  water: <Droplets className="h-4 w-4" />,
  other: <Package className="h-4 w-4" />,
};

export function AppliancesStep() {
  const { appliances, addAppliance, updateAppliance, removeAppliance, nextStep, prevStep } =
    useCalculatorStore();
  const [selectedCategory, setSelectedCategory] = useState<ApplianceCategory>('lighting');
  const [customAppliance, setCustomAppliance] = useState({
    name: '',
    wattage: 0,
    quantity: 1,
    hoursPerDay: 4,
  });
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleAddPreset = (preset: AppliancePreset) => {
    addAppliance({
      name: preset.name,
      wattage: preset.wattage,
      quantity: 1,
      hoursPerDay: 4,
      category: preset.category,
    });
  };

  const validateCustomAppliance = () => {
    const errors: Record<string, string> = {};
    
    if (!customAppliance.name.trim()) {
      errors.name = 'Name is required';
    }
    if (customAppliance.wattage <= 0) {
      errors.wattage = 'Wattage must be greater than 0';
    }
    if (customAppliance.wattage > 50000) {
      errors.wattage = 'Wattage seems too high (max 50kW)';
    }
    if (customAppliance.quantity < 1) {
      errors.quantity = 'Quantity must be at least 1';
    }
    if (customAppliance.quantity > 100) {
      errors.quantity = 'Quantity seems too high (max 100)';
    }
    if (customAppliance.hoursPerDay < 0.5) {
      errors.hoursPerDay = 'Hours must be at least 0.5';
    }
    if (customAppliance.hoursPerDay > 24) {
      errors.hoursPerDay = 'Hours cannot exceed 24';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddCustom = () => {
    if (validateCustomAppliance()) {
      addAppliance({
        name: customAppliance.name.trim(),
        wattage: customAppliance.wattage,
        quantity: customAppliance.quantity,
        hoursPerDay: customAppliance.hoursPerDay,
        category: 'other',
      });
      setCustomAppliance({ name: '', wattage: 0, quantity: 1, hoursPerDay: 4 });
      setValidationErrors({});
    }
  };

  const totalDailyEnergy = appliances.reduce(
    (sum, app) => sum + calculateApplianceDailyEnergy(app),
    0
  );
  const totalPeakPower = appliances.reduce(
    (sum, app) => sum + app.wattage * app.quantity,
    0
  );

  const filteredPresets = APPLIANCE_PRESETS.filter(
    (p) => p.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">What appliances will you power?</h2>
        <p className="text-gray-600 mt-2">
          Add the appliances you want to run on solar power
        </p>
      </div>

      {/* AI Suggestions */}
      <AISuggestions onAddAppliance={addAppliance} />

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left Column - Add Appliances */}
        <div className="space-y-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {getCategories().map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                  selectedCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {CATEGORY_ICON_MAP[category]}
                {CATEGORY_LABELS[category]}
              </button>
            ))}
          </div>

          {/* Preset Appliances */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Add</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {filteredPresets.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => handleAddPreset(preset)}
                    className="p-3 text-left rounded-lg border border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all"
                  >
                    <p className="font-medium text-gray-900 text-sm">{preset.name}</p>
                    <p className="text-xs text-gray-500">{preset.wattage}W</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Custom Appliance */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Add Custom Appliance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="custom-name">Appliance Name</Label>
                  <Input
                    id="custom-name"
                    placeholder="e.g., Water Heater"
                    value={customAppliance.name}
                    onChange={(e) => {
                      setCustomAppliance({ ...customAppliance, name: e.target.value });
                      if (validationErrors.name) setValidationErrors({ ...validationErrors, name: '' });
                    }}
                    className={validationErrors.name ? 'border-red-500' : ''}
                  />
                  {validationErrors.name && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.name}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="custom-wattage">Wattage (W)</Label>
                  <Input
                    id="custom-wattage"
                    type="number"
                    placeholder="e.g., 1500"
                    value={customAppliance.wattage || ''}
                    onChange={(e) => {
                      setCustomAppliance({
                        ...customAppliance,
                        wattage: parseInt(e.target.value) || 0,
                      });
                      if (validationErrors.wattage) setValidationErrors({ ...validationErrors, wattage: '' });
                    }}
                    className={validationErrors.wattage ? 'border-red-500' : ''}
                  />
                  {validationErrors.wattage && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.wattage}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="custom-hours">Hours/Day</Label>
                  <Input
                    id="custom-hours"
                    type="number"
                    min="0.5"
                    max="24"
                    step="0.5"
                    value={customAppliance.hoursPerDay}
                    onChange={(e) => {
                      setCustomAppliance({
                        ...customAppliance,
                        hoursPerDay: parseFloat(e.target.value) || 1,
                      });
                      if (validationErrors.hoursPerDay) setValidationErrors({ ...validationErrors, hoursPerDay: '' });
                    }}
                    className={validationErrors.hoursPerDay ? 'border-red-500' : ''}
                  />
                  {validationErrors.hoursPerDay && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.hoursPerDay}</p>
                  )}
                </div>
              </div>
              <Button onClick={handleAddCustom} className="w-full gap-2">
                <Plus className="h-4 w-4" />
                Add Appliance
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Added Appliances */}
        <div className="space-y-4">
          {/* Summary Card */}
          <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-primary-100 text-sm">Daily Energy</p>
                  <p className="text-2xl font-bold">{totalDailyEnergy.toFixed(2)} kWh</p>
                </div>
                <div>
                  <p className="text-primary-100 text-sm">Peak Power</p>
                  <p className="text-2xl font-bold">{formatNumber(totalPeakPower)} W</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Appliance List */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="h-5 w-5 text-solar-500" />
                Your Appliances ({appliances.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {appliances.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Zap className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p>No appliances added yet</p>
                  <p className="text-sm">Select from presets or add custom appliances</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {appliances.map((appliance) => (
                    <div
                      key={appliance.id}
                      className="p-3 rounded-lg border border-gray-200 bg-gray-50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{appliance.name}</p>
                          <p className="text-sm text-gray-500">
                            {appliance.wattage}W × {appliance.quantity} unit(s)
                          </p>
                        </div>
                        <button
                          onClick={() => removeAppliance(appliance.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-xs">Quantity</Label>
                          <Input
                            type="number"
                            min="1"
                            value={appliance.quantity}
                            onChange={(e) =>
                              updateAppliance(appliance.id, {
                                quantity: parseInt(e.target.value) || 1,
                              })
                            }
                            className="h-8 text-sm"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Hours/Day</Label>
                          <Input
                            type="number"
                            min="0.5"
                            max="24"
                            step="0.5"
                            value={appliance.hoursPerDay}
                            onChange={(e) =>
                              updateAppliance(appliance.id, {
                                hoursPerDay: parseFloat(e.target.value) || 1,
                              })
                            }
                            className="h-8 text-sm"
                          />
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-primary-600 font-medium">
                        {calculateApplianceDailyEnergy(appliance).toFixed(2)} kWh/day
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={prevStep} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={nextStep} disabled={appliances.length === 0} size="lg" className="gap-2">
          Continue to System Sizing
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
