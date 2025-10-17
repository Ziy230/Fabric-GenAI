
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UploadPanel } from './components/UploadPanel';
import { AnalysisPanel } from './components/AnalysisPanel';
import { PatternGallery } from './components/PatternGallery';
import { analyzeFabric, generatePatterns } from './services/geminiService';
import type { FabricAnalysis, GeneratedPattern } from './types';

const App: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [analysisResult, setAnalysisResult] = useState<FabricAnalysis | null>(null);
    const [patternCategory, setPatternCategory] = useState<string>('casual');
    const [generatedPatterns, setGeneratedPatterns] = useState<GeneratedPattern[]>([]);
    const [isLoadingAnalysis, setIsLoadingAnalysis] = useState<boolean>(false);
    const [isLoadingPatterns, setIsLoadingPatterns] = useState<boolean>(false);
    const [analysisError, setAnalysisError] = useState<string | null>(null);
    const [patternError, setPatternError] = useState<string | null>(null);

    const handleFileChange = (selectedFile: File | null) => {
        setFile(selectedFile);
        setAnalysisResult(null);
        setGeneratedPatterns([]);
        setAnalysisError(null);
        setPatternError(null);

        if (selectedFile) {
            setPreviewUrl(URL.createObjectURL(selectedFile));
        } else {
            setPreviewUrl(null);
        }
    };

    const handleAnalyzeFabric = useCallback(async () => {
        if (!file) {
            setAnalysisError('Please select a file first.');
            return;
        }
        setIsLoadingAnalysis(true);
        setAnalysisError(null);
        setAnalysisResult(null);
        try {
            const result = await analyzeFabric(file);
            setAnalysisResult(result);
        } catch (error) {
            console.error('Fabric analysis failed:', error);
            setAnalysisError(error instanceof Error ? error.message : 'An unknown error occurred during analysis.');
        } finally {
            setIsLoadingAnalysis(false);
        }
    }, [file]);

    const handleGeneratePatterns = useCallback(async () => {
        if (!analysisResult) {
            setPatternError('Please analyze the fabric before generating patterns.');
            return;
        }
        setIsLoadingPatterns(true);
        setPatternError(null);
        setGeneratedPatterns([]);
        try {
            const patterns = await generatePatterns(analysisResult, patternCategory);
            setGeneratedPatterns(patterns);
        } catch (error) {
            console.error('Pattern generation failed:', error);
            setPatternError(error instanceof Error ? error.message : 'An unknown error occurred during pattern generation.');
        } finally {
            setIsLoadingPatterns(false);
        }
    }, [analysisResult, patternCategory]);

    return (
        <div className="min-h-screen p-4 sm:p-8">
            <Header />
            <main className="max-w-6xl mx-auto">
                <section className="bg-white p-6 sm:p-10 rounded-xl shadow-2xl mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-2">Discover Your Perfect Pattern</h2>
                    <p className="text-gray-500 mb-8">Upload your fabric, let AI identify its properties, and explore tailored design patterns.</p>

                    <div className="grid md:grid-cols-2 gap-8 items-start">
                        <UploadPanel
                            onFileChange={handleFileChange}
                            previewUrl={previewUrl}
                        />
                        <AnalysisPanel
                            fileIsSelected={!!file}
                            analysisResult={analysisResult}
                            isLoading={isLoadingAnalysis}
                            error={analysisError}
                            onAnalyze={handleAnalyzeFabric}
                            patternCategory={patternCategory}
                            onCategoryChange={setPatternCategory}
                            onGenerate={handleGeneratePatterns}
                            isGenerating={isLoadingPatterns}
                        />
                    </div>
                </section>
                <PatternGallery
                    patterns={generatedPatterns}
                    isLoading={isLoadingPatterns}
                    error={patternError}
                    analysisResult={analysisResult}
                />
            </main>
        </div>
    );
};

export default App;
