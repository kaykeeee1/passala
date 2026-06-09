import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
};

type MockCredential = {
  id: string;
  name: string;
  email: string;
  password: string;
};

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  register: (name: string, email: string, password: string) => Promise<string | null>;
  logout: () => void;
}

const MOCK_USERS: MockCredential[] = [
  { id: 'demo-1', name: 'Maria Silva', email: 'maria@passala.com', password: '123456' },
];

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('passala-user');
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<MockCredential[]>(MOCK_USERS);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('passala-user', JSON.stringify(user));
      return;
    }

    localStorage.removeItem('passala-user');
  }, [user]);

  const login = async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 250));

    const foundUser = users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password);

    if (!foundUser) {
      return 'E-mail ou senha inválidos.';
    }

    setUser({ id: foundUser.id, name: foundUser.name, email: foundUser.email });
    return null;
  };

  const register = async (name: string, email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 250));

    const normalizedEmail = email.trim().toLowerCase();

    if (!name.trim() || !normalizedEmail || !password) {
      return 'Preencha todos os campos para continuar.';
    }

    if (password.length < 6) {
      return 'A senha deve ter pelo menos 6 caracteres.';
    }

    if (users.some((item) => item.email.toLowerCase() === normalizedEmail)) {
      return 'Este e-mail já está cadastrado.';
    }

    const newUser: MockCredential = {
      id: `mock-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    setUsers((current) => [...current, newUser]);
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email });

    return null;
  };

  const logout = () => {
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout }),
    [user, users],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
