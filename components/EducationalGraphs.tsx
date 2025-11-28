"use client";

import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';
import researchData from '../data/researchData.json';

export function EducationalGraphs() {
    return (
        <div className="space-y-12">
            {/* Germination Rate Graph */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Effect of NaCl on Germination Rate</h3>
                    <p className="text-gray-600">
                        This graph shows the percentage of seeds that successfully germinated at increasing concentrations of Sodium Chloride (NaCl).
                    </p>
                </div>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={researchData}
                            margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis
                                dataKey="concentration"
                                label={{ value: 'NaCl Concentration (g/100ml)', position: 'bottom', offset: 0 }}
                                tick={{ fill: '#4B5563' }}
                            />
                            <YAxis
                                label={{ value: 'Germination Rate (%)', angle: -90, position: 'insideLeft' }}
                                domain={[0, 100]}
                                tick={{ fill: '#4B5563' }}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend verticalAlign="top" height={36} />
                            <Line
                                type="monotone"
                                dataKey="germinationRate"
                                name="Germination Rate"
                                stroke="#16A34A"
                                strokeWidth={3}
                                dot={{ r: 6, fill: '#16A34A', strokeWidth: 2, stroke: '#fff' }}
                                activeDot={{ r: 8 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 p-4 bg-green-50 rounded-lg text-sm text-green-800">
                    <strong>Key Finding:</strong> Germination rates drop significantly above 1.0g/100ml concentration. At 2.0g/100ml, only 32% of seeds germinated.
                </div>
            </div>

            {/* Seedling Length Graph */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Effect of NaCl on Seedling Growth</h3>
                    <p className="text-gray-600">
                        This graph illustrates the average length of seedlings after the germination period, indicating how salinity affects early growth.
                    </p>
                </div>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={researchData}
                            margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis
                                dataKey="concentration"
                                label={{ value: 'NaCl Concentration (g/100ml)', position: 'bottom', offset: 0 }}
                                tick={{ fill: '#4B5563' }}
                            />
                            <YAxis
                                label={{ value: 'Avg Length (cm)', angle: -90, position: 'insideLeft' }}
                                tick={{ fill: '#4B5563' }}
                            />
                            <Tooltip
                                cursor={{ fill: '#F3F4F6' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend verticalAlign="top" height={36} />
                            <Bar
                                dataKey="seedlingLength"
                                name="Avg Seedling Length (cm)"
                                fill="#4F46E5"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 p-4 bg-indigo-50 rounded-lg text-sm text-indigo-800">
                    <strong>Key Finding:</strong> Growth is stunted even at lower concentrations (0.5g) where germination rates remain relatively high, showing that growth is more sensitive to salinity than germination.
                </div>
            </div>
        </div>
    );
}
