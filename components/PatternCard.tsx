
import React from 'react';
import type { FabricAnalysis, GeneratedPattern } from '../types';

interface PatternCardProps {
    pattern: GeneratedPattern;
    analysisResult: FabricAnalysis | null;
}

export const PatternCard: React.FC<PatternCardProps> = ({ pattern, analysisResult }) => {
    
    const handleSave = () => {
        const designData = {
            title: pattern.title,
            category: pattern.title.split(' ')[0].toLowerCase(),
            fabric: analysisResult ? JSON.stringify(analysisResult) : "N/A",
            image: `${pattern.imageUrl.substring(0, 50)}...`, // Truncate for alert
        };
        console.log("Saving design:", designData);
        alert(`Design "${pattern.title}" saved! (Check console for details)`);
    };
    
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition-transform duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-2xl">
            <img src={pattern.imageUrl} alt={pattern.title} className="w-full h-80 object-cover" />
            <div className="p-4 flex-grow">
                <h4 className="text-xl font-semibold text-gray-800">{pattern.title}</h4>
                <p className="text-sm text-gray-500 mb-3">{pattern.description}</p>
                <span className="inline-block bg-pink-100 text-pink-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {pattern.title.split(' ')[0]}
                </span>
            </div>
            <div className="p-4 border-t border-gray-100 flex justify-between items-center">
                <button 
                    className="text-sm text-pink-600 hover:text-pink-800 font-medium"
                    onClick={() => alert(`Customizer for "${pattern.title}" would open here.`)}
                >
                    Customize Color
                </button>
                <button 
                    className="text-sm bg-pink-600 text-white px-3 py-1 rounded-full hover:bg-pink-700 transition"
                    onClick={handleSave}
                >
                    Save Design
                </button>
            </div>
        </div>
    );
};
