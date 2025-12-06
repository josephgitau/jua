'use client';

import { useState } from 'react';
import { useAI, ApplianceSuggestion } from '@/hooks/useAI';
import { useCalculatorStore } from '@/store/calculator-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Sparkles,
  Loader2,
  Plus,
  Check,
  Lightbulb,
  Home,
  Building,
  Store,
  AlertCircle,
} from 'lucide-react';
import { generateId } from '@/utils/solar-logic';

interface AISuggestionsProps {
  onAddAppliance: (appliance: any) => void;
}

export function AISuggestions({ onAddAppliance }: AISuggestionsProps) {
  const [suggestions, setSuggestions] = useState<ApplianceSuggestion[]>([]);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const { suggestAppliances, loading, error } = useAI();
  const { location } = useCalculatorStore();

  const profiles = [
    { id: 'small-home', label: 'Small Home', icon: Home, description: '1-2 bedroom apartment' },
    { id: 'medium-home', label: 'Medium Home', icon: Home, description: '3-4 bedroom house' },
    { id: 'large-home', label: 'Large Home', icon: Building, description: '5+ bedroom mansion' },
    { id: 'small-office', label: 'Small Office', icon: Building, description: '5-10 employees' },
    { id: 'retail-shop', label: 'Retail Shop', icon: Store, description: 'Shop or kiosk' },
  ];

  const handleGetSuggestions = async (profile: string) => {
    setSelectedProfile(profile);
    setSuggestions([]);
    setAddedIds(new Set());

    try {
      const result = await suggestAppliances(profile, location?.city);
      if (Array.isArray(result)) {
        setSuggestions(result);
      }
    } catch (err) {
      console.error('Failed to get suggestions:', err);
    }
  };

  const handleAddSuggestion = (suggestion: ApplianceSuggestion, index: number) => {
    onAddAppliance({
      id: generateId(),
      name: suggestion.name,
      wattage: suggestion.wattage,
      quantity: suggestion.quantity,
      hoursPerDay: suggestion.hoursPerDay,
      category: suggestion.category as any,
    });
    setAddedIds((prev) => new Set(Array.from(prev).concat(index)));
  };

  const handleAddAll = () => {
    suggestions.forEach((suggestion, index) => {
      if (!addedIds.has(index)) {
        handleAddSuggestion(suggestion, index);
      }
    });
  };

  return (
    <Card className="border-solar-200 bg-gradient-to-br from-solar-50/50 to-white">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-br from-solar-400 to-solar-500 rounded-lg">
            <Lightbulb className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-base">AI Appliance Suggestions</CardTitle>
            <p className="text-xs text-gray-500">Get personalized recommendations</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestions.length === 0 ? (
          <>
            <p className="text-sm text-gray-600">Select your property type:</p>
            <div className="grid grid-cols-2 gap-2">
              {profiles.map((profile) => (
                <button
                  key={profile.id}
                  onClick={() => handleGetSuggestions(profile.description)}
                  disabled={loading}
                  className={`p-3 text-left border rounded-lg transition-all hover:border-solar-300 hover:bg-solar-50 ${
                    loading && selectedProfile === profile.description
                      ? 'border-solar-400 bg-solar-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <profile.icon className="h-4 w-4 text-solar-500" />
                    <span className="text-sm font-medium text-gray-900">{profile.label}</span>
                  </div>
                  <p className="text-xs text-gray-500">{profile.description}</p>
                </button>
              ))}
            </div>
            {loading && (
              <div className="flex items-center justify-center gap-2 py-4">
                <Loader2 className="h-5 w-5 animate-spin text-solar-500" />
                <span className="text-sm text-gray-600">AI is analyzing...</span>
              </div>
            )}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                <Sparkles className="h-4 w-4 inline mr-1 text-solar-500" />
                {suggestions.length} appliances suggested
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={handleAddAll}
                disabled={addedIds.size === suggestions.length}
                className="text-xs"
              >
                Add All
              </Button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                    addedIds.has(index)
                      ? 'bg-green-50 border-green-200'
                      : 'bg-white border-gray-100 hover:border-solar-200'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-gray-900 truncate">
                        {suggestion.name}
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                        {suggestion.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {suggestion.wattage}W × {suggestion.quantity} • {suggestion.hoursPerDay}h/day
                    </p>
                    <p className="text-xs text-solar-600 mt-0.5 italic">{suggestion.reason}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={addedIds.has(index) ? 'ghost' : 'outline'}
                    onClick={() => handleAddSuggestion(suggestion, index)}
                    disabled={addedIds.has(index)}
                    className="ml-2 shrink-0"
                  >
                    {addedIds.has(index) ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSuggestions([]);
                setSelectedProfile('');
              }}
              className="w-full text-sm"
            >
              Get Different Suggestions
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
