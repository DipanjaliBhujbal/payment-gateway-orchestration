import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const TOKEN_KEY = "payment_platform_token";
const USER_KEY = "payment_platform_user";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem(TOKEN_KEY)
  );

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem(USER_KEY);

    try {
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const login = (loginToken, loginUser) => {
    localStorage.setItem(TOKEN_KEY, loginToken);
    localStorage.setItem(USER_KEY, JSON.stringify(loginUser));

    setToken(loginToken);
    setUser(loginUser);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);

    if (!storedToken) {
      setToken(null);
      setUser(null);
    }
  }, []);

  const isAuthenticated = Boolean(token);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}