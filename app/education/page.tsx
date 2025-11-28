import React from 'react';
import { EducationalGraphs } from '@/components/EducationalGraphs';
import { BookOpen, Droplet, Activity } from 'lucide-react';

export default function EducationPage() {
    return (
        <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-green-900 sm:text-4xl mb-4">
                        The Science of Soil Salinity
                    </h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Understanding how sodium chloride affects plant germination and growth through osmotic pressure and toxicity.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600">
                            <Droplet className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800 mb-3">Osmotic Pressure</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Salinity increases the osmotic pressure of the soil solution. This means water is held more tightly by the soil, making it difficult for plant roots to absorb it. Even if the soil is wet, the plant may experience "physiological drought" because it cannot overcome the osmotic force to take up water.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                            <Activity className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800 mb-3">Ion Toxicity</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Beyond water stress, specific ions like Sodium (Na+) and Chloride (Cl-) can be toxic to plants when accumulated in high concentrations. They can interfere with the uptake of essential nutrients like Potassium (K+) and Calcium (Ca2+), leading to nutrient deficiencies and metabolic disruptions.
                        </p>
                    </div>
                </div>

                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <BookOpen className="w-6 h-6 text-green-700" />
                        <h2 className="text-2xl font-bold text-gray-800">Research Findings</h2>
                    </div>
                    <p className="text-gray-600 mb-8">
                        The following data comes from a controlled Biology Internal Assessment investigating the effect of varying NaCl concentrations on the germination and early growth of seedlings.
                    </p>

                    <EducationalGraphs />
                </div>
            </div>
        </main>
    );
}
