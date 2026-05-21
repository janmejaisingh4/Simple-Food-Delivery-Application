import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AuthState } from "../types/navigation";

const AUTH_STORAGE_KEY = "@foodapp_user";

type AuthContextValue = {
  user: { name: string; email: string } | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({ user: null, loading: true });

  const restoreUser = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) {
        const user = JSON.parse(raw);
        setState({ user, loading: false });
      } else {
        setState((current) => ({ ...current, loading: false }));
      }
    } catch (error) {
      console.error("Failed to restore auth", error);
      setState((current) => ({ ...current, loading: false }));
    }
  }, []);

  useEffect(() => {
    restoreUser();
  }, [restoreUser]);

  const signIn = useCallback(async (email: string, password: string) => {
    const user = { name: "Foodie", email };
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    setState({ user, loading: false });
  }, []);

  const signUp = useCallback(async (name: string, email: string) => {
    const user = { name, email };
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    setState({ user, loading: false });
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
    setState({ user: null, loading: false });
  }, []);

  const value = useMemo(
    () => ({
      user: state.user,
      loading: state.loading,
      signIn,
      signUp,
      signOut
    }),
    [state.loading, state.user, signIn, signOut, signUp]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
