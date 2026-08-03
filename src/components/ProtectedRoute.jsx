import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

/**
 * Route protection wrapper.
 * Enforces session verification and role-based access.
 */
export default function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, role, loading, user } = useAuth();
  const location = useLocation();

  // Show a premium loading spinner while session recovery is active
  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-gold-500"></div>
        <p className="text-gold-500 font-serif tracking-widest text-xs uppercase animate-pulse">Loading Portal Access...</p>
      </div>
    );
  }

  // Redirect to login page if not signed in
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Enforce role-based path protection if specified
  if (allowedRoles && !allowedRoles.includes(role)) {
    console.warn(`Unauthorized role access: requested scope [${allowedRoles.join(', ')}], current role is ${role}`);
    return <Navigate to={`/dashboard/${role}`} replace />;
  }

  return children;
}
