// Small wrapper around localStorage so a blocked storage never crashes the app.
const TOKEN_KEY = 'amw_token';
const USER_KEY = 'amw_user';

const safeGet = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSet = (key, value) => {
  try {
    if (value === null || value === undefined) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
};

export const storage = {
  getToken: () => safeGet(TOKEN_KEY),
  setToken: (token) => safeSet(TOKEN_KEY, token),
  getUser: () => {
    const raw = safeGet(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },
  setUser: (user) => safeSet(USER_KEY, user ? JSON.stringify(user) : null),
  clear: () => {
    safeSet(TOKEN_KEY, null);
    safeSet(USER_KEY, null);
  },
};
