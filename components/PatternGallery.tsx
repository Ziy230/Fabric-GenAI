
import React from 'react';
import type { FabricAnalysis, GeneratedPattern } from '../types';
import { PatternCard } from './PatternCard';

interface PatternGalleryProps {
    patterns: GeneratedPattern[];
    isLoading: boolean;
    error: string | null;
    analysisResult: FabricAnalysis | null;
}

export const PatternGallery: React.FC<PatternGalleryProps> = ({ patterns, isLoading, error, analysisResult }) => {
    return (
        <section className="mt-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Suggested Patterns</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading && (
                    <p className="text-pink-600 col-span-full animate-pulse font-semibold text-lg text-center">
                        Generating stunning patterns tailored for your fabric... This may take a moment.
                    </p>
                )}
                {error && (
                    <p className="text-red-600 col-span-full text-center">
                        Error generating patterns: {error}
                    </p>
                )}
                {!isLoading && !error && patterns.length > 0 && (
                    patterns.map(pattern => <PatternCard key={pattern.id} pattern={pattern} analysisResult={analysisResult} />)
                )}
                {!isLoading && !error && patterns.length === 0 && (
                    <p className="text-gray-500 col-span-full text-center">
                        Upload and analyze a fabric to see tailored pattern suggestions!
                    </p>
                )}
            </div>
        </section>
    );
};
