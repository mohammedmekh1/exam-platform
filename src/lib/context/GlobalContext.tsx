'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { createSPASaaSClientAuthenticated as createSPASaaSClient } from '@/lib/supabase/client';

export type UserRole = 'owner' | 'admin' | 'teacher' | 'student';
export type UserPlan = 'free' | 'pro' | 'enterprise';

export type User = {
  id:            string;
  email:         string;
  full_name:     string | null;
  role:          UserRole;
  plan:          UserPlan;
  is_admin:      boolean;
  is_active:     boolean;
  avatar_url:    string | null;
  registered_at: Date;
};

interface GlobalContextType {
  loading:     boolean;
  user:        User | null;
  refetchUser: () => Promise<void>;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const loadData = useCallback(async () => {
    try {
      const supabase = await createSPASaaSClient();
      const client = supabase.getSupabaseClient();

      // 🔍 Debug: Start
      console.log('[GlobalContext] Starting loadData...');

      const { data: { user: authUser } } = await client.auth.getUser();
      if (!authUser) {
        console.warn('[GlobalContext] No authenticated user');
        throw new Error('Not authenticated');
      }

      console.log('[GlobalContext] Auth user:', {
        id: authUser.id,
        email: authUser.email,
      });

      // 🔍 Fetch profile with explicit error handling
      const { data: profile, error: profileError } = await client
        .from('profiles')
        .select('id, role, full_name, plan, is_admin, is_active, avatar_url')
        .eq('id', authUser.id)
        .maybeSingle();

      if (profileError) {
        console.error('[GlobalContext] Profile fetch error:', profileError);
      }

      console.log('[GlobalContext] Profile result:', {
        profile: profile,
        profileRole: profile?.role,
        profileRoleType: typeof profile?.role,
        profileIsNull: profile === null,
        hasRole: !!profile?.role,
      });

      // 🔍 Determine final role with fallback
      const finalRole: UserRole = 
        profile?.role && ['owner','admin','teacher','student'].includes(profile.role) 
          ? (profile.role as UserRole) 
          : 'student';

      console.log('[GlobalContext] Final role assignment:', {
        dbRole: profile?.role,
        finalRole: finalRole,
        usingFallback: !profile?.role || !['owner','admin','teacher','student'].includes(profile.role),
      });

      // 🔍 Create user object
      const newUser: User = {
        id: authUser.id,
        email: authUser.email!,
        full_name: profile?.full_name ?? null,
        role: finalRole,
        plan: (profile?.plan as UserPlan) ?? 'free',
        is_admin: profile?.is_admin ?? false,
        is_active: profile?.is_active ?? true,
        avatar_url: profile?.avatar_url ?? null,
        registered_at: authUser.created_at ? new Date(authUser.created_at) : new Date(),
      };

      console.log('[GlobalContext] Setting user:', {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
      });

      setUser(newUser);

    } catch (err) {
      console.error('[GlobalContext] Error in loadData:', err);
      setUser(null);
    } finally {
      setLoading(false);
      console.log('[GlobalContext] loadData completed, loading=false');
    }
  }, []);

  useEffect(() => { 
    console.log('[GlobalContext] useEffect: calling loadData');
    loadData(); 
  }, [loadData]);

  return (
    <GlobalContext.Provider value={{ loading, user, refetchUser: loadData }}>
      {children}
    </GlobalContext.Provider>
  );
}

export const useGlobal = () => {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error('useGlobal must be used within GlobalProvider');
  return ctx;
};

// Role helpers
export const isOwner = (u: User | null) => u?.role === 'owner';
export const isAdmin = (u: User | null) => u?.role === 'owner' || u?.role === 'admin';
export const isTeacher = (u: User | null) => u?.role === 'teacher' || isAdmin(u);
export const isStudent = (u: User | null) => u?.role === 'student';
export const isPro = (u: User | null) => u?.plan === 'pro' || u?.plan === 'enterprise';