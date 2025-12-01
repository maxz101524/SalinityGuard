"use client";

import Link from 'next/link';
import { Calculator, Stethoscope, BookOpen, ArrowRight, Sprout } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  } as const;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <div className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary">
        {/* Abstract Organic Background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
          <motion.div
            className="max-w-4xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >


            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-8 text-white leading-tight">
              Cultivating Science <br />
              <span className="text-green-300 italic">in Your Garden</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-green-50/90 mb-12 leading-relaxed max-w-2xl font-light">
              Bridging the gap between biological research and home gardening. Assess salinity risk, diagnose symptoms, and apply scientific evidence to protect your plants.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
              <Link
                href="/calculator"
                className="group inline-flex items-center px-8 py-4 rounded-full bg-accent text-white font-bold text-lg hover:bg-accent-hover transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Start Assessment <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/education"
                className="inline-flex items-center px-8 py-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white font-semibold text-lg hover:bg-white/20 transition-all"
              >
                Explore Research
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-10"
        >
          {/* Calculator Card */}
          <Link href="/calculator" className="group block h-full">
            <div className="h-full p-10 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <Calculator className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">Salinity Calculator</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Input your water source and crop type to get a personalized risk assessment based on electrical conductivity models.
                </p>
                <span className="text-primary font-bold flex items-center group-hover:translate-x-2 transition-transform">
                  Calculate Risk <ArrowRight className="ml-2 w-5 h-5" />
                </span>
              </div>
            </div>
          </Link>

          {/* Diagnostic Card */}
          <Link href="/diagnostic" className="group block h-full">
            <div className="h-full p-10 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-8 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                  <Stethoscope className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">Symptom Diagnostic</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Identify salt stress visually. Our interactive decision tree helps you distinguish salinity issues from nutrient deficiencies.
                </p>
                <span className="text-blue-600 font-bold flex items-center group-hover:translate-x-2 transition-transform">
                  Diagnose Issues <ArrowRight className="ml-2 w-5 h-5" />
                </span>
              </div>
            </div>
          </Link>

          {/* Education Card */}
          <Link href="/education" className="group block h-full">
            <div className="h-full p-10 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:border-amber-200 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-8 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-500">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 group-hover:text-amber-600 transition-colors">Research & Science</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Explore the biology behind salinity stress. View germination data and understand osmotic pressure through interactive graphs.
                </p>
                <span className="text-amber-600 font-bold flex items-center group-hover:translate-x-2 transition-transform">
                  Read Research <ArrowRight className="ml-2 w-5 h-5" />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-6 md:mb-0">
            <div className="bg-green-900/50 p-2 rounded-full">
              <Sprout className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-white font-serif font-bold text-xl">SalinityGuard</span>
          </div>
          <p className="text-sm font-light tracking-wide">
            © 2025 Salinity Risk Assessment Tool. Based on Biology IA Research.
          </p>
        </div>
      </footer>
    </main>
  );
}
