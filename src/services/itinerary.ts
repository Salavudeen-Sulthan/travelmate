import { insforge } from './insforge';
import { ItineraryItem, ActivityCategory } from '../types';

const LOCAL_ITINERARY_KEY = 'travelmate_cached_itinerary';

export const initialItinerary: ItineraryItem[] = [
  {
    id: 'itin-k1',
    trip_id: 'trip-kerala-01',
    day_number: 1,
    date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    time: '09:30 AM',
    title: 'Arrival in Kochi & Scenic Drive to Munnar',
    description: 'Arrive at Cochin International Airport and embark on a picturesque 3.5 hour mountain drive past Cheeyappara Waterfalls.',
    location: 'Kochi to Munnar Highway',
    category: 'transport',
    estimated_cost: 2500,
    duration: '4 hours',
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'itin-k2',
    trip_id: 'trip-kerala-01',
    day_number: 1,
    date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    time: '02:00 PM',
    title: 'Check-in at Hilltop Tea Estate Resort',
    description: 'Welcome fresh cardamom tea, room check-in overlooking rolling mist-covered valleys.',
    location: 'Munnar Hills',
    category: 'hotel',
    estimated_cost: 3500,
    duration: '2 hours',
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'itin-k3',
    trip_id: 'trip-kerala-01',
    day_number: 1,
    date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    time: '05:30 PM',
    title: 'Sunset Tea Plantation Walk & Tea Tasting',
    description: 'Guided stroll through century-old tea gardens and sample orthodox green and black tea brews.',
    location: 'Tata Tea Museum Munnar',
    category: 'activity',
    estimated_cost: 300,
    duration: '2 hours',
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'itin-k4',
    trip_id: 'trip-kerala-01',
    day_number: 2,
    date: new Date(Date.now() + 86400000 * 6).toISOString().split('T')[0],
    time: '08:00 AM',
    title: 'Eravikulam National Park Nilgiri Tahr Safari',
    description: 'Morning trek to see the endangered Nilgiri mountain goat and panoramic views of Anamudi peak.',
    location: 'Eravikulam National Park',
    category: 'attraction',
    estimated_cost: 450,
    duration: '3 hours',
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'itin-k5',
    trip_id: 'trip-kerala-01',
    day_number: 2,
    date: new Date(Date.now() + 86400000 * 6).toISOString().split('T')[0],
    time: '01:30 PM',
    title: 'Traditional Kerala Sadya Lunch on Plantain Leaf',
    description: 'Feast of 20+ vegetarian delicacies including avial, thoran, sambar, payasam, and red rice.',
    location: 'Saravana Bhavan / Local Village Kitchen',
    category: 'food',
    estimated_cost: 600,
    duration: '1.5 hours',
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'itin-k6',
    trip_id: 'trip-kerala-01',
    day_number: 3,
    date: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
    time: '12:00 PM',
    title: 'Alleppey Private Houseboat Check-in & Backwaters Cruise',
    description: 'Board traditional kettuvallam wooden houseboat. Cruise through Vembanad Lake canals with freshly prepared Karimeen fish fry.',
    location: 'Alleppey Punnamada Jetty',
    category: 'attraction',
    estimated_cost: 8500,
    duration: 'Overnight',
    completed: false,
    created_at: new Date().toISOString(),
  }
];

