import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "@mantine/hooks";
import type { AuthSession, User } from "../../types";

interface AuthContextValue {
  auth: AuthSession | null;
  isAdmin: boolean;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useLocalStorage<AuthSession | null>({
    key: "user",
    defaultValue: null,
    getInitialValueInEffect: false,
  });

  const login = useCallback(
    (user: User) => setAuth({ userId: user.id, role: user.role }),
    [setAuth]
  );

  const logout = useCallback(() => setAuth(null), [setAuth]);

  const value = useMemo(
    () => ({ auth, isAdmin: auth?.role === "admin", login, logout }),
    [auth, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
