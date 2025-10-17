
import React, { useRef } from 'react';

interface UploadPanelProps {
    onFileChange: (file: File | null) => void;
    previewUrl: string | null;
}

export const UploadPanel: React.FC<UploadPanelProps> = ({ onFileChange, previewUrl }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] || null;
        onFileChange(file);
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="border-2 border-dashed border-pink-300 p-6 rounded-xl text-center bg-pink-50 transition-all duration-300 hover:border-pink-500 flex flex-col items-center justify-center min-h-[300px]">
            <p className="text-lg font-semibold text-gray-600 mb-4">Upload a fabric image to get started</p>
            
            <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
            />
            
            <button
                onClick={handleButtonClick}
                className="inline-block bg-[#d10078] text-white rounded-lg px-5 py-2.5 outline-none whitespace-nowrap cursor-pointer font-semibold text-center hover:bg-[#a0005d] transition-colors"
            >
                Choose Fabric Image
            </button>

            {previewUrl && (
                <div className="mt-4 w-full h-48 overflow-hidden rounded-lg mx-auto shadow-md">
                    <img src={previewUrl} alt="Fabric Preview" className="w-full h-full object-cover" />
                </div>
            )}
        </div>
    );
};
