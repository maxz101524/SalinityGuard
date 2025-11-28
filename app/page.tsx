import Link from 'next/link';
import { Calculator, Stethoscope, BookOpen, ArrowRight, Sprout } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Protect Your Garden from Soil Salinity
            </h1>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Assess risk, diagnose symptoms, and learn about the science of salt stress.
              A practical tool for home gardeners based on biological research.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/calculator"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-green-900 font-bold hover:bg-green-50 transition-colors"
              >
                Start Assessment <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/education"
                className="inline-flex items-center px-6 py-3 rounded-lg border-2 border-green-400 text-green-50 font-semibold hover:bg-green-800 transition-colors"
              >
                Learn the Science
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Calculator Card */}
          <Link href="/calculator" className="group">
            <div className="h-full p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg hover:border-green-200 transition-all">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Calculator className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Salinity Calculator</h2>
              <p className="text-gray-600 mb-4">
                Input your water source and crop type to get a personalized risk assessment and recommendations.
              </p>
              <span className="text-green-600 font-medium flex items-center group-hover:translate-x-1 transition-transform">
                Calculate Risk <ArrowRight className="ml-1 w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Diagnostic Card */}
          <Link href="/diagnostic" className="group">
            <div className="h-full p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg hover:border-green-200 transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Stethoscope className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Symptom Diagnostic</h2>
              <p className="text-gray-600 mb-4">
                Identify salt stress in your plants using our interactive visual decision tree and comparison guide.
              </p>
              <span className="text-blue-600 font-medium flex items-center group-hover:translate-x-1 transition-transform">
                Diagnose Issues <ArrowRight className="ml-1 w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Education Card */}
          <Link href="/education" className="group">
            <div className="h-full p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg hover:border-green-200 transition-all">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <BookOpen className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Research & Science</h2>
              <p className="text-gray-600 mb-4">
                Explore the biology behind salinity stress, including germination data and osmotic pressure concepts.
              </p>
              <span className="text-amber-600 font-medium flex items-center group-hover:translate-x-1 transition-transform">
                Read Research <ArrowRight className="ml-1 w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Sprout className="w-6 h-6 text-green-500" />
            <span className="text-white font-bold text-lg">SalinityGuard</span>
          </div>
          <p className="text-sm">
            © 2025 Salinity Risk Assessment Tool. Based on Biology IA Research.
          </p>
        </div>
      </footer>
    </main>
  );
}
