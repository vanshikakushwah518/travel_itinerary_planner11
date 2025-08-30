import React, { useState } from 'react';
import { Itinerary, DailyPlan, Activity } from '../types';
import { CategoryIcon } from './icons';

interface ItineraryDisplayProps {
  itinerary: Itinerary;
}

const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => (
  <div className="flex items-start space-x-4 group">
    <div className="flex-shrink-0 mt-1 relative">
        <span className="absolute -inset-1.5 bg-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        <span className="relative flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600">
            <CategoryIcon category={activity.category} className="h-5 w-5"/>
        </span>
    </div>
    <div>
        <p className="font-semibold text-gray-800">{activity.time}</p>
        <p className="text-gray-600">{activity.description}</p>
    </div>
  </div>
);

const DayCard: React.FC<{ plan: DailyPlan }> = ({ plan }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md overflow-hidden border border-gray-200/80">
        <div className="p-4 sm:p-5 border-b border-gray-200 bg-gray-50/60">
             <div className="flex items-center space-x-3">
                 <div className="bg-blue-600 text-white rounded-full h-8 w-8 flex items-center justify-center text-sm font-bold flex-shrink-0">{plan.day}</div>
                 <h3 className="text-xl font-bold text-gray-900">{plan.title}</h3>
            </div>
        </div>
        <div className="p-4 sm:p-6">
            <div className="space-y-4 sm:space-y-6 border-l-2 border-gray-200 ml-4 pl-8 py-2">
              {plan.activities.map((activity, index) => (
                <ActivityCard key={index} activity={activity} />
              ))}
            </div>
        </div>
    </div>
  );
};

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      {!imageError && itinerary.imageUrl && (
        <div className="animate-fade-in mb-8 rounded-2xl overflow-hidden shadow-xl border border-gray-200/80">
          <img
            src={itinerary.imageUrl}
            alt={itinerary.tripTitle}
            className="w-full h-auto object-cover aspect-video"
            onError={handleImageError}
            aria-hidden="true"
          />
        </div>
      )}

      <div className="animate-fade-in mb-10 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2">{itinerary.tripTitle}</h2>
        <p className="text-gray-600 mb-6">Your personalized travel plan is ready. Enjoy your adventure!</p>
      </div>
      
      <div className="space-y-8">
        {itinerary.days.map((day, index) => (
           <div 
            key={day.day} 
            className="animate-slide-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <DayCard plan={day} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItineraryDisplay;