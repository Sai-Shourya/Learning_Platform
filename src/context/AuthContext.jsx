import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MOCK_USERS } from '../data/mockUsers';
import { getStorageItem, setStorageItem } from '../utils/helpers';

const AuthContext = createContext(null);

const USERS_KEY = 'learnspace_users_v1';
const SESSION_KEY = 'learnspace_session_user_id_v1';

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => getStorageItem(USERS_KEY, MOCK_USERS));
  const [currentUserId, setCurrentUserId] = useState(() => getStorageItem(SESSION_KEY, null));

  useEffect(() => {
    setStorageItem(USERS_KEY, users);
  }, [users]);

  useEffect(() => {
    setStorageItem(SESSION_KEY, currentUserId);
  }, [currentUserId]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || null,
    [users, currentUserId]
  );

  // Designed to mirror future GraphQL login mutation signature
  const login = ({ email, password }) => {
    const normalized = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalized);
    if (!found) {
      return { success: false, error: 'No account found with that email address.' };
    }
    if (found.password !== password) {
      return { success: false, error: 'Incorrect password. Try "password123" for demo accounts.' };
    }
    setCurrentUserId(found.id);
    return { success: true, user: found };
  };

  // Designed to mirror future GraphQL register mutation signature
  const signup = ({ name, email, password, role }) => {
    const normalized = email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalized);
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `${role}-${Date.now()}`,
      name: name.trim(),
      email: normalized,
      password,
      role,
      avatarColor: role === 'teacher' ? '#0FAF9A' : '#6C4CF1',
      bio:
        role === 'teacher'
          ? 'Educator on LearnSpace sharing practical, project-driven courses.'
          : 'Lifelong learner exploring new technical skills on LearnSpace.',
      joinedAt: new Date().toISOString().split('T')[0],
      ...(role === 'teacher'
        ? { title: 'Course Instructor' }
        : { learningGoal: '8 hours / week' }),
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    return { success: true, user: newUser };
  };

  const loginAsDemo = (role) => {
    const targetId = role === 'teacher' ? 'teacher-1' : 'student-1';
    const demoUser = users.find((u) => u.id === targetId) || users.find((u) => u.role === role);
    if (demoUser) {
      setCurrentUserId(demoUser.id);
      return { success: true, user: demoUser };
    }
    return { success: false };
  };

  const updateProfile = (updates) => {
    if (!currentUser) return null;
    const updatedUser = { ...currentUser, ...updates };
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    return updatedUser;
  };

  const logout = () => {
    setCurrentUserId(null);
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        isAuthenticated: Boolean(currentUser),
        login,
        signup,
        loginAsDemo,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
