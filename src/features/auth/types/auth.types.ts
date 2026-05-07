export type Role = "STUDENT" | "TUTOR" | "ADMIN";

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  role: Role;
};

export type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  bootstrapAuth: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  setAccessToken: (accessToken: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  logout: () => void;
};

export type FormInput = {
  fullName: string;
  email: string;
  password: string;
};
