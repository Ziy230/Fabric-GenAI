
import React from 'react';
import type { FabricAnalysis } from '../types';
import { Spinner } from './Spinner';

interface AnalysisPanelProps {
    fileIsSelected: boolean;
    analysisResult: FabricAnalysis | null;
    isLoading: boolean;
    error: string | null;
    onAnalyze: () => void;
    patternCategory: string;
    onCategoryChange: (value: string) => void;
    onGenerate: () => void;
    isGenerating: boolean;
}

const ColorSwatch: React.FC<{ color: string }> = ({ color }) => {
    const isLight = (hex: string) => {
        const colorVal = hex.substring(1); 
        const rgb = parseInt(colorVal, 16); 
        const r = (rgb >> 16) & 0xff; 
        const g = (rgb >> 8) & 0xff; 
        const b = (rgb >> 0) & 0xff; 
        const hsp = Math.sqrt(0.299 * (r * r) + 0.587 * (g * g) + 0.114 * (b * b));
        return hsp > 180;
    };
    
    const textColor = isLight(color) ? '#000' : '#FFF';

    return (
        <span 
            className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full mr-2 border border-gray-300" 
            style={{ backgroundColor: color, color: textColor }}
        >
            {color}
        </span>
    );
};

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
    fileIsSelected,
    analysisResult,
    isLoading,
    error,
    onAnalyze,
    patternCategory,
    onCategoryChange,
    onGenerate,
    isGenerating
}) => {
    return (
        <div className="bg-gray-50 p-6 rounded-xl shadow-inner min-h-[300px] flex flex-col">
            <h3 className="text-xl font-semibold text-pink-700 mb-4">AI Analysis & Selection</h3>
            
            <div className="mb-4 text-sm text-gray-700 border-l-4 border-pink-500 pl-3 py-2 bg-white rounded min-h-[100px] flex items-center justify-center">
                {isLoading ? (
                    <div className="flex flex-col items-center text-gray-500">
                        <Spinner />
                        <span className="mt-2">AI is analyzing your fabric...</span>
                    </div>
                ) : error ? (
                    <p className="text-red-600">{error}</p>
                ) : analysisResult ? (
                    <div>
                        <h4 className="font-bold text-pink-700">Fabric Properties:</h4>
                        <p><strong>Type:</strong> {analysisResult.fabricType}</p>
                        <p><strong>Texture:</strong> {analysisResult.texture}</p>
                        <p><strong>Suitability:</strong> {analysisResult.suitability}</p>
                        <p className="mt-2 flex items-center">
                            <strong>Colors:</strong> 
                            <span className="ml-2">
                                {analysisResult.dominantColors.map(c => <ColorSwatch key={c} color={c} />)}
                            </span>
                        </p>
                    </div>
                ) : (
                    <p className="text-gray-500 italic">Analysis will appear here after upload.</p>
                )}
            </div>

            {analysisResult && !isLoading && (
                <div className="mt-auto">
                    <label htmlFor="patternCategory" className="block text-gray-600 mb-2 font-medium">Which type of pattern do you want?</label>
                    <select
                        id="patternCategory"
                        value={patternCategory}
                        onChange={(e) => onCategoryChange(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                    >
                        <option value="casual">Casual Day Wear</option>
                        <option value="wedding">Wedding Dress</option>
                        <option value="guest">Guest Wear / Party</option>
                        <option value="formal">Business Formal</option>
                        <option value="active">Active/Sportswear</option>
                    </select>
                    <button 
                        onClick={onGenerate}
                        disabled={isGenerating}
                        className="w-full mt-4 bg-[#d10078] text-white rounded-lg py-3 font-bold transition duration-200 hover:bg-[#a0005d] disabled:bg-pink-300 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                         {isGenerating && <Spinner />}
                         {isGenerating ? 'Generating Patterns...' : 'Generate Aesthetic Patterns'}
                    </button>
                </div>
            )}
            
            {!analysisResult && (
                 <button
                    onClick={onAnalyze}
                    disabled={!fileIsSelected || isLoading}
                    className="w-full mt-auto bg-[#d10078] text-white rounded-lg py-3 font-bold transition duration-200 hover:bg-[#a0005d] disabled:bg-pink-300 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading && <Spinner />}
                    {isLoading ? 'Analyzing...' : 'Analyze Fabric with AI'}
                </button>
            )}
        </div>
    );
};
