'use client';

import { useState, useEffect, useCallback } from 'react';

export interface MarketRates {
  lastUpdated: string;
  currency: string;
  exchangeRate: {
    usdToKes: number;
    note: string;
  };
  panels: {
    monocrystalline550W: {
      priceRange: { min: number; max: number };
      average: number;
      brand: string;
      warranty: string;
    };
    monocrystalline450W: {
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
      cycles?: string;
    };
    lithiumLiFePO4_10kWh: {
      priceRange: { min: number; max: number };
      average: number;
      brand: string;
      warranty: string;
    };
    leadAcid200Ah: {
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
    hybrid8kW: {
      priceRange: { min: number; max: number };
      average: number;
      brand: string;
      warranty: string;
    };
    hybrid10kW: {
      priceRange: { min: number; max: number };
      average: number;
      brand: string;
      warranty: string;
    };
  };
  accessories: {
    mpptController60A: {
      priceRange: { min: number; max: number };
      average: number;
    };
    mountingStructurePerPanel: {
      priceRange: { min: number; max: number };
      average: number;
    };
    cabling10m: {
      priceRange: { min: number; max: number };
      average: number;
    };
  };
  installation: {
    residentialPerKW: {
      priceRange: { min: number; max: number };
      average: number;
      note: string;
    };
    commercialPerKW: {
      priceRange: { min: number; max: number };
      average: number;
    };
  };
  electricityTariffs: {
    kplcDomestic: {
      tier1_0_100kWh: number;
      tier2_101_1500kWh: number;
      tier3_above_1500kWh: number;
      note: string;
    };
    effectiveRate: {
      average: number;
      note: string;
    };
  };
  marketTrends: string[];
  recommendations: string[];
}

// Default fallback rates (used when API fails)
export const DEFAULT_MARKET_RATES: MarketRates = {
  lastUpdated: "Default rates",
  currency: "KES",
  exchangeRate: { usdToKes: 153, note: "Approximate rate" },
  panels: {
    monocrystalline550W: {
      priceRange: { min: 10000, max: 15000 },
      average: 12000,
      brand: "Tier 1 (JA Solar, Longi)",
      warranty: "25 years"
    },
    monocrystalline450W: {
      priceRange: { min: 8000, max: 12000 },
      average: 9500,
      brand: "Tier 1",
      warranty: "25 years"
    }
  },
  batteries: {
    lithiumLiFePO4_5kWh: {
      priceRange: { min: 150000, max: 220000 },
      average: 180000,
      brand: "Pylontech, Felicity",
      warranty: "10 years",
      cycles: "6000+"
    },
    lithiumLiFePO4_10kWh: {
      priceRange: { min: 280000, max: 400000 },
      average: 340000,
      brand: "Pylontech, BYD",
      warranty: "10 years"
    },
    leadAcid200Ah: {
      priceRange: { min: 25000, max: 40000 },
      average: 32000,
      brand: "Chloride Exide",
      warranty: "2 years"
    }
  },
  inverters: {
    hybrid5kW: {
      priceRange: { min: 65000, max: 120000 },
      average: 85000,
      brand: "Growatt, Deye, Must",
      warranty: "5 years"
    },
    hybrid8kW: {
      priceRange: { min: 100000, max: 180000 },
      average: 140000,
      brand: "Growatt, Deye",
      warranty: "5 years"
    },
    hybrid10kW: {
      priceRange: { min: 150000, max: 250000 },
      average: 195000,
      brand: "Growatt, Deye, Victron",
      warranty: "5 years"
    }
  },
  accessories: {
    mpptController60A: { priceRange: { min: 15000, max: 30000 }, average: 22000 },
    mountingStructurePerPanel: { priceRange: { min: 2000, max: 5000 }, average: 3500 },
    cabling10m: { priceRange: { min: 3000, max: 6000 }, average: 4500 }
  },
  installation: {
    residentialPerKW: {
      priceRange: { min: 15000, max: 25000 },
      average: 20000,
      note: "Includes labor and basic materials"
    },
    commercialPerKW: {
      priceRange: { min: 12000, max: 20000 },
      average: 16000
    }
  },
  electricityTariffs: {
    kplcDomestic: {
      tier1_0_100kWh: 10.90,
      tier2_101_1500kWh: 15.80,
      tier3_above_1500kWh: 20.57,
      note: "Plus fuel cost, forex, inflation adjustments"
    },
    effectiveRate: {
      average: 35,
      note: "Including all levies and taxes"
    }
  },
  marketTrends: [
    "Panel prices dropped 15-20% in 2024",
    "Lithium battery prices stabilizing",
    "Growing demand for hybrid inverters"
  ],
  recommendations: [
    "Buy Tier 1 panels for better performance",
    "LiFePO4 batteries offer best value",
    "Get quotes from EPRA-licensed installers"
  ]
};

interface UseMarketRatesReturn {
  rates: MarketRates;
  loading: boolean;
  error: string | null;
  lastFetched: Date | null;
  fetchRates: () => Promise<void>;
  isUsingDefaults: boolean;
}

// Cache for rates
let cachedRates: MarketRates | null = null;
let cacheTimestamp: Date | null = null;
const CACHE_DURATION_MS = 30 * 60 * 1000; // 30 minutes

export function useMarketRates(): UseMarketRatesReturn {
  const [rates, setRates] = useState<MarketRates>(cachedRates || DEFAULT_MARKET_RATES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFetched, setLastFetched] = useState<Date | null>(cacheTimestamp);
  const [isUsingDefaults, setIsUsingDefaults] = useState(!cachedRates);

  const fetchRates = useCallback(async () => {
    // Check cache first
    if (cachedRates && cacheTimestamp) {
      const cacheAge = Date.now() - cacheTimestamp.getTime();
      if (cacheAge < CACHE_DURATION_MS) {
        setRates(cachedRates);
        setLastFetched(cacheTimestamp);
        setIsUsingDefaults(false);
        return;
      }
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/market-rates');
      const result = await response.json();

      if (result.success && result.data) {
        cachedRates = result.data;
        cacheTimestamp = new Date();
        setRates(result.data);
        setLastFetched(cacheTimestamp);
        setIsUsingDefaults(false);
      } else {
        throw new Error(result.error || 'Failed to fetch rates');
      }
    } catch (err: any) {
      console.error('Failed to fetch market rates:', err);
      setError(err.message);
      // Keep using default or cached rates
      if (!cachedRates) {
        setRates(DEFAULT_MARKET_RATES);
        setIsUsingDefaults(true);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    rates,
    loading,
    error,
    lastFetched,
    fetchRates,
    isUsingDefaults,
  };
}

// Helper function to get pricing from rates
export function getPricingFromRates(rates: MarketRates) {
  return {
    panelPrice550W: rates.panels.monocrystalline550W.average,
    panelPricePerWatt: rates.panels.monocrystalline550W.average / 550,
    battery5kWhPrice: rates.batteries.lithiumLiFePO4_5kWh.average,
    batteryPricePerKWh: rates.batteries.lithiumLiFePO4_5kWh.average / 5,
    inverter5kWPrice: rates.inverters.hybrid5kW.average,
    inverterPricePerKW: rates.inverters.hybrid5kW.average / 5,
    installationPerKW: rates.installation.residentialPerKW.average,
    kplcRatePerKWh: rates.electricityTariffs.effectiveRate.average,
    mountingPerPanel: rates.accessories.mountingStructurePerPanel.average,
  };
}
