"use client";

import React, { useState } from 'react';
import symptomsData from '../data/symptoms.json';
import { ArrowLeft, CheckCircle, AlertTriangle, HelpCircle, RefreshCcw } from 'lucide-react';

// Types for our data structure
interface Option {
    label: string;
    next?: string;
    result?: string;
}

interface Node {
    question: string;
    options: Option[];
}

interface Result {
    title: string;
    description: string;
    remediation: string;
    image: string;
}

interface SymptomsData {
    id: string;
    question: string;
    options: Option[];
    nodes: Record<string, Node>;
    results: Record<string, Result>;
}

export function DiagnosticGuide() {
    const [currentNodeId, setCurrentNodeId] = useState<string>('root');
    const [history, setHistory] = useState<string[]>([]);
    const [resultId, setResultId] = useState<string | null>(null);

    const data = symptomsData as unknown as SymptomsData;

    const handleOptionClick = (option: Option) => {
        if (option.next) {
            setHistory([...history, currentNodeId]);
            setCurrentNodeId(option.next);
        } else if (option.result) {
            setResultId(option.result);
        }
    };

    const handleReset = () => {
        setCurrentNodeId('root');
        setHistory([]);
        setResultId(null);
    };

    const handleBack = () => {
        if (resultId) {
            setResultId(null);
        } else if (history.length > 0) {
            const prevNode = history[history.length - 1];
            setCurrentNodeId(prevNode);
            setHistory(history.slice(0, -1));
        }
    };

    // Render Result View
    if (resultId) {
        const result = data.results[resultId];
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-green-600 p-6 text-white">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <CheckCircle className="w-8 h-8" />
                        Diagnosis: {result.title}
                    </h2>
                </div>

                <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4 border border-gray-200">
                                <img
                                    src={result.image}
                                    alt={result.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                <HelpCircle className="w-5 h-5 text-green-600" />
                                Description
                            </h3>
                            <p className="text-gray-600 leading-relaxed">{result.description}</p>
                        </div>

                        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                            <h3 className="text-lg font-semibold text-green-900 mb-2 flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-green-600" />
                                Remediation
                            </h3>
                            <p className="text-green-800">{result.remediation}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-gray-600 hover:text-green-600 font-medium transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Questions
                    </button>

                    <button
                        onClick={handleReset}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                    >
                        <RefreshCcw className="w-4 h-4" />
                        Start Over
                    </button>
                </div>
            </div>
        );
    }

    // Render Question View
    const currentNode = currentNodeId === 'root' ? data : data.nodes[currentNodeId];

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold tracking-wider text-green-600 uppercase">
                            Diagnostic Tool
                        </span>
                        {history.length > 0 && (
                            <button
                                onClick={handleBack}
                                className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1"
                            >
                                <ArrowLeft className="w-3 h-3" /> Back
                            </button>
                        )}
                    </div>

                    <h2 className="text-2xl font-bold text-gray-800">
                        {currentNode.question}
                    </h2>
                </div>

                <div className="space-y-3">
                    {currentNode.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleOptionClick(option)}
                            className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all group"
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-gray-700 group-hover:text-green-900">
                                    {option.label}
                                </span>
                                <span className="text-gray-300 group-hover:text-green-500">→</span>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                    <p className="text-sm text-gray-400">
                        Step {history.length + 1}
                    </p>
                </div>
            </div>
        </div>
    );
}
