import React, { useState } from 'react';
import { Budget, ArrivalTime } from '../types';
import { MapPinIcon, CalendarDaysIcon, UsersIcon, CurrencyDollarIcon, ClockIcon, SparklesIcon, PlayIcon } from './icons';

interface ItineraryFormProps {
  onSubmit: (destination: string, duration: number, travelers: number, interests: string, budget: Budget, arrivalTime: ArrivalTime) => void;
  isLoading: boolean;
}

const FormField: React.FC<{ icon: React.ElementType, label: string, children: React.ReactNode, className?: string }> = ({ icon: Icon, label, children, className }) => (
    <div className={className}>
        <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
            <Icon className="h-5 w-5 mr-2 text-gray-500" />
            {label}
        </label>
        {children}
    </div>
);

const ItineraryForm: React.FC<ItineraryFormProps> = ({ onSubmit, isLoading }) => {
  const [destination, setDestination] = useState<string>('Paris, France');
  const [duration, setDuration] = useState<number>(5);
  const [travelers, setTravelers] = useState<number>(2);
  const [budget, setBudget] = useState<Budget>('Moderate');
  const [arrivalTime, setArrivalTime] = useState<ArrivalTime>('Morning');
  const [interests, setInterests] = useState<string>('Historic landmarks, culinary experiences, art museums, and local markets');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination && duration > 0 && travelers > 0) {
      onSubmit(destination, duration, travelers, interests, budget, arrivalTime);
    }
  };

  const inputStyles = "w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition bg-white/80 text-gray-900 placeholder-gray-400";

  return (
    <div className="bg-white/70 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200/80">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
            <FormField icon={MapPinIcon} label="Destination" className="sm:col-span-4">
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., Paris, France"
                  className={inputStyles}
                  required
                />
            </FormField>
            <FormField icon={CalendarDaysIcon} label="Duration (days)" className="sm:col-span-2">
                 <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value, 10))}
                  min="1"
                  max="14"
                  className={inputStyles}
                  required
                />
            </FormField>
            <FormField icon={UsersIcon} label="Travelers" className="sm:col-span-2">
                 <input
                  type="number"
                  value={travelers}
                  onChange={(e) => setTravelers(parseInt(e.target.value, 10))}
                  min="1"
                  max="20"
                  className={inputStyles}
                  required
                />
            </FormField>
            <FormField icon={CurrencyDollarIcon} label="Budget" className="sm:col-span-2">
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value as Budget)}
                  className={inputStyles}
                >
                  <option>Budget-Friendly</option>
                  <option>Moderate</option>
                  <option>Luxury</option>
                </select>
            </FormField>
            <FormField icon={ClockIcon} label="Arrival Time" className="sm:col-span-2">
                <select
                  value={arrivalTime}
                  onChange={(e) => setArrivalTime(e.target.value as ArrivalTime)}
                  className={inputStyles}
                >
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
            </FormField>
        </div>
        <FormField icon={SparklesIcon} label="Interests & Preferences" className="col-span-1 sm:col-span-6">
            <textarea
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                placeholder="e.g., historic sites, local cuisine, hiking"
                rows={3}
                className={inputStyles}
              />
        </FormField>
        
        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:scale-105 disabled:from-blue-400 disabled:to-indigo-400 disabled:cursor-not-allowed disabled:scale-100"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Crafting Your Journey...
              </>
            ) : (
                <>
                    <PlayIcon className="h-5 w-5 mr-2" />
                    Generate Itinerary
                </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItineraryForm;