import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { jwtDecode } from "jwt-decode";
import { login as loginService, register as registerService } from "../services/authService";
import type { AuthUser, JwtPayload, LoginRequest, RegisterRequest } from "../types/Auth";

interface AuthContextData {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  signIn: (data: LoginRequest) => Promise<void>;
  signUp: (data: RegisterRequest) => Promise<void>;
  signOut: () => void;
}

const TOKEN_STORAGE_KEY = "token";

function parseStoredSession(): { token: string | null; user: AuthUser | null } {
  const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (!storedToken) {
    return { token: null, user: null };
  }

  try {
    const decoded = jwtDecode<JwtPayload>(storedToken);
    const isExpired = decoded.exp * 1000 <= Date.now();

    if (isExpired || !decoded.sub || !decoded.userId) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      return { token: null, user: null };
    }

    return {
      token: storedToken,
      user: {
        userId: decoded.userId,
        email: decoded.sub,
        role: decoded.role,
      },
    };
  } catch {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    return { token: null, user: null };
  }
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<{ token: string | null; user: AuthUser | null }>(
    () => parseStoredSession()
  );

  async function signIn(data: LoginRequest) {
    const response = await loginService(data);
    const decoded = jwtDecode<JwtPayload>(response.token);

    localStorage.setItem(TOKEN_STORAGE_KEY, response.token);
    setSession({
      token: response.token,
      user: {
        userId: decoded.userId,
        email: decoded.sub,
        role: decoded.role,
      },
    });
  }

  async function signUp(data: RegisterRequest) {
    await registerService(data);
  }

  function signOut() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setSession({ token: null, user: null });
  }

  return (
    <AuthContext.Provider
      value={{
        user: session.user,
        token: session.token,
        isAuthenticated: Boolean(session.user && session.token),
        isAdmin: session.user?.role === "ROLE_ADMIN",
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextData {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser utilizado dentro de um AuthProvider.");
  }
  return context;
}
