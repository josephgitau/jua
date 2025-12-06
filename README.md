# JuaPower - Smart Solar Calculator for Kenya

A modern web platform to help Kenyan users calculate their off-grid solar requirements and connect with certified installers. **Now powered by Google Gemini AI!**

## Features

- **Smart Solar Calculator** - Multi-step wizard to calculate solar system requirements
- **Location-Based Sizing** - Uses Peak Sun Hours data for accurate calculations
- **Appliance Load Profiler** - Add common Kenyan appliances with preset wattages
- **Financial Analysis** - Compare KPLC grid costs vs solar investment
- **Installer Directory** - Connect with certified solar installers across Kenya

### AI-Powered Features (Gemini)

- **AI Quick Estimate** - Describe your property and get instant system sizing
- **Smart Appliance Suggestions** - AI recommends appliances based on your property type
- **AI Chat Assistant** - Ask questions about solar energy in Kenya
- **System Optimization** - Get AI-powered tips to optimize your solar setup

## Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS + Shadcn UI
- **State Management:** Zustand
- **Charts:** Recharts
- **Icons:** Lucide React
- **AI:** Google Gemini 1.5 Flash

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Add your Gemini API key to .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Environment Variables

Create a `.env.local` file with:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page with calculator
│   └── globals.css        # Global styles
├── components/
│   ├── calculator/        # Calculator step components
│   │   ├── LocationStep.tsx
│   │   ├── AppliancesStep.tsx
│   │   ├── SystemStep.tsx
│   │   ├── ResultsStep.tsx
│   │   └── CostComparisonChart.tsx
│   └── ui/                # Shadcn UI components
├── data/
│   ├── appliances.ts      # Kenyan appliance presets
│   ├── locations.ts       # Kenyan cities with PSH data
│   └── installers.ts      # Mock installer database
├── store/
│   └── calculator-store.ts # Zustand state management
├── types/
│   └── index.ts           # TypeScript interfaces
└── utils/
    └── solar-logic.ts     # Solar calculation functions
```

## Solar Calculation Logic

### Energy Calculations
- **Daily Energy (kWh)** = Σ(Wattage × Quantity × Hours/Day) / 1000
- **Peak Power (kW)** = Σ(Wattage × Quantity) / 1000

### System Sizing
- **Inverter Size** = Peak Load × 1.25 (25% safety margin)
- **Battery Capacity** = (Daily Energy × Days of Autonomy) / DoD
- **Solar Array** = Daily Energy / (Peak Sun Hours × 0.75 efficiency)

### Financial Analysis
- **KPLC Tariff:** 35 KES/kWh (baseline)
- **Panel Cost:** ~12,000 KES per 550W panel
- **Battery Cost:** ~180,000 KES per 5kWh LiFePO4
- **Inverter Cost:** ~80,000 KES per 5kW hybrid

## Default Parameters

| Parameter | Value | Description |
|-----------|-------|-------------|
| Peak Sun Hours | 5.5 hrs | Kenya average |
| Safety Margin | 1.25× | Inverter oversizing |
| Days of Autonomy | 1.0 | Backup without sun |
| Depth of Discharge | 90% | Lithium battery DoD |
| System Efficiency | 75% | Overall system losses |

## Future Enhancements

- [ ] NASA POWER API integration for precise PSH data
- [ ] Supabase database for user leads
- [ ] Leaflet map for location selection
- [ ] PDF report generation
- [ ] Installer quote requests
- [ ] User authentication

## License

MIT License - Built for the Kenyan solar market.
