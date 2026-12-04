import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';

// Авторизация беттері
import OnboardingScreen from './src/screens/OnboardingScreen';
import Login from './src/screens/Login';
import Register from './src/screens/Register';
import ResetPassword from './src/screens/ResetPassword';

// Бұрыннан бар негізгі беттер
import Home from './src/screens/Home';
import Schedule from './src/screens/Schedule';
import Grades from './src/screens/Grades';
import Profile from './src/screens/Profile';
import StudentDetails from './src/screens/StudentDetails';

// Бұрын қосылған беттер
import Notifications from './src/screens/Notifications';
import TodaysClass from './src/screens/TodaysClass';
import StudyMaterials from './src/screens/StudyMaterials';
import Courses from './src/screens/Courses';
import NewsEvents from './src/screens/NewsEvents';

// ЖАҢА 7 БЕТ
import Attendance from './src/screens/Attendance';
import Exams from './src/screens/Exams';
import Library from './src/screens/Library';
import Tuition from './src/screens/Tuition';
import Documents from './src/screens/Documents';
import CampusMap from './src/screens/CampusMap';
import ContactHelp from './src/screens/ContactHelp';

// Төменгі мәзір және контекст
import BottomNav from './src/components/Bottomnav';
import { UserProvider, useUser } from './src/context/UserContext';
import { LanguageProvider, AppText } from './src/context/LanguageContext';
import { colors, TabKey } from './src/theme';

type AuthScreen = 'onboarding' | 'login' | 'register' | 'reset';

type ExtraScreen =
  | 'notifications'
  | 'today'
  | 'materials'
  | 'courses'
  | 'news'
  | 'attendance'
  | 'exams'
  | 'library'
  | 'tuition'
  | 'documents'
  | 'campus'
  | 'help'
  | 'student-details'
  | null;

function Root() {
  const { user, logout } = useUser();

  const [authScreen, setAuthScreen] = useState<AuthScreen>('onboarding');
  const [tab, setTab] = useState<TabKey>('home');
  const [extraScreen, setExtraScreen] = useState<ExtraScreen>(null);

  const openPage = (page: string) => {
    setExtraScreen(page as ExtraScreen);
  };

  const goBack = () => {
    setExtraScreen(null);
  };

  // Авторизация
  if (!user) {
    return (
      <>
        <StatusBar style="dark" />

        {authScreen === 'onboarding' && (
          <OnboardingScreen
            onFinish={() => setAuthScreen('login')}
          />
        )}

        {authScreen === 'login' && (
          <Login
            onGoRegister={() => setAuthScreen('register')}
            onGoReset={() => setAuthScreen('reset')}
          />
        )}

        {authScreen === 'register' && (
          <Register
            onBack={() => setAuthScreen('login')}
          />
        )}

        {authScreen === 'reset' && (
          <ResetPassword
            onBack={() => setAuthScreen('login')}
          />
        )}
      </>
    );
  }

  // Негізгі қосымша
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="dark" />

      {extraScreen === null ? (
        <>
          {tab === 'home' && (
            <Home
              onNavigate={setTab}
              onOpenPage={openPage}
            />
          )}

          {tab === 'schedule' && <Schedule />}

          {tab === 'grades' && <Grades />}

          {tab === 'profile' && (
            <Profile
              onOpenPage={openPage}
              onOpenStudent={() => setExtraScreen('student-details')}
              onLogout={() => {
                logout();
                setAuthScreen('login');
                setTab('home');
                setExtraScreen(null);
              }}
            />
          )}

          <BottomNav
            active={tab}
            onChange={setTab}
          />
        </>
      ) : (
        <View style={{ flex: 1 }}>

          {/* Хабарландырулар */}
          {extraScreen === 'notifications' && (
            <View style={{ flex: 1 }}>
              <Pressable
                style={styles.back}
                onPress={goBack}
              >
                <Feather name="arrow-left" size={23} color="#222" />
                <AppText style={styles.backText}>Артқа</AppText>
              </Pressable>
              <View style={{ flex: 1 }}>
                <Notifications />
              </View>
            </View>
          )}

          {/* Бұрынғы 4 жаңа бет */}
          {extraScreen === 'today' && (
            <TodaysClass onBack={goBack} />
          )}

          {extraScreen === 'materials' && (
            <StudyMaterials onBack={goBack} />
          )}

          {extraScreen === 'courses' && (
            <Courses onBack={goBack} />
          )}

          {extraScreen === 'news' && (
            <NewsEvents onBack={goBack} />
          )}

          {/* Қосылған 7 жаңа бет */}
          {extraScreen === 'attendance' && (
            <Attendance onBack={goBack} />
          )}

          {extraScreen === 'exams' && (
            <Exams onBack={goBack} />
          )}

          {extraScreen === 'library' && (
            <Library onBack={goBack} />
          )}

          {extraScreen === 'tuition' && (
            <Tuition onBack={goBack} />
          )}

          {extraScreen === 'documents' && (
            <Documents onBack={goBack} />
          )}

          {extraScreen === 'campus' && (
            <CampusMap onBack={goBack} />
          )}

          {extraScreen === 'help' && (
            <ContactHelp onBack={goBack} />
          )}

          {extraScreen === 'student-details' && (
            <StudentDetails onBack={goBack} />
          )}

          {/* Белгісіз бет ашылса */}
          {![
            'notifications',
            'today',
            'materials',
            'courses',
            'news',
            'attendance',
            'exams',
            'library',
            'tuition',
            'documents',
            'campus',
            'help',
            'student-details',
          ].includes(extraScreen) && (
            <View style={styles.error}>
              <AppText style={styles.errorText}>
                Бет табылмады
              </AppText>
              <Pressable onPress={goBack}>
                <AppText style={styles.backText}>Басты бетке қайту</AppText>
              </Pressable>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

export default function App() {
  return (
    <UserProvider>
      <LanguageProvider>
        <Root />
      </LanguageProvider>
    </UserProvider>
  );
}

const styles = StyleSheet.create({
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
    backgroundColor: '#F8F7FA',
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8B2072',
  },
  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  errorText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
});
