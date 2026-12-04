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

export type User = {
  name: string;
  email: string;
  faculty: string;
  course: number;
  grades: Subject[];
  gpa: number;
  attendance: number;
  credits: number;
  studentCode: string;
  major: string;
  avatarUri: string | null;
};

type Account = User & { password: string };

type Ctx = {
  user: User | null;
  register: (name: string, email: string, password: string) => string | null;
  login: (email: string, password: string) => string | null;
  resetPassword: (email: string, newPassword: string) => string | null;
  logout: () => void;
  updateProfile: (data: Partial<Pick<User,
    'name' | 'email' | 'studentCode' | 'major' | 'course' | 'avatarUri'
  >>) => string | null;
  updatePassword: (oldPassword: string, newPassword: string) => string | null;
};

const UserContext = createContext<Ctx | null>(null);
const normalize = (email: string): string => email.trim().toLowerCase();

export function UserProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [currentEmail, setCurrentEmail] = useState<string | null>(null);

  const register: Ctx['register'] = (name, email, password) => {
    const e = normalize(email);
    if (!name.trim()) return 'Атыңызды енгізіңіз';
    if (!e) return 'Email енгізіңіз';
    if (password.length < 6) return 'Құпиясөз кемінде 6 таңбадан тұруы керек';
    if (accounts.some((a) => a.email === e)) return 'Бұл email бұрын тіркелген';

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
      studentCode: String(Date.now()).slice(-8),
      major: 'Ақпараттық жүйелер',
      avatarUri: null,
    };

    setAccounts((prev) => [...prev, account]);
    setCurrentEmail(e);
    return null;
  };

  const login: Ctx['login'] = (email, password) => {
    const e = normalize(email);
    const account = accounts.find((a) => a.email === e);
    if (!account) return 'Мұндай email табылмады. Алдымен тіркеліңіз';
    if (account.password !== password) return 'Құпиясөз дұрыс емес';
    setCurrentEmail(e);
    return null;
  };

  const resetPassword: Ctx['resetPassword'] = (email, newPassword) => {
    const e = normalize(email);
    if (!accounts.some((a) => a.email === e)) return 'Мұндай email табылмады';
    if (newPassword.length < 6) return 'Жаңа құпиясөз кемінде 6 таңба болуы керек';
    setAccounts((prev) =>
      prev.map((a) => a.email === e ? { ...a, password: newPassword } : a)
    );
    return null;
  };

  const updateProfile: Ctx['updateProfile'] = (data) => {
    if (!currentEmail) return 'Қолданушы табылмады';
    const newEmail = data.email?.trim().toLowerCase();

    if (newEmail && !/\S+@\S+\.\S+/.test(newEmail)) {
      return 'Email дұрыс емес';
    }
    if (newEmail && accounts.some((a) => a.email === newEmail && a.email !== currentEmail)) {
      return 'Бұл email бұрын тіркелген';
    }

    setAccounts((prev) => prev.map((a) =>
      a.email === currentEmail
        ? { ...a, ...data, email: newEmail || a.email }
        : a
    ));
    if (newEmail && newEmail !== currentEmail) setCurrentEmail(newEmail);
    return null;
  };

  const updatePassword: Ctx['updatePassword'] = (oldPassword, newPassword) => {
    const account = accounts.find((a) => a.email === currentEmail);
    if (!account) return 'Аккаунт табылмады';
    if (account.password !== oldPassword) return 'Ескі құпиясөз дұрыс емес';
    if (newPassword.length < 6) return 'Жаңа құпиясөз кемінде 6 таңба болуы керек';
    setAccounts((prev) => prev.map((a) =>
      a.email === currentEmail ? { ...a, password: newPassword } : a
    ));
    return null;
  };

  const logout = () => setCurrentEmail(null);
  const user = accounts.find((a) => a.email === currentEmail) ?? null;

  return (
    <UserContext.Provider value={{
      user, register, login, resetPassword, logout, updateProfile, updatePassword,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser(): Ctx {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used inside UserProvider');
  return context;
}