import { useState, useCallback, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const AUTH_KEY = 'abu-auth';

export function useAuth() {
  const [state, setState] = useState<AuthState>(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      if (saved) {
        const user = JSON.parse(saved);
        return { user, isAuthenticated: true };
      }
    } catch { /* ignore */ }
    return { user: null, isAuthenticated: false };
  });

  useEffect(() => {
    if (state.user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(state.user));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [state.user]);

  const login = useCallback((email: string, password: string): boolean => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const userData: User = { id: user.id, name: user.name, email: user.email };
      setState({ user: userData, isAuthenticated: true });
      return true;
    }
    return false;
  }, []);

  const register = useCallback((name: string, email: string, password: string): boolean => {
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      return false;
    }
    const newUser = { id: Date.now().toString(), name, email, password };
    users.push(newUser);
    saveUsers(users);
    const userData: User = { id: newUser.id, name: newUser.name, email: newUser.email };
    setState({ user: userData, isAuthenticated: true });
    return true;
  }, []);

  const logout = useCallback(() => {
    setState({ user: null, isAuthenticated: false });
    localStorage.removeItem(AUTH_KEY);
  }, []);

  return {
    ...state,
    login,
    register,
    logout,
  };
}

interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

function getUsers(): StoredUser[] {
  try {
    const data = localStorage.getItem('abu-users');
    return data ? JSON.parse(data) : getDefaultUsers();
  } catch {
    return getDefaultUsers();
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem('abu-users', JSON.stringify(users));
}

function getDefaultUsers(): StoredUser[] {
  const defaultUsers = [
    { id: '1', name: 'Демо Пользователь', email: 'demo@abu.com', password: 'demo123' },
  ];
  saveUsers(defaultUsers);
  return defaultUsers;
}
