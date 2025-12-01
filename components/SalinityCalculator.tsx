"use client";

import React, { useState } from 'react';
import { RiskGauge } from './RiskGauge';
import waterData from '../data/waterQuality.json';
import cropData from '../data/cropTolerance.json';
import { AlertCircle, Droplets, Sprout, MapPin } from 'lucide-react';

interface CalculationResult {
    riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
    score: number;
    tds: number;
    thresholdTDS: number;
    cropName: string;
    waterSource: string;
}

export function SalinityCalculator() {
    const [zipCode, setZipCode] = useState('');
    const [selectedCrop, setSelectedCrop] = useState('');
    const [waterSource, setWaterSource] = useState('Municipal Tap');
    const [result, setResult] = useState<CalculationResult | null>(null);
    const [loading, setLoading] = useState(false);

    const handleCalculate = () => {
        setLoading(true);

        // Simulate calculation delay
        setTimeout(() => {
            // 1. Find Water Data
            const waterInfo = waterData.find(d => d.zip === zipCode);

            // Default values if zip not found (fallback logic)
            const tds = waterInfo ? waterInfo.tds : (waterSource === 'Well Water' ? 400 : 200);
            // hardness was unused

            // 2. Find Crop Data
            const cropInfo = cropData.find(c => c.name === selectedCrop);
            const threshold = cropInfo ? cropInfo.threshold : 2.0; // Default moderate tolerance

            // 3. Calculate Risk
            // Simplified logic: Risk increases as TDS approaches or exceeds threshold (converted to approx TDS)
            // Conversion factor: 1 dS/m (EC) approx 640 mg/L TDS
            const thresholdTDS = threshold * 640;
            const ratio = tds / thresholdTDS;

            let riskLevel: CalculationResult['riskLevel'] = 'Low';
            let score = 0;

            if (ratio < 0.5) {
                riskLevel = 'Low';
                score = Math.round(ratio * 60); // 0-30
            } else if (ratio < 0.8) {
                riskLevel = 'Moderate';
                score = 30 + Math.round((ratio - 0.5) * 100); // 30-60
            } else if (ratio < 1.2) {
                riskLevel = 'High';
                score = 60 + Math.round((ratio - 0.8) * 75); // 60-90
            } else {
                riskLevel = 'Very High';
                score = 90 + Math.min(10, Math.round((ratio - 1.2) * 25)); // 90-100
            }

            setResult({
                riskLevel,
                score,
                tds,
                thresholdTDS,
                cropName: cropInfo?.name || 'Unknown Crop',
                waterSource: waterInfo ? `Municipal (${waterInfo.city})` : waterSource
            });

            setLoading(false);
        }, 600);
    };

    return (
        <div className="grid md:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-green-900 mb-6 flex items-center gap-2">
                    <Droplets className="w-6 h-6 text-green-600" />
                    Input Parameters
                </h2>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Water Source
                        </label>
                        <select
                            value={waterSource}
                            onChange={(e) => setWaterSource(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                        >
                            <option>Municipal Tap</option>
                            <option>Well Water</option>
                            <option>Rainwater</option>
                            <option>Surface Water (Pond/Stream)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Zip Code (Illinois)
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                value={zipCode}
                                onChange={(e) => setZipCode(e.target.value)}
                                placeholder="e.g. 61820"
                                className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Leave empty to use generic regional averages.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Crop Type
                        </label>
                        <div className="relative">
                            <Sprout className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <select
                                value={selectedCrop}
                                onChange={(e) => setSelectedCrop(e.target.value)}
                                className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                            >
                                <option value="">Select a crop...</option>
                                {cropData.map(crop => (
                                    <option key={crop.name} value={crop.name}>{crop.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <button
                        onClick={handleCalculate}
                        disabled={!selectedCrop || loading}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Calculating...' : 'Assess Risk'}
                    </button>
                </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
                {result ? (
                    <>
                        <RiskGauge riskLevel={result.riskLevel} score={result.score} />

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recommendations</h3>

                            <div className="space-y-4">
                                {result.riskLevel === 'Low' && (
                                    <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg text-green-800">
                                        <div className="mt-1"><Sprout className="w-5 h-5" /></div>
                                        <div>
                                            <p className="font-medium">Safe for Gardening</p>
                                            <p className="text-sm mt-1">Your water quality is suitable for {result.cropName}. Maintain regular watering schedule.</p>
                                        </div>
                                    </div>
                                )}

                                {result.riskLevel === 'Moderate' && (
                                    <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg text-yellow-800">
                                        <div className="mt-1"><AlertCircle className="w-5 h-5" /></div>
                                        <div>
                                            <p className="font-medium">Caution Advised</p>
                                            <p className="text-sm mt-1">Salinity levels are elevated. Consider leaching soil occasionally (heavy watering) to prevent salt buildup.</p>
                                        </div>
                                    </div>
                                )}

                                {(result.riskLevel === 'High' || result.riskLevel === 'Very High') && (
                                    <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg text-red-800">
                                        <div className="mt-1"><AlertCircle className="w-5 h-5" /></div>
                                        <div>
                                            <p className="font-medium">High Risk Detected</p>
                                            <p className="text-sm mt-1">Water source may harm {result.cropName}. Consider mixing with rainwater, improving drainage, or choosing more tolerant crops.</p>
                                        </div>
                                    </div>
                                )}

                                <div className="pt-4 border-t border-gray-100">
                                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Technical Details</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>Estimated TDS: <strong>{result.tds} mg/L</strong></li>
                                        <li>Crop Threshold: <strong>~{Math.round(result.thresholdTDS)} mg/L</strong></li>
                                        <li>Source Data: {result.waterSource}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-8">
                        <Sprout className="w-16 h-16 mb-4 opacity-20" />
                        <p className="text-center">Select your parameters and click &quot;Assess Risk&quot; to see your personalized report.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
