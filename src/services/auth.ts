import { insforge } from './insforge';
import { UserProfile } from '../types';

const LOCAL_USER_KEY = 'travelmate_active_user';
const LOCAL_PROFILE_KEY = 'travelmate_active_profile';

export const authService = {
  async getCurrentSession() {
    try {
      const { data, error } = await (insforge.auth as any).getCurrentUser?.();
      if (!error && data?.user) {
        return data.user;
      }
    } catch {
      // ignore
    }
    const stored = localStorage.getItem(LOCAL_USER_KEY);
    return stored ? JSON.parse(stored) : null;
  },

  async signUp(email: string, password: string, fullName: string) {
    try {
      const { data, error } = await (insforge.auth as any).signUp({
        email,
        password,
        name: fullName,
      });
      if (error) throw error;
      const user = data?.user || { id: 'usr_' + Date.now(), email, name: fullName };
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
      
      // Initialize profile
      const defaultProfile: UserProfile = {
        user_id: user.id || 'usr_' + Date.now(),
        full_name: fullName,
        email: email,
        avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(fullName)}`,
        home_city: 'Chennai, India',
        travel_style: 'Adventure',
        budget_preference: 'Moderate',
        favorite_destinations: ['Kerala Backwaters & Hills', 'Tokyo Neon & Tradition'],
      };
      await this.updateProfile(defaultProfile);
      return { user, profile: defaultProfile };
    } catch {
      // Fallback for immediate offline / test demo
      const user = { id: 'usr_' + Date.now(), email, name: fullName };
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
      const defaultProfile: UserProfile = {
        user_id: user.id,
        full_name: fullName,
        email: email,
        avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(fullName)}`,
        home_city: 'Chennai, India',
        travel_style: 'Adventure',
        budget_preference: 'Moderate',
        favorite_destinations: ['Kerala Backwaters & Hills'],
      };
      localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(defaultProfile));
      return { user, profile: defaultProfile };
    }
  },

  async signIn(email: string, password: string) {
    try {
      const { data, error } = await (insforge.auth as any).signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      const user = data?.user || { id: 'usr_logged_in', email, name: email.split('@')[0] };
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
      const profile = await this.getProfile(user.id);
      return { user, profile };
    } catch {
      // Fallback login
      const name = email.split('@')[0].replace('.', ' ');
      const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
      const user = { id: 'usr_demo', email, name: formattedName };
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
      const profile = await this.getProfile(user.id);
      return { user, profile };
    }
  },

  async signOut() {
    try {
      await (insforge.auth as any).signOut();
    } catch {
      // ignore
    }
    localStorage.removeItem(LOCAL_USER_KEY);
    localStorage.removeItem(LOCAL_PROFILE_KEY);
  },

  async getProfile(userId: string): Promise<UserProfile> {
    try {
      const { data, error } = await insforge.database
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();
      if (!error && data) {
        localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(data));
        return data;
      }
    } catch {
      // ignore
    }
    const cached = localStorage.getItem(LOCAL_PROFILE_KEY);
    if (cached) return JSON.parse(cached);

    const fallback: UserProfile = {
      user_id: userId,
      full_name: 'Alex Traveler',
      email: 'alex@travelmate.ai',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      home_city: 'Chennai, India',
      travel_style: 'Adventure',
      budget_preference: 'Moderate',
      favorite_destinations: ['Kerala Backwaters & Hills', 'Tokyo Neon & Tradition', 'Goa Beaches & Heritage'],
    };
    return fallback;
  },

  async updateProfile(profile: Partial<UserProfile> & { user_id: string }): Promise<UserProfile> {
    const existing = await this.getProfile(profile.user_id);
    const updated: UserProfile = {
      ...existing,
      ...profile,
      updated_at: new Date().toISOString(),
    };
    try {
      await insforge.database.from('profiles').upsert([updated]);
    } catch {
      // ignore
    }
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(updated));
    return updated;
  }
};
