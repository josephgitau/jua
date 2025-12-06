import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

export async function GET(request: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    const prompt = `You are a solar energy market analyst for Kenya. Provide current estimated market rates for solar equipment in Kenya as of 2024.

Return ONLY valid JSON with this exact structure (all prices in KES):
{
  "lastUpdated": "December 2024",
  "currency": "KES",
  "exchangeRate": {
    "usdToKes": 153,
    "note": "Approximate rate"
  },
  "panels": {
    "monocrystalline550W": {
      "priceRange": { "min": 10000, "max": 15000 },
      "average": 12000,
      "brand": "Tier 1 (JA Solar, Longi, Canadian Solar)",
      "warranty": "25 years"
    },
    "monocrystalline450W": {
      "priceRange": { "min": 8000, "max": 12000 },
      "average": 9500,
      "brand": "Tier 1",
      "warranty": "25 years"
    }
  },
  "batteries": {
    "lithiumLiFePO4_5kWh": {
      "priceRange": { "min": 150000, "max": 220000 },
      "average": 180000,
      "brand": "Pylontech, Felicity, Must",
      "warranty": "10 years",
      "cycles": "6000+"
    },
    "lithiumLiFePO4_10kWh": {
      "priceRange": { "min": 280000, "max": 400000 },
      "average": 340000,
      "brand": "Pylontech, BYD",
      "warranty": "10 years"
    },
    "leadAcid200Ah": {
      "priceRange": { "min": 25000, "max": 40000 },
      "average": 32000,
      "brand": "Chloride Exide, Ritar",
      "warranty": "2 years"
    }
  },
  "inverters": {
    "hybrid5kW": {
      "priceRange": { "min": 65000, "max": 120000 },
      "average": 85000,
      "brand": "Growatt, Deye, Must, Felicity",
      "warranty": "5 years"
    },
    "hybrid8kW": {
      "priceRange": { "min": 100000, "max": 180000 },
      "average": 140000,
      "brand": "Growatt, Deye, SunSynk",
      "warranty": "5 years"
    },
    "hybrid10kW": {
      "priceRange": { "min": 150000, "max": 250000 },
      "average": 195000,
      "brand": "Growatt, Deye, Victron",
      "warranty": "5 years"
    }
  },
  "accessories": {
    "mpptController60A": {
      "priceRange": { "min": 15000, "max": 30000 },
      "average": 22000
    },
    "mountingStructurePerPanel": {
      "priceRange": { "min": 2000, "max": 5000 },
      "average": 3500
    },
    "cabling10m": {
      "priceRange": { "min": 3000, "max": 6000 },
      "average": 4500
    }
  },
  "installation": {
    "residentialPerKW": {
      "priceRange": { "min": 15000, "max": 25000 },
      "average": 20000,
      "note": "Includes labor and basic materials"
    },
    "commercialPerKW": {
      "priceRange": { "min": 12000, "max": 20000 },
      "average": 16000
    }
  },
  "electricityTariffs": {
    "kplcDomestic": {
      "tier1_0_100kWh": 10.90,
      "tier2_101_1500kWh": 15.80,
      "tier3_above_1500kWh": 20.57,
      "note": "Plus fuel cost, forex, inflation adjustments"
    },
    "effectiveRate": {
      "average": 35,
      "note": "Including all levies and taxes"
    }
  },
  "marketTrends": [
    "Panel prices dropped 15-20% in 2024 due to global oversupply",
    "Lithium battery prices stabilizing after 2023 increases",
    "Growing demand for hybrid inverters with battery support",
    "EPRA licensing requirements increasing installer quality"
  ],
  "recommendations": [
    "Buy Tier 1 panels for better long-term performance",
    "LiFePO4 batteries offer best value despite higher upfront cost",
    "Hybrid inverters recommended for future battery expansion",
    "Get quotes from at least 3 EPRA-licensed installers"
  ]
}

Ensure all prices reflect realistic current Kenya market rates. Be accurate.`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    // Parse JSON response
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return NextResponse.json({ 
          success: true, 
          data: parsed,
          cached: false,
          fetchedAt: new Date().toISOString()
        });
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
    }

    return NextResponse.json({ 
      success: false, 
      error: 'Failed to parse market rates' 
    }, { status: 500 });

  } catch (error: any) {
    console.error('Market rates API error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch market rates' },
      { status: 500 }
    );
  }
}
