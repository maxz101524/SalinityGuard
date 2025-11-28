import React from 'react';
import { SalinityCalculator } from '@/components/SalinityCalculator';

export default function CalculatorPage() {
    return (
        <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-green-900 sm:text-4xl mb-4">
                        Salinity Risk Calculator
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Assess the potential risk of salt stress on your garden based on your local water quality and crop selection.
                    </p>
                </div>

                <SalinityCalculator />
            </div>
        </main>
    );
}
