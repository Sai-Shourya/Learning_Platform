import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  clearAuthToken,
  CURRENT_USER_QUERY,
  graphqlRequest,
  saveAuthToken,
} from '../api/graphql';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);
const TOKEN_KEY = 'learnspace_auth_token_v1';

export function AuthProvider({ children }) {
  const { addToast } = useToast();
  const [currentUser, setCurrentUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      setReady(true);
      return () => {
        active = false;
      };
    }

    graphqlRequest(CURRENT_USER_QUERY)
      .then(({ me }) => {
        if (!active) return;
        if (me) {
          setCurrentUser(me);
        } else {
          clearAuthToken();
        }
      })
      .catch((error) => {
        if (active) {
          addToast(`Unable to restore your session: ${error.message}`, 'error');
        }
      })
      .finally(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
    };
  }, [addToast]);

  const login = useCallback(async ({ email, password }) => {
    const { login: result } = await graphqlRequest(
      `mutation Login($email: String!, $password: String!) {
        login(email: $email, password: $password) { token user { id name email role avatarColor bio title learningGoal joinedAt } }
      }`,
      { email, password }
    );
    saveAuthToken(result.token);
    setCurrentUser(result.user);
    return result.user;
  }, []);

  const signup = useCallback(async ({ name, email, password, role }) => {
    const { signup: result } = await graphqlRequest(
      `mutation Signup($input: SignupInput!) {
        signup(input: $input) { token user { id name email role avatarColor bio title learningGoal joinedAt } }
      }`,
      { input: { name, email, password, role } }
    );
    saveAuthToken(result.token);
    setCurrentUser(result.user);
    return result.user;
  }, []);

  const updateProfile = useCallback(async (input) => {
    const { updateProfile: user } = await graphqlRequest(
      `mutation UpdateProfile($input: ProfileInput!) {
        updateProfile(input: $input) { id name email role avatarColor bio title learningGoal joinedAt }
      }`,
      { input }
    );
    setCurrentUser(user);
    return user;
  }, []);

  const logout = useCallback(() => {
    clearAuthToken();
    setCurrentUser(null);
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      ready,
      login,
      signup,
      updateProfile,
      logout,
    }),
    [currentUser, ready, login, signup, updateProfile, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
