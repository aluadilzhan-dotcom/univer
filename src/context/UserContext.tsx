
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';

import {
  FACULTIES,
  Subject,
  calcGpa,
  generateGrades,
  rand,
  randomAttendance,
  totalCredits,
} from '../Data';

// Қолданушы туралы ақпарат
export type User = {
  name: string;
  email: string;
  faculty: string;
  course: number;
  grades: Subject[];
  gpa: number;
  attendance: number;
  credits: number;
};

// Тіркелген аккаунт
type Account = User & {
  password: string;
};

// Контекст функциялары
type Ctx = {
  user: User | null;
  register: (
    name: string,
    email: string,
    password: string
  ) => string | null;
  login: (
    email: string,
    password: string
  ) => string | null;
  resetPassword: (
    email: string,
    newPassword: string
  ) => string | null;
  logout: () => void;
};

// Контекст құру
const UserContext = createContext<Ctx | null>(null);

// Email тексеру
const normalize = (email: string): string => {
  return email.trim().toLowerCase();
};

// Provider
export function UserProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [currentEmail, setCurrentEmail] = useState<string | null>(null);

  // Тіркелу
  const register: Ctx['register'] = (name, email, password) => {
    const e = normalize(email);

    if (!name.trim()) {
      return 'Атыңызды енгізіңіз';
    }

    if (!e) {
      return 'Email енгізіңіз';
    }

    if (password.length < 6) {
      return 'Құпиясөз кемінде 6 таңбадан тұруы керек';
    }

    if (accounts.some((a) => a.email === e)) {
      return 'Бұл email бұрын тіркелген';
    }

    const grades = generateGrades();

    const account: Account = {
      name: name.trim(),
      email: e,
      password,
      faculty: FACULTIES[rand(0, FACULTIES.length - 1)],
      course: rand(1, 4),
      grades,
      gpa: calcGpa(grades),
      attendance: randomAttendance(),
      credits: totalCredits(grades),
    };

    setAccounts((prev) => [...prev, account]);
    setCurrentEmail(e);

    return null;
  };

  // Кіру
  const login: Ctx['login'] = (email, password) => {
    const e = normalize(email);

    const account = accounts.find((a) => a.email === e);

    if (!account) {
      return 'Мұндай email табылмады. Алдымен тіркеліңіз';
    }

    if (account.password !== password) {
      return 'Құпиясөз дұрыс емес';
    }

    setCurrentEmail(e);

    return null;
  };

  // Құпиясөзді өзгерту
  const resetPassword: Ctx['resetPassword'] = (
    email,
    newPassword
  ) => {
    const e = normalize(email);

    if (!accounts.some((a) => a.email === e)) {
      return 'Мұндай email табылмады';
    }

    if (newPassword.length < 6) {
      return 'Жаңа құпиясөз кемінде 6 таңба болуы керек';
    }

    setAccounts((prev) =>
      prev.map((a) =>
        a.email === e
          ? { ...a, password: newPassword }
          : a
      )
    );

    return null;
  };

  // Аккаунттан шығу
  const logout = () => {
    setCurrentEmail(null);
  };

  // Қазіргі қолданушы
  const user =
    accounts.find((a) => a.email === currentEmail) ?? null;

  return (
    <UserContext.Provider
      value={{
        user,
        register,
        login,
        resetPassword,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

// Контекстті қолдану
export function useUser(): Ctx {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      'useUser must be used inside UserProvider'
    );
  }

  return context;
}
