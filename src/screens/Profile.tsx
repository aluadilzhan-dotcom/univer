import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, TOP_PADDING } from '../theme';
import { useUser } from '../context/UserContext';
import { useLanguage, AppText } from '../context/LanguageContext';

type PageKey = 'documents' | 'tuition' | 'library' | 'notifications';
type Props = {
  onLogout: () => void;
  onOpenPage: (page: PageKey) => void;
  onOpenStudent: () => void;
};

const items: {
  label: string;
  icon: keyof typeof Feather.glyphMap;
  page: PageKey;
}[] = [
  { label: 'Анықтамалар', icon: 'file-text', page: 'documents' },
  { label: 'Оқу ақысын төлеу', icon: 'credit-card', page: 'tuition' },
  { label: 'Кітапхана', icon: 'book-open', page: 'library' },
  { label: 'Хабарландырулар', icon: 'bell', page: 'notifications' },
];

const initials = (name: string) =>
  name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase()).join('');

export default function Profile({ onLogout, onOpenPage, onOpenStudent }: Props) {
  const { user } = useUser();
  const { language, setLanguage, t } = useLanguage();
  if (!user) return null;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <AppText style={styles.title}>{t('Профиль')}</AppText>

      <Pressable style={styles.userCard} onPress={onOpenStudent}>
        {user.avatarUri ? (
          <Image source={{ uri: user.avatarUri }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatar}>
            <AppText style={styles.avatarText}>{initials(user.name)}</AppText>
          </View>
        )}
        <View style={styles.userInfo}>
          <AppText style={styles.name}>{user.name}</AppText>
          <AppText style={styles.meta}>{user.faculty} · {user.course} {t('курс')}</AppText>
          <AppText style={styles.metaSmall}>{user.email}</AppText>
          <AppText style={styles.metaSmall}>ID: {user.studentCode}</AppText>
          <AppText style={styles.tapHint}>{language === 'kk' ? 'Мәліметтерді көру үшін басыңыз' : 'Нажмите, чтобы посмотреть данные'}</AppText>
        </View>
        <Feather name="chevron-right" size={20} color={colors.inactive} />
      </Pressable>

      <View style={styles.menu}>
        {items.map((item, index) => (
          <Pressable key={item.page}
            style={[styles.menuItem, index < items.length - 1 && styles.menuBorder]}
            onPress={() => onOpenPage(item.page)}>
            <View style={styles.menuIcon}>
              <Feather name={item.icon} size={22} color={colors.primary} />
            </View>
            <AppText style={styles.menuLabel}>{t(item.label)}</AppText>
            <Feather name="chevron-right" size={18} color={colors.inactive} />
          </Pressable>
        ))}
      </View>

      <View style={styles.languageCard}>
        <View style={styles.languageHeading}>
          <Feather name="globe" size={20} color={colors.primary} />
          <AppText style={styles.languageTitle}>{t('Тіл')}</AppText>
        </View>
        <View style={styles.languageButtons}>
          {(['kk', 'ru'] as const).map((lang) => (
            <Pressable key={lang} onPress={() => setLanguage(lang)}
              style={[styles.languageButton, language === lang && styles.activeLanguage]}>
              <AppText style={[styles.languageButtonText, language === lang && styles.activeLanguageText]}>
                {lang.toUpperCase()}
              </AppText>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable style={styles.logout} onPress={onLogout}>
        <Feather name="log-out" size={18} color={colors.danger} />
        <AppText style={styles.logoutText}>{t('Шығу')}</AppText>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingTop: TOP_PADDING, paddingHorizontal: 20, paddingBottom: 110, gap: 20 },
  title: { fontSize: 26, fontWeight: '700', color: colors.ink },
  userCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
    borderRadius: 24, padding: 18,
  },
  avatar: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarImage: { width: 64, height: 64, borderRadius: 32 },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '700' },
  userInfo: { flex: 1, gap: 4 },
  name: { fontSize: 18, fontWeight: '700', color: colors.ink },
  meta: { fontSize: 13, color: colors.muted },
  metaSmall: { fontSize: 12, color: colors.muted },
  tapHint: { fontSize: 11, color: colors.primary, marginTop: 3 },
  menu: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 24, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 16, paddingHorizontal: 18 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.ink },
  languageCard: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 20, padding: 18, gap: 16 },
  languageHeading: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  languageTitle: { fontSize: 15, fontWeight: '600', color: colors.ink },
  languageButtons: { flexDirection: 'row', gap: 12 },
  languageButton: { flex: 1, paddingVertical: 11, borderRadius: 10, backgroundColor: '#E6ECFF', alignItems: 'center' },
  activeLanguage: { backgroundColor: colors.primary },
  languageButtonText: { color: colors.ink, fontWeight: '600' },
  activeLanguageText: { color: '#FFFFFF' },
  logout: { height: 52, borderRadius: 16, borderWidth: 1.5, borderColor: '#C9D2E6', backgroundColor: colors.card, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  logoutText: { fontSize: 15, fontWeight: '600', color: colors.danger },
});

