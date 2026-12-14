export type TravelStyle =
  | 'Adventure'
  | 'Luxury'
  | 'Budget'
  | 'Backpacking'
  | 'Family'
  | 'Romantic'
  | 'Business'
  | 'Solo'
  | 'Cultural';

export type BudgetPreference = 'Budget' | 'Moderate' | 'Luxury';

export type TripStatus = 'planning' | 'upcoming' | 'active' | 'completed';

export type ActivityCategory =
  | 'attraction'
  | 'food'
  | 'hotel'
  | 'transport'
  | 'activity'
  | 'shopping'
  | 'other';

export type ExpenseCategory =
  | 'accommodation'
  | 'food'
  | 'transport'
  | 'activities'
  | 'shopping'
  | 'emergency'
  | 'other';

export interface UserProfile {
  id?: string;
  user_id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  home_city: string;
  travel_style: TravelStyle;
  budget_preference: BudgetPreference;
  favorite_destinations?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  city: string;
  description: string;
  image_url: string;
  average_budget: number;
  best_time: string;
  rating: number;
  category: string;
  latitude: number;
  longitude: number;
  popular_attractions: string[];
  food_recommendations: string[];
  travel_tips: string[];
  safety_tips: string[];
  daily_cost: number;
  created_at?: string;
}

export interface Trip {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  origin: string;
  destination: string;
  start_date: string;
  end_date: string;
  budget: number;
  travel_style: string;
  num_travelers: number;
  interests: string[];
  status: TripStatus;
  cover_image?: string;
  created_at?: string;
  updated_at?: string;
}

export interface SavedPlace {
  id: string;
  user_id: string;
  destination_id: string;
  notes?: string;
  created_at?: string;
  destination?: Destination;
}

export interface ItineraryItem {
  id: string;
  trip_id: string;
  day_number: number;
  date?: string;
  time: string;
  title: string;
  description?: string;
  location?: string;
  category: ActivityCategory;
  estimated_cost: number;
  duration?: string;
  completed: boolean;
  created_at?: string;
}

export interface Expense {
  id: string;
  trip_id?: string;
  user_id: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  currency: string;
  expense_date: string;
  created_at?: string;
}

export interface AIConversationMessage {
  id?: string;
  user_id?: string;
  trip_id?: string;
  role: 'user' | 'assistant' | 'system';
  message: string;
  created_at?: string;
}

export interface TripStats {
  totalTrips: number;
  upcomingTrips: number;
  completedTrips: number;
  totalSpent: number;
  placesVisited: number;
}
