
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState { 
    token: string | null; 
    user: { id: string; name: string | null } | null; 
    checkLoggedIn: boolean 
} 

const loadUserFromStorage = (): { id: string; name: string | null } | null => {
  try {
    const userData = localStorage.getItem('authUser');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Failed to load user from localStorage:', error);
    return null;
  }
};

const saveUserToStorage = (user: { id: string; name: string | null } | null): void => {
  try {
    if (user) {
      localStorage.setItem('authUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('authUser');
    }
  } catch (error) {
    console.error('Failed to save user to localStorage:', error);
  }
};

const initialState: AuthState = { 
    token: null, 
    user: loadUserFromStorage(),
    checkLoggedIn: false, 
}; 

const authSlice = createSlice({ 
    name: "auth", 
    initialState, 
    reducers: { 
        setToken: (state, action: PayloadAction<string | null>) => { 
            state.token = action.payload; 
        }, 
        setUser: (state, action: PayloadAction<{ id: string; name: string | null } | null>) => { 
            state.user = action.payload;
            saveUserToStorage(action.payload);
        }, 
        clearAuth: (state) => { 
            state.token = null; 
            state.user = null;
            saveUserToStorage(null);
        }, 
        updateCheckLoggedIn: (state, { payload }) => { 
            state.checkLoggedIn = payload;
        }, 
    }, 
}); 

export const { setToken, setUser, clearAuth, updateCheckLoggedIn } = authSlice.actions; 

export default authSlice.reducer;