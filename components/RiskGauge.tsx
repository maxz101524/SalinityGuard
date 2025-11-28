"use client";

import React from 'react';
import { clsx } from 'clsx';

interface RiskGaugeProps {
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
  score: number; // 0-100
}

export function RiskGauge({ riskLevel, score }: RiskGaugeProps) {
  // Determine color based on risk level
  const getColor = () => {
    switch (riskLevel) {
      case 'Low': return 'text-green-600';
      case 'Moderate': return 'text-yellow-600';
      case 'High': return 'text-orange-600';
      case 'Very High': return 'text-red-600';
      default: return 'text-gray-400';
    }
  };

  const getBgColor = () => {
    switch (riskLevel) {
      case 'Low': return 'bg-green-100';
      case 'Moderate': return 'bg-yellow-100';
      case 'High': return 'bg-orange-100';
      case 'Very High': return 'bg-red-100';
      default: return 'bg-gray-100';
    }
  };

  // Calculate rotation for the needle (-90 to 90 degrees)
  const rotation = (score / 100) * 180 - 90;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Salinity Risk Level</h3>
      
      <div className="relative w-64 h-32 overflow-hidden mb-4">
        {/* Gauge Background */}
        <div className="absolute top-0 left-0 w-full h-64 rounded-full bg-gray-200 border-4 border-white shadow-inner box-border"></div>
        
        {/* Colored Segments (simplified for CSS) */}
        <div className="absolute top-0 left-0 w-full h-full">
           <div className="absolute bottom-0 left-0 w-full h-full rounded-t-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 opacity-80"></div>
        </div>

        {/* Mask to make it an arc */}
        <div className="absolute top-4 left-4 right-4 bottom-0 bg-white rounded-t-full z-10 flex items-end justify-center pb-2">
           <span className={clsx("text-2xl font-bold", getColor())}>{riskLevel}</span>
        </div>

        {/* Needle */}
        <div 
          className="absolute bottom-0 left-1/2 w-1 h-28 bg-gray-800 origin-bottom z-20 transition-transform duration-1000 ease-out rounded-full"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-800 rounded-full"></div>
        </div>
      </div>

      <div className={clsx("px-4 py-2 rounded-full text-sm font-medium", getBgColor(), getColor())}>
        Risk Score: {score}/100
      </div>
    </div>
  );
}
