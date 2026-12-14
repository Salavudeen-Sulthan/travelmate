import { insforge } from './insforge';
import { Trip, TripStats } from '../types';

const LOCAL_TRIPS_KEY = 'travelmate_cached_trips';

export const initialTrips: Trip[] = [
  {
    id: 'trip-kerala-01',
    user_id: 'usr_demo',
    title: 'Kerala Tropical Escape & Tea Trails',
    description: 'A breathtaking 5-day journey through Alleppey backwater houseboats and the misty hills of Munnar.',
    origin: 'Chennai',
    destination: 'Kerala Backwaters & Hills',
    start_date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    end_date: new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0],
    budget: 20000,
    travel_style: 'Adventure',
    num_travelers: 2,
    interests: ['Nature', 'Food', 'Photography', 'Relaxation'],
    status: 'upcoming',
    cover_image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'trip-tokyo-02',
    user_id: 'usr_demo',
    title: 'Tokyo Cyberpunk & Heritage Quest',
    description: '7 days exploring Shibuya, Akihabara, historic Senso-ji shrine, and Michelin star culinary delights.',
    origin: 'Chennai',
    destination: 'Tokyo Neon & Tradition',
    start_date: new Date(Date.now() - 86400000 * 30).toISOString().split('T')[0],
    end_date: new Date(Date.now() - 86400000 * 23).toISOString().split('T')[0],
    budget: 130000,
    travel_style: 'Cultural',
    num_travelers: 1,
    interests: ['History', 'Food', 'Shopping', 'Photography'],
    status: 'completed',
    cover_image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    created_at: new Date(Date.now() - 86400000 * 35).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 23).toISOString(),
  }
];

export const tripsService = {
  getLocalTrips(): Trip[] {
    const raw = localStorage.getItem(LOCAL_TRIPS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_TRIPS_KEY, JSON.stringify(initialTrips));
      return initialTrips;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialTrips;
    }
  },

  setLocalTrips(trips: Trip[]) {
    localStorage.setItem(LOCAL_TRIPS_KEY, JSON.stringify(trips));
  },

  async getTrips(userId?: string): Promise<Trip[]> {
    try {
      let query = insforge.database.from('trips').select('*').order('created_at', { ascending: false });
      if (userId) {
        query = query.eq('user_id', userId);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        this.setLocalTrips(data);
        return data;
      }
    } catch {
      // ignore
    }
    return this.getLocalTrips();
  },

  async getTripById(tripId: string): Promise<Trip | null> {
    try {
      const { data, error } = await insforge.database
        .from('trips')
        .select('*')
        .eq('id', tripId)
        .single();
      if (!error && data) return data;
    } catch {
      // ignore
    }
    const trips = this.getLocalTrips();
    return trips.find((t) => t.id === tripId) || null;
  },

  async createTrip(tripData: Omit<Trip, 'id' | 'created_at' | 'updated_at'>): Promise<Trip> {
    const newTrip: Trip = {
      ...tripData,
      id: 'trip_' + Date.now(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      const { data, error } = await insforge.database
        .from('trips')
        .insert([newTrip]);
      if (!error && data && data[0]) {
        const created = data[0];
        const all = this.getLocalTrips();
        this.setLocalTrips([created, ...all]);
        return created;
      }
    } catch {
      // ignore
    }

    const all = this.getLocalTrips();
    this.setLocalTrips([newTrip, ...all]);
    return newTrip;
  },

  async updateTrip(tripId: string, updates: Partial<Trip>): Promise<Trip | null> {
    try {
      const { data, error } = await insforge.database
        .from('trips')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', tripId);
      if (!error && data && data[0]) {
        const updated = data[0];
        const all = this.getLocalTrips().map((t) => (t.id === tripId ? updated : t));
        this.setLocalTrips(all);
        return updated;
      }
    } catch {
      // ignore
    }

    const all = this.getLocalTrips().map((t) => (t.id === tripId ? { ...t, ...updates, updated_at: new Date().toISOString() } : t));
    this.setLocalTrips(all);
    return all.find((t) => t.id === tripId) || null;
  },

  async deleteTrip(tripId: string): Promise<boolean> {
    try {
      await insforge.database.from('trips').delete().eq('id', tripId);
    } catch {
      // ignore
    }
    const all = this.getLocalTrips().filter((t) => t.id !== tripId);
    this.setLocalTrips(all);
    return true;
  },

  async getStats(userId?: string): Promise<TripStats> {
    const trips = await this.getTrips(userId);
    const upcoming = trips.filter((t) => t.status === 'upcoming' || t.status === 'planning').length;
    const completed = trips.filter((t) => t.status === 'completed').length;
    const totalSpent = trips.reduce((acc, t) => acc + (t.status === 'completed' ? t.budget : t.budget * 0.4), 0);

    return {
      totalTrips: trips.length,
      upcomingTrips: upcoming,
      completedTrips: completed,
      totalSpent,
      placesVisited: completed * 3 + (trips.length > 0 ? 2 : 0),
    };
  }
};
