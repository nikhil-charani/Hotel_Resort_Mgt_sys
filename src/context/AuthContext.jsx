import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../api/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Clear session data on logout or expiry
  const logout = useCallback(async () => {
    const storedRefresh = localStorage.getItem('refreshToken');
    if (storedRefresh) {
      try {
        await authService.logout(storedRefresh);
      } catch (e) {
        // Ignore network failures on logout
      }
    }
    localStorage.removeItem('refreshToken');
    setAccessToken(null);
    setUser(null);
    setAuthError(null);
  }, []);

  // RESTORE SESSION ON MOUNT
  const restoreSession = useCallback(async () => {
    const storedRefresh = localStorage.getItem('refreshToken');
    if (!storedRefresh) {
      setLoading(false);
      return;
    }

    try {
      // 1. Get new access token
      const refreshResult = await authService.refresh(storedRefresh);
      const newAccess = refreshResult.data.accessToken;
      const newRefresh = refreshResult.data.refreshToken;
      
      setAccessToken(newAccess);
      if (newRefresh) {
        localStorage.setItem('refreshToken', newRefresh);
      }

      // 2. Load user details
      const userResult = await authService.getMe(newAccess);
      setUser(userResult.data.user);
    } catch (error) {
      console.warn('Session restoration failed:', error.message);
      // Auto logout if refresh token expired/failed
      await logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // LOGIN FLOW
  const login = async (email, password, requestedRole) => {
    setAuthError(null);
    try {
      const response = await authService.login(email, password, requestedRole);
      const { user: loggedUser, accessToken: access, refreshToken: refresh } = response.data;
      
      setAccessToken(access);
      setUser(loggedUser);
      localStorage.setItem('refreshToken', refresh);
      return loggedUser;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    }
  };

  // REGISTER FLOW
  const register = async (fullName, email, phone, password, confirmPassword) => {
    setAuthError(null);
    try {
      const response = await authService.register(fullName, email, phone, password, confirmPassword);
      const { user: registeredUser, accessToken: access, refreshToken: refresh } = response.data;
      
      setAccessToken(access);
      setUser(registeredUser);
      localStorage.setItem('refreshToken', refresh);
      return registeredUser;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    }
  };

  // UPDATE CONTACT DETAILS
  const updateProfile = async (fullName, phone) => {
    if (!accessToken) throw new Error('Not authenticated');
    try {
      const response = await authService.updateProfile(accessToken, fullName, phone);
      setUser(response.data.user);
      return response.data.user;
    } catch (error) {
      if (error.message === 'Access token expired') {
        // Attempt token recovery
        await restoreSession();
      }
      throw error;
    }
  };

  // CHANGE PASSWORD
  const changePassword = async (currentPassword, newPassword, confirmPassword) => {
    if (!accessToken) throw new Error('Not authenticated');
    try {
      await authService.changePassword(accessToken, currentPassword, newPassword, confirmPassword);
    } catch (error) {
      if (error.message === 'Access token expired') {
        await restoreSession();
      }
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{
      accessToken,
      user,
      loading,
      authError,
      login,
      register,
      logout,
      updateProfile,
      changePassword,
      restoreSession
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
