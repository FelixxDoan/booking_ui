import { create } from "zustand";
import type { AuthState } from "../../features/auth/types/auth.types";
import {
  getAuthToken,
  removeAuthToken,
  setAuthToken,
} from "../../features/auth/utils/tokenStorage";
import { meApi } from "../../features/auth/api/auth.api";

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: getAuthToken(),
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => {
    set({
      user,
      isAuthenticated: Boolean(user),
    });
  },

  setAccessToken: (accessToken) => {
    if (accessToken) {
      setAuthToken(accessToken);
    } else {
      removeAuthToken();
    }

    set({
      accessToken,
    });
  },

  setLoading: (isLoading) => {
    set({
      isLoading,
    });
  },

  logout: () => {
    removeAuthToken();
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  bootstrapAuth: async () => {
    const token = getAuthToken();
    if (!token) {
      set({ isLoading: false });
      get().logout();
      return;
    }

    try {
      const res = await meApi();
      if (!res.success || !res.data) {
        get().logout();
        return;
      }
      get().setUser(res.data);
      get().setAccessToken(token);

    } catch (error) {
      console.log("get me failed:", error);

      get().logout();
    } finally {
      set({ isLoading: false });
    }
  },
}));
