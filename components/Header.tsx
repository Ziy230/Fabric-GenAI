
import React from 'react';
import { TailorIcon } from './icons/TailorIcon';

export const Header: React.FC = () => {
    return (
        <header className="mb-8 flex justify-between items-center pb-4 border-b border-pink-200">
            <h1 className="text-3xl font-extrabold text-[#3a0028] flex items-center">
                <TailorIcon className="w-8 h-8 mr-2 text-pink-600" />
                AI Tailor
            </h1>
        </header>
    );
};
