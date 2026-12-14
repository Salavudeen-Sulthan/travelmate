-- =========================================================
-- TravelMate: PostgreSQL Schema & Seed Migration for InsForge
-- =========================================================

-- Enable UUID extension if not already present
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT UNIQUE NOT NULL,
    full_name TEXT,
    email TEXT,
    avatar_url TEXT,
    home_city TEXT DEFAULT 'Chennai, India',
    travel_style TEXT DEFAULT 'Adventure',
    budget_preference TEXT DEFAULT 'Moderate',
    favorite_destinations TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Destinations Table
CREATE TABLE IF NOT EXISTS public.destinations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    country TEXT NOT NULL,
    city TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    average_budget NUMERIC DEFAULT 0,
    best_time TEXT,
    rating NUMERIC DEFAULT 4.5,
    category TEXT NOT NULL,
    latitude NUMERIC,
    longitude NUMERIC,
    popular_attractions JSONB DEFAULT '[]'::jsonb,
    food_recommendations JSONB DEFAULT '[]'::jsonb,
    travel_tips JSONB DEFAULT '[]'::jsonb,
    safety_tips JSONB DEFAULT '[]'::jsonb,
    daily_cost NUMERIC DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Trips Table
CREATE TABLE IF NOT EXISTS public.trips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    origin TEXT DEFAULT 'Home',
    destination TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    budget NUMERIC DEFAULT 0,
    travel_style TEXT DEFAULT 'Explorer',
    num_travelers INTEGER DEFAULT 1,
    interests TEXT[] DEFAULT '{}',
    status TEXT DEFAULT 'planning' CHECK (status IN ('planning', 'upcoming', 'active', 'completed')),
    cover_image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Saved Places Table
CREATE TABLE IF NOT EXISTS public.saved_places (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL,
    destination_id UUID REFERENCES public.destinations(id) ON DELETE CASCADE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, destination_id)
);

-- 5. Itinerary Items Table
CREATE TABLE IF NOT EXISTS public.itinerary_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE NOT NULL,
    day_number INTEGER DEFAULT 1,
    date DATE,
    time TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    location TEXT,
    category TEXT DEFAULT 'activity' CHECK (category IN ('attraction', 'food', 'hotel', 'transport', 'activity', 'shopping', 'other')),
    estimated_cost NUMERIC DEFAULT 0,
    duration TEXT,
    completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Expenses Table
CREATE TABLE IF NOT EXISTS public.expenses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL,
    category TEXT DEFAULT 'other' CHECK (category IN ('accommodation', 'food', 'transport', 'activities', 'shopping', 'emergency', 'other')),
    description TEXT NOT NULL,
    amount NUMERIC NOT NULL,
    currency TEXT DEFAULT '₹',
    expense_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. AI Conversations Table
CREATE TABLE IF NOT EXISTS public.ai_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL,
    trip_id UUID,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_places ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;

-- Policies for Destinations (Public readable)
DROP POLICY IF EXISTS "Public can view destinations" ON public.destinations;
CREATE POLICY "Public can view destinations" ON public.destinations FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow insert destinations" ON public.destinations;
CREATE POLICY "Allow insert destinations" ON public.destinations FOR ALL USING (true);

-- Policies for Profiles (Open for owner or anon matching)
DROP POLICY IF EXISTS "Profiles access" ON public.profiles;
CREATE POLICY "Profiles access" ON public.profiles FOR ALL USING (true);

-- Policies for Trips
DROP POLICY IF EXISTS "Trips access" ON public.trips;
CREATE POLICY "Trips access" ON public.trips FOR ALL USING (true);

-- Policies for Saved Places
DROP POLICY IF EXISTS "Saved places access" ON public.saved_places;
CREATE POLICY "Saved places access" ON public.saved_places FOR ALL USING (true);

-- Policies for Itinerary Items
DROP POLICY IF EXISTS "Itinerary access" ON public.itinerary_items;
CREATE POLICY "Itinerary access" ON public.itinerary_items FOR ALL USING (true);

-- Policies for Expenses
DROP POLICY IF EXISTS "Expenses access" ON public.expenses;
CREATE POLICY "Expenses access" ON public.expenses FOR ALL USING (true);

-- Policies for AI Conversations
DROP POLICY IF EXISTS "AI conversations access" ON public.ai_conversations;
CREATE POLICY "AI conversations access" ON public.ai_conversations FOR ALL USING (true);
