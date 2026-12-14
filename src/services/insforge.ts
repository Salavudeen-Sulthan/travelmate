import { createClient } from '@insforge/sdk';

const baseUrl = import.meta.env.VITE_INSFORGE_BASE_URL || 'https://w65h4ifn.us-east.insforge.app';
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY || 'ik_e0e2297f007daaee7cc0f1084fc3a5c2';

export const insforge = createClient({
  baseUrl,
  anonKey,
});