export const itineraryService = {
  getLocalItems(): ItineraryItem[] {
    const raw = localStorage.getItem(LOCAL_ITINERARY_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_ITINERARY_KEY, JSON.stringify(initialItinerary));
      return initialItinerary;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialItinerary;
    }
  },

  setLocalItems(items: ItineraryItem[]) {
    localStorage.setItem(LOCAL_ITINERARY_KEY, JSON.stringify(items));
  },

  async getItinerary(tripId: string): Promise<ItineraryItem[]> {
    try {
      const { data, error } = await insforge.database
        .from('itinerary_items')
        .select('*')
        .eq('trip_id', tripId)
        .order('day_number', { ascending: true })
        .order('time', { ascending: true });
      if (!error && data && data.length > 0) {
        // Merge into local cache
        const others = this.getLocalItems().filter((i) => i.trip_id !== tripId);
        this.setLocalItems([...others, ...data]);
        return data;
      }
    } catch {
      // ignore
    }
    return this.getLocalItems().filter((i) => i.trip_id === tripId);
  },

  async addItem(item: Omit<ItineraryItem, 'id' | 'created_at'>): Promise<ItineraryItem> {
    const newItem: ItineraryItem = {
      ...item,
      id: 'itin_' + Date.now(),
      created_at: new Date().toISOString(),
    };
    try {
      const { data, error } = await insforge.database
        .from('itinerary_items')
        .insert([newItem]);
      if (!error && data && data[0]) {
        const created = data[0];
        const all = this.getLocalItems();
        this.setLocalItems([...all, created]);
        return created;
      }
    } catch {
      // ignore
    }

    const all = this.getLocalItems();
    this.setLocalItems([...all, newItem]);
    return newItem;
  },

  async updateItem(itemId: string, updates: Partial<ItineraryItem>): Promise<ItineraryItem | null> {
    try {
      const { data, error } = await insforge.database
        .from('itinerary_items')
        .update(updates)
        .eq('id', itemId);
      if (!error && data && data[0]) {
        const updated = data[0];
        const all = this.getLocalItems().map((i) => (i.id === itemId ? updated : i));
        this.setLocalItems(all);
        return updated;
      }
    } catch {
      // ignore
    }

    const all = this.getLocalItems().map((i) => (i.id === itemId ? { ...i, ...updates } : i));
    this.setLocalItems(all);
    return all.find((i) => i.id === itemId) || null;
  },

  async deleteItem(itemId: string): Promise<boolean> {
    try {
      await insforge.database.from('itinerary_items').delete().eq('id', itemId);
    } catch {
      // ignore
    }
    const all = this.getLocalItems().filter((i) => i.id !== itemId);
    this.setLocalItems(all);
    return true;
  },

  async toggleComplete(itemId: string): Promise<ItineraryItem | null> {
    const item = this.getLocalItems().find((i) => i.id === itemId);
    if (!item) return null;
    return this.updateItem(itemId, { completed: !item.completed });
  },

  async generateStructuredItinerary(
    tripId: string,
    destinationName: string,
    daysCount: number = 3,
    interests: string[] = ['Nature', 'Culture', 'Food']
  ): Promise<ItineraryItem[]> {
    const categories: ActivityCategory[] = ['attraction', 'food', 'hotel', 'transport', 'activity', 'shopping'];
    const generated: ItineraryItem[] = [];

    for (let day = 1; day <= daysCount; day++) {
      // Morning
      generated.push({
        id: `itin_gen_${tripId}_d${day}_1`,
        trip_id: tripId,
        day_number: day,
        time: '08:30 AM',
        title: day === 1 ? `Arrival in ${destinationName} & Welcome Breakfast` : `Day ${day} Morning Adventure & Sightseeing`,
        description: `Explore the top iconic morning landmark and enjoy authentic local breakfast specialties.`,
        location: `${destinationName} Center`,
        category: day === 1 ? 'hotel' : 'attraction',
        estimated_cost: 800,
        duration: '2.5 hours',
        completed: false,
        created_at: new Date().toISOString(),
      });

      // Afternoon
      generated.push({
        id: `itin_gen_${tripId}_d${day}_2`,
        trip_id: tripId,
        day_number: day,
        time: '01:00 PM',
        title: `Authentic Regional Lunch & Cultural Immersion`,
        description: `Taste local traditional delicacies followed by visits to art galleries, historic temples or vibrant markets matching your interests (${interests.slice(0, 2).join(', ')}).`,
        location: `${destinationName} Old Town`,
        category: 'food',
        estimated_cost: 650,
        duration: '2 hours',
        completed: false,
        created_at: new Date().toISOString(),
      });

      // Evening
      generated.push({
        id: `itin_gen_${tripId}_d${day}_3`,
        trip_id: tripId,
        day_number: day,
        time: '05:30 PM',
        title: `Sunset Viewpoint, Stroll & Dinner Experience`,
        description: `Relax at a scenic overlook or waterfront, followed by a delightful dinner at a top-rated restaurant.`,
        location: `${destinationName} Scenic Point`,
        category: 'activity',
        estimated_cost: 1200,
        duration: '3 hours',
        completed: false,
        created_at: new Date().toISOString(),
      });
    }

    try {
      await insforge.database.from('itinerary_items').insert(generated);
    } catch {
      // ignore
    }

    const all = this.getLocalItems().filter((i) => i.trip_id !== tripId);
    this.setLocalItems([...all, ...generated]);
    return generated;
  }
};
