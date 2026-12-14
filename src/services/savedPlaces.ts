import { insforge } from './insforge';
import { SavedPlace, Destination } from '../types';
import { fallbackDestinations } from './destinations';

const LOCAL_SAVED_KEY = 'travelmate_cached_saved_places';

export const initialSavedPlaces: SavedPlace[] = [
  {
    id: 'sp-1',
    user_id: 'usr_demo',
    destination_id: 'd1',
    notes: 'Must book luxury sunset houseboat on Vembanad lake!',
    created_at: new Date().toISOString(),
    destination: fallbackDestinations[0],
  },
  {
    id: 'sp-2',
    user_id: 'usr_demo',
    destination_id: 'd14',
    notes: 'Dream trip for autumn 2026! Want to visit Akihabara & teamLab Planets.',
    created_at: new Date().toISOString(),
    destination: fallbackDestinations[13],
  }
];

export const savedPlacesService = {
  getLocalSaved(): SavedPlace[] {
    const raw = localStorage.getItem(LOCAL_SAVED_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_SAVED_KEY, JSON.stringify(initialSavedPlaces));
      return initialSavedPlaces;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialSavedPlaces;
    }
  },

  setLocalSaved(places: SavedPlace[]) {
    localStorage.setItem(LOCAL_SAVED_KEY, JSON.stringify(places));
  },

  async getSavedPlaces(userId?: string): Promise<SavedPlace[]> {
    try {
      let query = insforge.database.from('saved_places').select('*, destination:destinations(*)');
      if (userId) {
        query = query.eq('user_id', userId);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch {
      // ignore
    }
    return this.getLocalSaved();
  },

  async savePlace(userId: string, destinationId: string, destination?: Destination, notes?: string): Promise<SavedPlace> {
    const newPlace: SavedPlace = {
      id: 'sp_' + Date.now(),
      user_id: userId,
      destination_id: destinationId,
      notes: notes || 'Saved from explore page',
      created_at: new Date().toISOString(),
      destination: destination || fallbackDestinations.find((d) => d.id === destinationId),
    };

    try {
      await insforge.database.from('saved_places').insert([{
        id: newPlace.id,
        user_id: userId,
        destination_id: destinationId,
        notes: newPlace.notes,
      }]);
    } catch {
      // ignore
    }

    const all = this.getLocalSaved();
    const existingIndex = all.findIndex((s) => s.destination_id === destinationId);
    if (existingIndex >= 0) {
      all[existingIndex] = newPlace;
    } else {
      all.unshift(newPlace);
    }
    this.setLocalSaved(all);
    return newPlace;
  },

  async removeSavedPlace(destinationId: string): Promise<boolean> {
    try {
      await insforge.database.from('saved_places').delete().eq('destination_id', destinationId);
    } catch {
      // ignore
    }
    const all = this.getLocalSaved().filter((s) => s.destination_id !== destinationId);
    this.setLocalSaved(all);
    return true;
  },

  isSaved(destinationId: string): boolean {
    const all = this.getLocalSaved();
    return all.some((s) => s.destination_id === destinationId);
  }
};
