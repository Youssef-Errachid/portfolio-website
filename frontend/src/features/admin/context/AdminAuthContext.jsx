import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { fetchCurrentAdmin, loginAdmin } from '../services/adminApi';
import { getStoredToken, storeToken } from '../services/http';

export const AdminAuthContext = createContext(null);

const USER_KEY = 'portfolio_admin_user';

function readCachedUser() {
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function cacheUser(user) {
  try {
    if (user) window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    else window.localStorage.removeItem(USER_KEY);
  } catch {
    // ignore storage errors
  }
}

export function AdminAuthProvider({ children }) {
  const initialToken = getStoredToken();
  const [token, setToken] = useState(initialToken);
  const [user, setUser] = useState(initialToken ? readCachedUser() : null);
  const [initializing, setInitializing] = useState(Boolean(initialToken));

  const clearSession = useCallback(() => {
    storeToken(null);
    cacheUser(null);
    setToken(null);
    setUser(null);
  }, []);

  // Validate a persisted token once on load so a stale/expired session does
  // not leave an admin toolbar visible.
  useEffect(() => {
    if (!initialToken) return undefined;
    let alive = true;
    fetchCurrentAdmin(initialToken)
      .then((me) => {
        if (!alive) return;
        setUser(me);
        cacheUser(me);
        setInitializing(false);
      })
      .catch((err) => {
        if (!alive) return;
        // Only an explicit 401 invalidates the persisted session. Transient
        // network/5xx errors keep the cached admin signed in; the next
        // authenticated request will still be rejected server-side if the
        // token is no longer valid.
        if (err?.status === 401) clearSession();
        setInitializing(false);
      });
    return () => { alive = false; };
  }, [initialToken, clearSession]);

  // Any authenticated request returning 401 clears the local session.
  useEffect(() => {
    const onUnauthorized = () => clearSession();
    window.addEventListener('portfolio:admin-unauthorized', onUnauthorized);
    return () => window.removeEventListener('portfolio:admin-unauthorized', onUnauthorized);
  }, [clearSession]);

  const login = useCallback(async (username, password) => {
    const data = await loginAdmin(username, password);
    storeToken(data.token);
    cacheUser(data.user);
    setToken(data.token);
    setUser(data.user);
    setInitializing(false);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const value = useMemo(() => ({
    token,
    user,
    initializing,
    isAuthenticated: Boolean(token && user),
    login,
    logout,
  }), [token, user, initializing, login, logout]);

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}
