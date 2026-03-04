import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi, type LoginResponse, type RegisterResponse } from '../api/auth';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'ADMIN' | 'USER';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  updateUser: (user: Partial<User>) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const response: LoginResponse = await authApi.login(email, password);
          
          if (response.token) {
            localStorage.setItem('authToken', response.token);
          }
          
          const user: User = {
            id: response.user.id,
            email: response.user.email,
            name: response.user.name,
            role: response.user.role as 'ADMIN' | 'USER',
          };
          
          set({ user, isAuthenticated: true, isLoading: false });
          return true;
        } catch (error: any) {
          const errorMessage = error.response?.data?.error || '로그인 중 오류가 발생했습니다.';
          set({ error: errorMessage, isLoading: false });
          return false;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null });
        localStorage.removeItem('authToken');
      },

      register: async (email: string, password: string, name: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const response: RegisterResponse = await authApi.register(email, password, name);
          
          if (response.token) {
            localStorage.setItem('authToken', response.token);
          }
          
          const user: User = {
            id: response.user.id,
            email: response.user.email,
            name: response.user.name,
            role: response.user.role as 'ADMIN' | 'USER',
          };
          
          set({ user, isAuthenticated: true, isLoading: false });
          return true;
        } catch (error: any) {
          const errorMessage = error.response?.data?.error || '회원가입 중 오류가 발생했습니다.';
          set({ error: errorMessage, isLoading: false });
          return false;
        }
      },

      updateUser: (userData: Partial<User>) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...userData } });
        }
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);