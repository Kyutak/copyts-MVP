import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { User } from './types';
import { createClient } from '@supabase/supabase-js';
import { Sparkles } from 'lucide-react'; // Import Sparkles for loading state

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables for frontend');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Start as loading to check session

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session) {
          const { user: supabaseUser } = session;
          const userName = supabaseUser.user_metadata?.name || supabaseUser.email?.split('@')[0] || 'Usuário';
          setUser({
            id: supabaseUser.id,
            name: userName.charAt(0).toUpperCase() + userName.slice(1),
            email: supabaseUser.email || '',
            plan: 'free', // Default to free plan for now
            copiesGenerated: 0, // Default
            maxCopies: 50 // Default
          });
        } else {
          setUser(null);
        }
        setIsLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        const { user: supabaseUser } = session;
        const userName = supabaseUser.user_metadata?.name || supabaseUser.email?.split('@')[0] || 'Usuário';
        setUser({
          id: supabaseUser.id,
          name: userName.charAt(0).toUpperCase() + userName.slice(1),
          email: supabaseUser.email || '',
          plan: 'free', // Default to free plan for now
          copiesGenerated: 0, // Default
          maxCopies: 50 // Default
        });
      }
      setIsLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      console.error('Login error:', error.message);
      alert(error.message); // Display error to user
    }
    setIsLoading(false);
  };

  const handleSignUp = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name,
        },
      },
    });
    if (error) {
      console.error('Sign up error:', error.message);
      alert(error.message);
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    setIsLoading(true);
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Logout error:', error.message);
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white animate-spin" />
          </div>
          <p className="text-gray-600 text-lg">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} onSignUp={handleSignUp} isLoading={isLoading} />;
  }

  return (
    <Dashboard user={user} onLogout={handleLogout} />
  );
}

export default App;