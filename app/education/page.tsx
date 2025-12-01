"use client";

import React, { useState } from 'react';
import { EducationalGraphs } from '@/components/EducationalGraphs';
import { BookOpen, Droplet, Activity, FlaskConical, Sprout } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'gardener' | 'scientist';

export default function EducationPage() {
    const [mode, setMode] = useState<ViewMode>('gardener');

    return (
        <main className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header & Toggle */}
                <div className="flex flex-col items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-1 rounded-full border border-gray-200 shadow-sm mb-8 flex relative"
                    >
                        <button
                            onClick={() => setMode('gardener')}
                            className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 flex items-center gap-2 ${mode === 'gardener' ? 'text-green-900' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <Sprout className="w-4 h-4" />
                            Gardener View
                        </button>
                        <button
                            onClick={() => setMode('scientist')}
                            className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 flex items-center gap-2 ${mode === 'scientist' ? 'text-green-900' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <FlaskConical className="w-4 h-4" />
                            Scientist View
                        </button>
                        <motion.div
                            className="absolute top-1 bottom-1 left-1 bg-green-100 rounded-full"
                            initial={false}
                            animate={{
                                x: mode === 'gardener' ? 0 : '100%',
                                width: '50%'
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                    </motion.div>

                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 text-center">
                        {mode === 'gardener' ? 'Understanding Salt Stress' : 'Physiological Effects of Salinity'}
                    </h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center leading-relaxed">
                        {mode === 'gardener'
                            ? "Salt in the soil makes it hard for plants to drink water and can be toxic. Learn how this affects your garden."
                            : "An analysis of the impact of NaCl concentration on germination rates and seedling morphology, focusing on osmotic potential and ion toxicity."}
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <motion.div
                        layout
                        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                    >
                        <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                            <Droplet className="w-7 h-7" />
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                            {mode === 'gardener' ? 'The "Thirsty Plant" Effect' : 'Osmotic Potential & Water Uptake'}
                        </h2>
                        <div className="text-gray-600 leading-relaxed space-y-4">
                            {mode === 'gardener' ? (
                                <>
                                    <p>Imagine trying to drink a milkshake through a very thin straw. That's what it's like for plants in salty soil.</p>
                                    <p>Salt holds onto water tightly. Even if the soil is wet, your plants might wilt because they can't pull the water away from the salt particles. This is often called a "physiological drought".</p>
                                </>
                            ) : (
                                <>
                                    <p>Salinity lowers the osmotic potential (Ψs) of the soil solution. According to the water potential equation (Ψ = Ψs + Ψp), water moves from areas of higher potential to lower potential.</p>
                                    <p>When soil Ψs drops below the root Ψs, the gradient reverses, inhibiting water uptake. This induces "physiological drought" despite adequate soil moisture content.</p>
                                </>
                            )}
                        </div>
                    </motion.div>

                    <motion.div
                        layout
                        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                    >
                        <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6 text-red-600">
                            <Activity className="w-7 h-7" />
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                            {mode === 'gardener' ? 'Toxic Build-up' : 'Ion Toxicity & Nutrient Antagonism'}
                        </h2>
                        <div className="text-gray-600 leading-relaxed space-y-4">
                            {mode === 'gardener' ? (
                                <>
                                    <p>Just like too much salt is bad for us, it's bad for plants too. Sodium and Chloride can build up in the leaves and cause "burns".</p>
                                    <p>Also, salt takes up space that other good nutrients (like Calcium) need, so your plant might starve even if you fertilize it.</p>
                                </>
                            ) : (
                                <>
                                    <p>Specific ion toxicity occurs when Na+ and Cl- accumulate in tissues to damaging levels, disrupting enzymatic processes and photosynthesis.</p>
                                    <p>Furthermore, high Na+ concentrations antagonize the uptake of K+ and Ca2+ due to ionic similarity and competition for transport channels, leading to induced nutrient deficiencies.</p>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Research Data Section */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <BookOpen className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-serif font-bold text-gray-900">
                            {mode === 'gardener' ? 'Research Findings' : 'Experimental Data Analysis'}
                        </h2>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                        <p className="text-gray-600 mb-8 max-w-3xl">
                            {mode === 'gardener'
                                ? "We tested how seeds grow with different amounts of salt. The graphs below show that as salt increases, fewer seeds sprout and they grow much shorter."
                                : "Data derived from a controlled Biology Internal Assessment (n=50 per group). Independent variable: NaCl concentration (g/100ml). Dependent variables: Germination rate (%) and radicle length (cm)."}
                        </p>

                        <EducationalGraphs mode={mode} />
                    </div>
                </div>

                {/* Citations (Scientist Mode Only) */}
                <AnimatePresence>
                    {mode === 'scientist' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t border-gray-200 pt-8"
                        >
                            <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">References</h3>
                            <ul className="space-y-2 text-sm text-gray-500 font-mono">
                                <li>1. Munns, R., & Tester, M. (2008). Mechanisms of salinity tolerance. <i>Annual Review of Plant Biology</i>, 59, 651-681.</li>
                                <li>2. Taiz, L., & Zeiger, E. (2010). <i>Plant Physiology</i> (5th ed.). Sinauer Associates.</li>
                                <li>3. Zhang, J. et al. (2010). Effect of salinity on seed germination of Haloxylon ammodendron. <i>Ecological Research</i>, 25, 115-125.</li>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}
