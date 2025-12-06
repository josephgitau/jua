import { SolarCalculator } from '@/components/calculator';
import { AIAssistant, MarketRates } from '@/components/ai';
import { Navbar } from '@/components/layout';
import { Sun, Zap, TrendingUp, Users } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-primary-50 via-white to-solar-50">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full mb-6">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-medium">Kenya&apos;s Smart Solar Calculator</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Power Your Home with <span className="text-primary-600">Solar Energy</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Calculate your off-grid solar requirements in minutes. Get accurate system sizing,
            cost estimates, and connect with certified installers across Kenya.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-2xl font-bold text-primary-600">5.5+</p>
              <p className="text-sm text-gray-600">Peak Sun Hours</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-2xl font-bold text-solar-600">35 KES</p>
              <p className="text-sm text-gray-600">Avg. KPLC Rate/kWh</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-2xl font-bold text-green-600">25+</p>
              <p className="text-sm text-gray-600">Years Panel Life</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-2xl font-bold text-blue-600">4-7</p>
              <p className="text-sm text-gray-600">Years Payback</p>
            </div>
          </div>
        </div>
      </section>

      {/* Market Rates Section */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <MarketRates />
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Smart Solar Calculator</h2>
            <p className="text-gray-600">
              Answer a few questions to get your personalized solar system recommendation
            </p>
          </div>
          <SolarCalculator />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">How It Works</h2>
            <p className="text-gray-600">Get your solar system in 4 simple steps</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Enter Location</h3>
              <p className="text-sm text-gray-600">
                Select your city to determine solar potential
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-solar-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-solar-600">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Add Appliances</h3>
              <p className="text-sm text-gray-600">
                List the appliances you want to power
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Get Sizing</h3>
              <p className="text-sm text-gray-600">
                Receive accurate system recommendations
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Connect</h3>
              <p className="text-sm text-gray-600">
                Get quotes from certified installers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Why Go Solar in Kenya?</h2>
            <p className="text-primary-100">Join thousands of Kenyans saving money with solar</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Save Money</h3>
              <p className="text-sm text-primary-100">
                Reduce or eliminate your KPLC bills and protect against rising tariffs
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Energy Independence</h3>
              <p className="text-sm text-primary-100">
                No more blackouts or load shedding affecting your home or business
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Trusted Installers</h3>
              <p className="text-sm text-primary-100">
                Connect with EPRA-licensed and certified solar professionals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-gray-400">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="p-2 bg-solar-500 rounded-lg">
                <Sun className="h-5 w-5 text-white" />
              </div>
              <span className="text-white font-semibold">JuaPower</span>
            </div>
            <p className="text-sm">
              © {new Date().getFullYear()} JuaPower. Empowering Kenya with Solar Energy.
            </p>
          </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <AIAssistant />
    </main>
  );
}
