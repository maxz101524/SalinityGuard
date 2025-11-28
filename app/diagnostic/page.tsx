import React from 'react';
import { DiagnosticGuide } from '@/components/DiagnosticGuide';

export default function DiagnosticPage() {
    return (
        <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-green-900 sm:text-4xl mb-4">
                        Symptom Diagnostic Guide
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Identify potential salt stress issues by observing your plants. Follow the decision tree to find solutions.
                    </p>
                </div>

                <DiagnosticGuide />
            </div>
        </main>
    );
}
