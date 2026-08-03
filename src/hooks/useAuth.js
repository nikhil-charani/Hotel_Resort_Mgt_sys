import { useAuthContext } from '../context/AuthContext';

/**
 * Custom hook to consume AuthContext operations.
 * Isolates state fetching from components to follow SOLID.
 */
export default function useAuth() {
  const {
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
  } = useAuthContext();

  return {
    accessToken,
    user,
    role: user?.role || null,
    isAuthenticated: !!accessToken,
    loading,
    authError,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    restoreSession
  };
}
