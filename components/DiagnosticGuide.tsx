"use client";

import React, { useState } from 'react';
import symptomsData from '../data/symptoms.json';
import { ArrowLeft, CheckCircle, AlertTriangle, HelpCircle, RefreshCcw, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types for our data structure
interface Option {
    label: string;
    next?: string;
    result?: string;
    image?: string;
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
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
            >
                <div className="bg-primary p-8 text-white">
                    <h2 className="text-3xl font-serif font-bold flex items-center gap-3">
                        <CheckCircle className="w-8 h-8 text-green-300" />
                        Diagnosis: {result.title}
                    </h2>
                </div>

                <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                            <img
                                src={result.image}
                                alt={result.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2 font-serif">
                                    <HelpCircle className="w-5 h-5 text-primary" />
                                    Description
                                </h3>
                                <p className="text-gray-600 leading-relaxed">{result.description}</p>
                            </div>

                            <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                                <h3 className="text-lg font-bold text-green-900 mb-2 flex items-center gap-2 font-serif">
                                    <AlertTriangle className="w-5 h-5 text-green-600" />
                                    Remediation
                                </h3>
                                <p className="text-green-800">{result.remediation}</p>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex justify-between">
                        <button
                            onClick={handleBack}
                            className="flex items-center gap-2 text-gray-500 hover:text-primary font-medium transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Questions
                        </button>

                        <button
                            onClick={handleReset}
                            className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors font-bold"
                        >
                            <RefreshCcw className="w-4 h-4" />
                            Start Over
                        </button>
                    </div>
                </div>
            </motion.div>
        );
    }

    // Render Question View
    const currentNode = currentNodeId === 'root' ? data : data.nodes[currentNodeId];

    return (
        <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentNodeId}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12"
                >
                    <div className="mb-10">
                        <div className="flex items-center justify-between mb-6">
                            <span className="text-xs font-bold tracking-widest text-primary/60 uppercase">
                                Diagnostic Tool • Step {history.length + 1}
                            </span>
                            {history.length > 0 && (
                                <button
                                    onClick={handleBack}
                                    className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1 font-medium"
                                >
                                    <ArrowLeft className="w-3 h-3" /> Back
                                </button>
                            )}
                        </div>

                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-tight">
                            {currentNode.question}
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {currentNode.options.map((option, index) => (
                            <motion.button
                                key={index}
                                whileHover={{ y: -4, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleOptionClick(option)}
                                className="text-left bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-primary/50 transition-all group h-full flex flex-col"
                            >
                                {option.image && (
                                    <div className="h-40 overflow-hidden bg-gray-100">
                                        <img
                                            src={option.image}
                                            alt={option.label}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                )}
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <span className="font-bold text-lg text-gray-800 group-hover:text-primary mb-2 block">
                                        {option.label}
                                    </span>
                                    <div className="flex justify-end mt-4">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                            <ChevronRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
