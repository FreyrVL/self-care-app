import 'expo-sqlite/localStorage/install';
import 'react-native-url-polyfill/auto';

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabasePublishableKey =
  process.env.EXPO_PUBLIC_SUPABASE_KEY

// Check that the environment variables exist.
if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('Supabase environment variables are missing.');
}

const authStorage = {
  getItem: async (key: string) => {
    return globalThis.localStorage?.getItem(key) ?? null;
  },

  setItem: async (key: string, value: string) => {
    globalThis.localStorage?.setItem(key, value);
  },

  removeItem: async (key: string) => {
    globalThis.localStorage?.removeItem(key);
  },
};


// Create one shared Supabase client.
export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  {
    auth: {
      storage: authStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);
