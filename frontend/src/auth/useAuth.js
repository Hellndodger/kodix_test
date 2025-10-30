import { useContext } from 'react';
import AuthContext from './AuthContext';

/**
 * useAuth
 *
 * Small convenience hook that exposes the AuthContext value. Use this inside
 * function components to access `token`, `user`, `login`, `logout`, and `isAuthenticated`.
 *
 * @returns {object} auth context value
 */
export function useAuth() {
  return useContext(AuthContext);
}

export default useAuth;
