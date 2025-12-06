'use client';

import { useCalculatorStore } from '@/store/calculator-store';
import { getRecommendedInstallers } from '@/data/installers';
import { MarketRates } from '@/components/ai';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Sun,
  Battery,
  Zap,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Star,
  RefreshCw,
  Download,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { formatKES, formatNumber } from '@/utils/solar-logic';
import { CostComparisonChart } from './CostComparisonChart';

export function ResultsStep() {
  const { result, resetCalculator } = useCalculatorStore();

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No results available. Please complete the calculator.</p>
        <Button onClick={resetCalculator} className="mt-4">
          Start Over
        </Button>
      </div>
    );
  }

  const { location, energyProfile, systemSizing, financialAnalysis, recommendations, costComparison } = result;
  const installers = getRecommendedInstallers(location.county, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full mb-4">
          <CheckCircle className="h-5 w-5" />
          <span className="font-medium">Your Solar System is Ready!</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900">
          Recommended Solar System for {location.city}
        </h2>
        <p className="text-gray-600 mt-2">
          Based on your {energyProfile.totalDailyEnergyKWh} kWh daily energy consumption
        </p>
      </div>

      {/* System Components */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Solar Panels */}
        <Card className="border-solar-200 bg-gradient-to-br from-solar-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-solar-100 rounded-full">
                <Sun className="h-8 w-8 text-solar-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Solar Panels</p>
                <p className="text-3xl font-bold text-gray-900">{systemSizing.panelCount}</p>
                <p className="text-sm text-solar-600">550W Monocrystalline</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-solar-100">
              <p className="text-sm text-gray-600">Total Array</p>
              <p className="font-semibold text-gray-900">{systemSizing.solarArrayKW} kW</p>
            </div>
          </CardContent>
        </Card>

        {/* Batteries */}
        <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-full">
                <Battery className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Battery Bank</p>
                <p className="text-3xl font-bold text-gray-900">{systemSizing.batteryCount}</p>
                <p className="text-sm text-green-600">5kWh LiFePO4</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-green-100">
              <p className="text-sm text-gray-600">Total Storage</p>
              <p className="font-semibold text-gray-900">{systemSizing.batteryCount * 5} kWh</p>
            </div>
          </CardContent>
        </Card>

        {/* Inverter */}
        <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Hybrid Inverter</p>
                <p className="text-3xl font-bold text-gray-900">
                  {Math.ceil(systemSizing.inverterSizeKW / 5) * 5}
                </p>
                <p className="text-sm text-blue-600">kW Capacity</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-blue-100">
              <p className="text-sm text-gray-600">System Voltage</p>
              <p className="font-semibold text-gray-900">{systemSizing.systemVoltage}V DC</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Analysis */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Cost Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary-500" />
              Financial Analysis
            </CardTitle>
            <CardDescription>
              Compare your investment vs. staying on KPLC grid
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Upfront Cost */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Solar System Cost</span>
                <span className="text-2xl font-bold text-gray-900">
                  {formatKES(financialAnalysis.solarUpfrontCost)}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Including installation ({formatKES(financialAnalysis.solarUpfrontCost * 0.15)} installation)
              </p>
            </div>

            {/* Break Even */}
            <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
              <div className="flex justify-between items-center">
                <span className="text-primary-700 font-medium">Break Even Point</span>
                <span className="text-2xl font-bold text-primary-700">
                  {financialAnalysis.yearsToBreakEven} Years
                </span>
              </div>
              <p className="text-sm text-primary-600 mt-1">
                After this, you&apos;re saving money every month!
              </p>
            </div>

            {/* 25 Year Savings */}
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex justify-between items-center">
                <span className="text-green-700 font-medium">25-Year Savings</span>
                <span className="text-2xl font-bold text-green-700">
                  {formatKES(financialAnalysis.savings25Years)}
                </span>
              </div>
              <p className="text-sm text-green-600 mt-1">
                Compared to staying on KPLC grid
              </p>
            </div>

            {/* Monthly Comparison */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div>
                <p className="text-sm text-gray-600">Current Monthly Bill</p>
                <p className="text-xl font-bold text-red-600">
                  {formatKES(financialAnalysis.monthlyGridCost)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Monthly Savings</p>
                <p className="text-xl font-bold text-green-600">
                  {formatKES(financialAnalysis.monthlySolarSavings)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cost Comparison Chart */}
        <Card>
          <CardHeader>
            <CardTitle>10-Year Cost Comparison</CardTitle>
            <CardDescription>
              Cumulative costs: KPLC Grid vs Solar System
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CostComparisonChart data={costComparison} />
          </CardContent>
        </Card>
      </div>

      {/* Hardware Pricing */}
      <Card>
        <CardHeader>
          <CardTitle>Estimated Hardware Costs</CardTitle>
          <CardDescription>Based on current Kenya market prices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Component</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Specification</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">Qty</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Unit Price</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Total</th>
                </tr>
              </thead>
              <tbody>
                {recommendations.map((item, index) => (
                  <tr key={index} className="border-b last:border-0">
                    <td className="py-3 px-4 font-medium text-gray-900">{item.name}</td>
                    <td className="py-3 px-4 text-gray-600">{item.specification}</td>
                    <td className="py-3 px-4 text-center">{item.quantity}</td>
                    <td className="py-3 px-4 text-right">{formatKES(item.unitPrice)}</td>
                    <td className="py-3 px-4 text-right font-medium">{formatKES(item.totalPrice)}</td>
                  </tr>
                ))}
                <tr className="bg-gray-50">
                  <td colSpan={4} className="py-3 px-4 font-bold text-gray-900">
                    Total (incl. Installation)
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-primary-600">
                    {formatKES(financialAnalysis.solarUpfrontCost)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Current Market Rates */}
      <MarketRates />

      {/* Recommended Installers */}
      <Card>
        <CardHeader>
          <CardTitle>Recommended Installers Near You</CardTitle>
          <CardDescription>
            Certified solar installers in {location.county} County and nearby areas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {installers.map((installer) => (
              <div
                key={installer.id}
                className="p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-gray-900">{installer.name}</h4>
                  <div className="flex items-center gap-1 text-solar-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-medium">{installer.rating}</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{installer.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>{installer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{installer.email}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {installer.specialties.slice(0, 2).map((specialty) => (
                    <span
                      key={specialty}
                      className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4 gap-2">
                  Contact Installer
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <Button variant="outline" onClick={resetCalculator} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Start New Calculation
        </Button>
        <Button className="gap-2 bg-primary-600 hover:bg-primary-700">
          <Download className="h-4 w-4" />
          Download Report (PDF)
        </Button>
      </div>
    </div>
  );
}
