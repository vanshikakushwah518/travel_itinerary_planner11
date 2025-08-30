export type ActivityCategory = 'Food' | 'Sightseeing' | 'Activity' | 'Travel' | 'Accommodation' | 'Other';

export type Budget = 'Budget-Friendly' | 'Moderate' | 'Luxury';

export type ArrivalTime = 'Morning' | 'Afternoon' | 'Evening';

export interface Activity {
  time: string;
  description: string;
  category: ActivityCategory;
}

export interface DailyPlan {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Itinerary {
  tripTitle: string;
  days: DailyPlan[];
  imageUrl: string;
}