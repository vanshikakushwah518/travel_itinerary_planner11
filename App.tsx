import React, { useState, useCallback, useEffect } from 'react';
import ItineraryForm from './components/ItineraryForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import { generateItinerary } from './services/geminiService';
import { Itinerary, Budget, ArrivalTime } from './types';
import Feedback from './components/Feedback';
import BackgroundUploader from './components/BackgroundUploader';

const App: React.FC = () => {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);
  const [backgroundImage, setBackgroundImage] = useState<string>(() => {
      return localStorage.getItem('customBgImage') || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop';
  });

  useEffect(() => {
    localStorage.setItem('customBgImage', backgroundImage);
  }, [backgroundImage]);

  const handleGenerateItinerary = useCallback(async (destination: string, duration: number, travelers: number, interests: string, budget: Budget, arrivalTime: ArrivalTime) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setFeedbackSubmitted(false);
    try {
      const generatedItinerary = await generateItinerary(destination, duration, travelers, interests, budget, arrivalTime);
      setItinerary(generatedItinerary);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleFeedback = () => {
    setFeedbackSubmitted(true);
    // Here you would typically send feedback to a server
    console.log("Feedback submitted.");
  };
  
  const handleBackgroundImageChange = (newImageUrl: string) => {
    setBackgroundImage(newImageUrl);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6 lg:p-8 relative">
       <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-fixed transition-all duration-500"
        style={{ backgroundImage: `url('${backgroundImage}')` }}>
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-gray-50"></div>
      </div>
      
      <main className="w-full max-w-2xl mx-auto z-10 pt-16 sm:pt-20">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            AI Travel Planner
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Tell us your destination and interests, and let our AI craft the perfect, personalized travel itinerary just for you.
          </p>
        </header>

        <ItineraryForm onSubmit={handleGenerateItinerary} isLoading={isLoading} />

        {error && (
          <div className="mt-8 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative animate-fade-in" role="alert">
            <strong className="font-bold">Oops! </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
      </main>

      {itinerary && (
        <>
            <ItineraryDisplay itinerary={itinerary} />
            {!feedbackSubmitted && <Feedback onSubmit={handleFeedback} />}
        </>
      )}
      
      <BackgroundUploader onBackgroundImageChange={handleBackgroundImageChange} />

      <footer className="w-full text-center p-4 mt-auto text-gray-500 text-sm z-10">
        <p>&copy; {new Date().getFullYear()} AI Travel Planner. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;