import React, { useRef } from 'react';
import { ImageIcon } from './icons';

interface BackgroundUploaderProps {
    onBackgroundImageChange: (url: string) => void;
}

const BackgroundUploader: React.FC<BackgroundUploaderProps> = ({ onBackgroundImageChange }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (e.target?.result) {
                    onBackgroundImageChange(e.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                aria-hidden="true"
            />
            <button
                onClick={handleClick}
                className="fixed bottom-6 right-6 z-20 flex items-center justify-center h-12 w-12 rounded-full bg-white/80 backdrop-blur-sm text-gray-600 shadow-lg border border-gray-200/80 hover:bg-blue-600/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-blue-500"
                aria-label="Change background image"
                title="Change background image"
            >
                <ImageIcon className="h-6 w-6" />
            </button>
        </>
    );
};

export default BackgroundUploader;