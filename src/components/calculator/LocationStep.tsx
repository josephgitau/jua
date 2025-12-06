'use client';

import { useState } from 'react';
import { useCalculatorStore } from '@/store/calculator-store';
import { KENYAN_CITIES, searchCities } from '@/data/locations';
import { AIQuickEstimate } from '@/components/ai';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MapPin, 
  Search, 
  Sun, 
  ArrowRight, 
  Sparkles, 
  Navigation, 
  CheckCircle2,
  Globe,
  Zap,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { KenyanCity } from '@/types';

export function LocationStep() {
  const { location, setLocation, nextStep } = useCalculatorStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<KenyanCity[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length >= 2) {
      const results = searchCities(query);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  const handleSelectCity = (city: KenyanCity) => {
    setLocation({
      city: city.name,
      county: city.county,
      latitude: city.latitude,
      longitude: city.longitude,
      peakSunHours: city.peakSunHours,
    });
    setSearchQuery(city.name);
    setShowResults(false);
  };

  const popularCities = KENYAN_CITIES.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Header with illustration */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-100 to-solar-100 rounded-2xl mb-4 shadow-lg shadow-primary-500/10">
          <MapPin className="h-8 w-8 text-primary-600" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
          Where is your property?
        </h2>
        <p className="text-gray-500 mt-2 max-w-md mx-auto">
          Your location determines solar potential. Kenya enjoys 5-6 peak sun hours daily!
        </p>
      </div>

      {/* AI Quick Estimate - Highlighted */}
      <div className="relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 via-solar-500/20 to-primary-500/20 rounded-2xl blur-lg" />
        <div className="relative">
          <AIQuickEstimate />
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <span className="text-sm text-gray-400 font-medium">or select manually</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </div>

      {/* Search Input - Enhanced */}
      <div className="relative">
        <div 
          className={cn(
            "relative rounded-2xl transition-all duration-300",
            isSearchFocused && "ring-4 ring-primary-100"
          )}
        >
          <div className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-primary-50 rounded-xl">
            <Search className="h-5 w-5 text-primary-500" />
          </div>
          <Input
            id="location-search"
            type="text"
            placeholder="Search for your city or town..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            className="pl-16 pr-4 py-6 text-lg rounded-2xl border-2 border-gray-100 bg-gray-50/50 focus:bg-white focus:border-primary-200 transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => { setSearchQuery(''); setShowResults(false); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <span className="text-gray-400 text-sm">Clear</span>
            </button>
          )}
        </div>

        {/* Search Results Dropdown - Enhanced */}
        {showResults && searchResults.length > 0 && (
          <div className="absolute z-20 w-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-2xl shadow-gray-200/50 max-h-72 overflow-auto">
            <div className="p-2">
              {searchResults.map((city, index) => (
                <button
                  key={`${city.name}-${city.county}`}
                  onClick={() => handleSelectCity(city)}
                  className={cn(
                    "w-full p-3 text-left rounded-xl flex items-center gap-3 transition-all",
                    "hover:bg-gradient-to-r hover:from-primary-50 hover:to-solar-50",
                    index !== searchResults.length - 1 && "mb-1"
                  )}
                >
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <MapPin className="h-4 w-4 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{city.name}</p>
                    <p className="text-sm text-gray-500">{city.county} County</p>
                  </div>
                  <div className="flex items-center gap-1 text-solar-600 bg-solar-50 px-2 py-1 rounded-lg">
                    <Sun className="h-3 w-3" />
                    <span className="text-xs font-medium">{city.peakSunHours}h</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Popular Cities - Card Grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Globe className="h-4 w-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">Popular Kenyan Cities</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {popularCities.map((city) => {
            const isSelected = location?.city === city.name;
            return (
              <button
                key={city.name}
                onClick={() => handleSelectCity(city)}
                className={cn(
                  'group relative p-4 rounded-2xl text-left transition-all duration-300 overflow-hidden',
                  isSelected
                    ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30 scale-[1.02]'
                    : 'bg-white border-2 border-gray-100 hover:border-primary-200 hover:shadow-lg hover:shadow-gray-100'
                )}
              >
                {/* Background decoration */}
                {!isSelected && (
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-2">
                    <div className={cn(
                      "p-2 rounded-xl transition-colors",
                      isSelected ? "bg-white/20" : "bg-primary-50 group-hover:bg-primary-100"
                    )}>
                      <MapPin className={cn("h-4 w-4", isSelected ? "text-white" : "text-primary-500")} />
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <p className={cn(
                    "font-semibold text-base",
                    isSelected ? "text-white" : "text-gray-900"
                  )}>
                    {city.name}
                  </p>
                  <p className={cn(
                    "text-xs mt-0.5",
                    isSelected ? "text-primary-100" : "text-gray-500"
                  )}>
                    {city.county} County
                  </p>
                  <div className={cn(
                    "flex items-center gap-1 mt-2 text-xs",
                    isSelected ? "text-solar-200" : "text-solar-600"
                  )}>
                    <Sun className="h-3 w-3" />
                    <span className="font-medium">{city.peakSunHours} sun hours/day</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Location Card - Enhanced */}
      {location && (
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-solar-500 to-primary-500 rounded-3xl blur opacity-20" />
          <div className="relative bg-white rounded-2xl border border-primary-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <Navigation className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-primary-100 text-sm">Selected Location</p>
                    <p className="text-white font-bold text-lg">{location.city}, {location.county}</p>
                  </div>
                </div>
                <CheckCircle2 className="h-8 w-8 text-white/80" />
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-solar-50 to-yellow-50 rounded-xl">
                  <Sun className="h-6 w-6 text-solar-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{location.peakSunHours}</p>
                  <p className="text-xs text-gray-500">Peak Sun Hours</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-primary-50 to-green-50 rounded-xl">
                  <Zap className="h-6 w-6 text-primary-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">High</p>
                  <p className="text-xs text-gray-500">Solar Potential</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                  <TrendingUp className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">4-6</p>
                  <p className="text-xs text-gray-500">Years Payback</p>
                </div>
              </div>
              
              {/* Coordinates */}
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                <span>Lat: {location.latitude.toFixed(4)}°</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span>Long: {location.longitude.toFixed(4)}°</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Continue Button - Enhanced */}
      <div className="flex justify-end pt-4">
        <Button
          onClick={nextStep}
          disabled={!location}
          size="lg"
          className={cn(
            "gap-3 px-8 py-6 text-base font-semibold rounded-2xl transition-all duration-300",
            location 
              ? "bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:scale-[1.02]"
              : "bg-gray-100 text-gray-400"
          )}
        >
          <span>Continue to Appliances</span>
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
