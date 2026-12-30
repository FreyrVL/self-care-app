
import { supabase } from '@/lib/supabase';
import { Session } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useState } from 'react';

type AuthContextType = {
  session: Session | null;      // Either the authenticated session or null
  isLoading: boolean;           // Is the session still being loaded or not
  userId: string | null        // Directly expose userId to shorten code in other places
  signOut: () => Promise<void>; // A function to log out the user
};

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  // Restore session from storage
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      if (session) setUserId(session.user.id);

      if (event === 'INITIAL_SESSION') {
        // Session established, session no longer loading
        setIsLoading(false);
      }
    });

    // Remove now unused listener
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Function to log out user
  async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }
  }

  // Wraps React components to provide context with auth session & a way to log out to them
  return (
    <AuthContext.Provider value={{ session, isLoading, userId, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for accessing the authentication context
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }

  return context;
}
