import React, { useState } from 'react';
import { ThumbsUpIcon, ThumbsDownIcon } from './icons';

interface FeedbackProps {
    onSubmit: () => void;
}

const Feedback: React.FC<FeedbackProps> = ({ onSubmit }) => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        setSubmitted(true);
        onSubmit();
    };

    if (submitted) {
        return (
            <div className="w-full max-w-md mx-auto mt-8 p-4 bg-green-100 text-green-800 rounded-lg text-center animate-pop-in border border-green-200">
                <p className="font-semibold">Thank you for your feedback!</p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md mx-auto mt-10 p-6 bg-white/70 backdrop-blur-xl rounded-xl shadow-md border border-gray-200/80 text-center animate-pop-in">
            <h4 className="font-semibold text-gray-700 mb-3">Was this itinerary helpful?</h4>
            <div className="flex justify-center space-x-4">
                <button
                    onClick={handleSubmit}
                    className="flex items-center justify-center h-12 w-12 rounded-full bg-gray-200 text-gray-600 hover:bg-green-200 hover:text-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-green-500"
                    aria-label="Good itinerary"
                >
                    <ThumbsUpIcon className="h-6 w-6" />
                </button>
                <button
                    onClick={handleSubmit}
                    className="flex items-center justify-center h-12 w-12 rounded-full bg-gray-200 text-gray-600 hover:bg-red-200 hover:text-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-red-500"
                    aria-label="Bad itinerary"
                >
                    <ThumbsDownIcon className="h-6 w-6" />
                </button>
            </div>
        </div>
    );
};

export default Feedback;