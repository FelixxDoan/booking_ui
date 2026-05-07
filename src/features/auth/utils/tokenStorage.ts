import { AUTH_TOKEN_KEY } from "../constants/auth.constants";

export const getAuthToken = () => localStorage.getItem(AUTH_TOKEN_KEY)

export const setAuthToken = (token: string) => {
    localStorage.setItem(AUTH_TOKEN_KEY, token)
} 

export const removeAuthToken =() => localStorage.removeItem(AUTH_TOKEN_KEY)