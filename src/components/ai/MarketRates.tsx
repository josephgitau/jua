'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { updatePricingFromMarketRates } from '@/utils/solar-logic';
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Sun,
  Battery,
  Zap,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Loader2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Info,
} from 'lucide-react';

interface MarketRates {
  lastUpdated: string;
  currency: string;
  panels: {
    monocrystalline550W: {
      priceRange: { min: number; max: number };
      average: number;
      brand: string;
      warranty: string;
    };
  };
  batteries: {
    lithiumLiFePO4_5kWh: {
      priceRange: { min: number; max: number };
      average: number;
      brand: string;
      warranty: string;
    };
  };
  inverters: {
    hybrid5kW: {
      priceRange: { min: number; max: number };
      average: number;
      brand: string;
      warranty: string;
    };
  };
  electricityTariffs: {
    effectiveRate: {
      average: number;
      note: string;
    };
  };
  marketTrends: string[];
  recommendations: string[];
}

export function MarketRates() {
  const [rates, setRates] = useState<MarketRates | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [lastFetched, setLastFetched] = useState<Date | null>(null);

  const fetchRates = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/market-rates');
      const result = await response.json();

      if (result.success) {
        setRates(result.data);
        setLastFetched(new Date());
        // Update global pricing for calculations
        updatePricingFromMarketRates(result.data);
      } else {
        setError(result.error || 'Failed to fetch rates');
      }
    } catch (err: any) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  const [ratesApplied, setRatesApplied] = useState(false);

  // Auto-fetch rates on mount
  useEffect(() => {
    fetchRates();
  }, []);

  // Show applied indicator briefly
  useEffect(() => {
    if (rates && !ratesApplied) {
      setRatesApplied(true);
      const timer = setTimeout(() => setRatesApplied(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [rates]);

  const formatKES = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (!rates && !loading && !error) {
    return (
      <Card className="border-dashed border-2 border-solar-200 bg-gradient-to-br from-solar-50/50 to-white">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-solar-100 rounded-full mb-3">
              <TrendingUp className="h-6 w-6 text-solar-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Live Market Rates</h3>
            <p className="text-sm text-gray-500 mb-4">
              Get AI-powered current solar equipment prices in Kenya
            </p>
            <Button
              onClick={fetchRates}
              className="gap-2 bg-gradient-to-r from-solar-500 to-solar-600 hover:from-solar-600 hover:to-solar-700"
            >
              <Sparkles className="h-4 w-4" />
              Fetch Current Rates
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-solar-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-solar-500 to-solar-600 text-white pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                Kenya Solar Market Rates
                {ratesApplied && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-500 text-white text-xs rounded-full animate-pulse">
                    <CheckCircle className="h-3 w-3" />
                    Applied to Calculator
                  </span>
                )}
              </CardTitle>
              <CardDescription className="text-solar-100">
                {rates?.lastUpdated || 'AI-powered pricing data'} • Updates calculator costs automatically
              </CardDescription>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={fetchRates}
            disabled={loading}
            className="text-white hover:bg-white/20"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        {loading && !rates ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-solar-500 mb-3" />
            <p className="text-sm text-gray-500">Fetching latest market rates...</p>
          </div>
        ) : error ? (
          <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <div>
              <p className="font-medium text-red-700">Failed to load rates</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
            <Button variant="outline" size="sm" onClick={fetchRates} className="ml-auto">
              Retry
            </Button>
          </div>
        ) : rates ? (
          <div className="space-y-4">
            {/* Key Prices Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {/* Panel Price */}
              <div className="p-3 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-100">
                <div className="flex items-center gap-2 mb-1">
                  <Sun className="h-4 w-4 text-yellow-600" />
                  <span className="text-xs font-medium text-yellow-700">550W Panel</span>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  {formatKES(rates.panels.monocrystalline550W.average)}
                </p>
                <p className="text-xs text-gray-500">
                  {formatKES(rates.panels.monocrystalline550W.priceRange.min)} - {formatKES(rates.panels.monocrystalline550W.priceRange.max)}
                </p>
              </div>

              {/* Battery Price */}
              <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-100">
                <div className="flex items-center gap-2 mb-1">
                  <Battery className="h-4 w-4 text-green-600" />
                  <span className="text-xs font-medium text-green-700">5kWh LiFePO4</span>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  {formatKES(rates.batteries.lithiumLiFePO4_5kWh.average)}
                </p>
                <p className="text-xs text-gray-500">
                  {formatKES(rates.batteries.lithiumLiFePO4_5kWh.priceRange.min)} - {formatKES(rates.batteries.lithiumLiFePO4_5kWh.priceRange.max)}
                </p>
              </div>

              {/* Inverter Price */}
              <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-medium text-blue-700">5kW Hybrid</span>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  {formatKES(rates.inverters.hybrid5kW.average)}
                </p>
                <p className="text-xs text-gray-500">
                  {formatKES(rates.inverters.hybrid5kW.priceRange.min)} - {formatKES(rates.inverters.hybrid5kW.priceRange.max)}
                </p>
              </div>

              {/* KPLC Rate */}
              <div className="p-3 bg-gradient-to-br from-red-50 to-pink-50 rounded-lg border border-red-100">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="h-4 w-4 text-red-600" />
                  <span className="text-xs font-medium text-red-700">KPLC Rate</span>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  {rates.electricityTariffs.effectiveRate.average} KES
                </p>
                <p className="text-xs text-gray-500">per kWh (effective)</p>
              </div>
            </div>

            {/* Expandable Details */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <span className="text-sm font-medium text-gray-700">
                {expanded ? 'Hide' : 'Show'} Market Insights & Recommendations
              </span>
              {expanded ? (
                <ChevronUp className="h-4 w-4 text-gray-500" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-500" />
              )}
            </button>

            {expanded && (
              <div className="space-y-4 pt-2">
                {/* Market Trends */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-solar-500" />
                    Market Trends
                  </h4>
                  <ul className="space-y-2">
                    {rates.marketTrends.map((trend, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-solar-500 mt-1">•</span>
                        {trend}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Buying Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {rates.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-green-500 mt-1">✓</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Brands */}
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    Recommended Brands
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="font-medium text-blue-700">Panels</p>
                      <p className="text-blue-600">{rates.panels.monocrystalline550W.brand}</p>
                    </div>
                    <div>
                      <p className="font-medium text-blue-700">Batteries</p>
                      <p className="text-blue-600">{rates.batteries.lithiumLiFePO4_5kWh.brand}</p>
                    </div>
                    <div>
                      <p className="font-medium text-blue-700">Inverters</p>
                      <p className="text-blue-600">{rates.inverters.hybrid5kW.brand}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Last Updated */}
            {lastFetched && (
              <p className="text-xs text-gray-400 text-center pt-2">
                Rates fetched at {lastFetched.toLocaleTimeString()} • AI-generated estimates
              </p>
            )}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
