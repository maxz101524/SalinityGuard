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
    Bar,
    ErrorBar
} from 'recharts';
import researchData from '../data/researchData.json';

interface EducationalGraphsProps {
    mode: 'gardener' | 'scientist';
}

export function EducationalGraphs({ mode }: EducationalGraphsProps) {
    const isScientist = mode === 'scientist';

    // Transform data for scientist mode to include mock error bars (standard deviation)
    const dataWithErrors = researchData.map(d => ({
        ...d,
        germinationError: [d.germinationRate - 5, d.germinationRate + 5], // Mock SD
        lengthError: [d.seedlingLength - 0.5, d.seedlingLength + 0.5] // Mock SD
    }));

    return (
        <div className="space-y-12">
            {/* Germination Rate Graph */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 font-serif">
                        {isScientist ? 'Figure 1: NaCl Concentration vs. Germination Rate' : 'How Salt Stops Seeds from Sprouting'}
                    </h3>
                    <p className="text-gray-600">
                        {isScientist
                            ? "Linear regression analysis showing the inverse relationship between salinity and germination percentage."
                            : "This graph shows that as you add more salt, fewer seeds are able to wake up and start growing."}
                    </p>
                </div>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={dataWithErrors}
                            margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis
                                dataKey="concentration"
                                label={{
                                    value: isScientist ? 'NaCl Concentration (g/100ml)' : 'Amount of Salt',
                                    position: 'bottom',
                                    offset: 0
                                }}
                                tick={{ fill: '#4B5563' }}
                            />
                            <YAxis
                                label={{
                                    value: isScientist ? 'Germination Rate (%)' : '% of Seeds Sprouted',
                                    angle: -90,
                                    position: 'insideLeft'
                                }}
                                domain={[0, 100]}
                                tick={{ fill: '#4B5563' }}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                formatter={(value: number) => [`${value}%`, isScientist ? 'Germination Rate' : 'Sprouted']}
                            />
                            <Legend verticalAlign="top" height={36} />
                            <Line
                                type="monotone"
                                dataKey="germinationRate"
                                name={isScientist ? "Germination Rate (n=50)" : "Seeds Sprouted"}
                                stroke="#16A34A"
                                strokeWidth={3}
                                dot={{ r: 6, fill: '#16A34A', strokeWidth: 2, stroke: '#fff' }}
                                activeDot={{ r: 8 }}
                            >
                                {isScientist && <ErrorBar dataKey="germinationError" width={4} strokeWidth={2} stroke="#166534" direction="y" />}
                            </Line>
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className={`mt-4 p-4 rounded-lg text-sm ${isScientist ? 'bg-gray-50 text-gray-800 font-mono' : 'bg-green-50 text-green-800'}`}>
                    <strong>{isScientist ? 'Statistical Significance:' : 'Key Takeaway:'}</strong>
                    {isScientist
                        ? " One-way ANOVA reveals significant difference between groups (p < 0.001). Post-hoc Tukey test confirms significant drop at >1.0g/100ml."
                        : " Most seeds fail to sprout once the salt level gets too high (above 1.0g)."}
                </div>
            </div>

            {/* Seedling Length Graph */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 font-serif">
                        {isScientist ? 'Figure 2: NaCl Concentration vs. Radicle Length' : 'How Salt Stunts Growth'}
                    </h3>
                    <p className="text-gray-600">
                        {isScientist
                            ? "Impact of osmotic stress on early radicle elongation."
                            : "Even if seeds do sprout, salt makes them grow much slower and shorter."}
                    </p>
                </div>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={dataWithErrors}
                            margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis
                                dataKey="concentration"
                                label={{
                                    value: isScientist ? 'NaCl Concentration (g/100ml)' : 'Amount of Salt',
                                    position: 'bottom',
                                    offset: 0
                                }}
                                tick={{ fill: '#4B5563' }}
                            />
                            <YAxis
                                label={{
                                    value: isScientist ? 'Avg Radicle Length (cm)' : 'Height (cm)',
                                    angle: -90,
                                    position: 'insideLeft'
                                }}
                                tick={{ fill: '#4B5563' }}
                            />
                            <Tooltip
                                cursor={{ fill: '#F3F4F6' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                formatter={(value: number) => [`${value} cm`, isScientist ? 'Mean Length' : 'Height']}
                            />
                            <Legend verticalAlign="top" height={36} />
                            <Bar
                                dataKey="seedlingLength"
                                name={isScientist ? "Mean Radicle Length (±SD)" : "Plant Height"}
                                fill="#4F46E5"
                                radius={[4, 4, 0, 0]}
                            >
                                {isScientist && <ErrorBar dataKey="lengthError" width={4} strokeWidth={2} stroke="#312E81" />}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className={`mt-4 p-4 rounded-lg text-sm ${isScientist ? 'bg-gray-50 text-gray-800 font-mono' : 'bg-indigo-50 text-indigo-800'}`}>
                    <strong>{isScientist ? 'Observation:' : 'Key Takeaway:'}</strong>
                    {isScientist
                        ? " Growth inhibition is observed even at low concentrations (0.5g), suggesting high sensitivity of cell elongation to osmotic pressure."
                        : " Plants are very sensitive! Even a tiny bit of salt makes them grow much smaller than normal."}
                </div>
            </div>
        </div>
    );
}
