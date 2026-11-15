
import React from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import { colors, TOP_PADDING } from '../theme';
import { useUser } from '../context/UserContext';

// Профиль мәзіріндегі бөлімдер
const items: {
  label: string;
  icon: keyof typeof Feather.glyphMap;
}[] = [
  { label: 'Анықтамалар', icon: 'file-text' },
  { label: 'Оқу ақысын төлеу', icon: 'credit-card' },
  { label: 'Кітапхана', icon: 'book-open' },
  { label: 'Тіл: Қазақша', icon: 'globe' },
  { label: 'Хабарландырулар', icon: 'bell' },
];

// Props
type Props = {
  onLogout: () => void;
};

// Аты-жөнінің алғашқы әріптерін алу
const initials = (name: string): string => {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
};

// Profile экраны
export default function Profile({ onLogout }: Props) {
  const { user } = useUser();

  if (!user) {
    return null;
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Тақырып */}
      <Text style={styles.title}>Профиль</Text>

      {/* Қолданушы ақпараты */}
      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {initials(user.name)}
          </Text>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.name}>{user.name}</Text>

          <Text style={styles.meta}>
            {user.faculty} · {user.course} курс
          </Text>

          <Text style={styles.metaSmall}>
            {user.email}
          </Text>
        </View>
      </View>

      {/* Мәзір */}
      <View style={styles.menu}>
        {items.map((item, index) => (
          <Pressable
            key={item.label}
            style={[
              styles.menuItem,
              index < items.length - 1 && styles.menuBorder,
            ]}
          >
            <View style={styles.menuIcon}>
              <Feather
                name={item.icon}
                size={22}
                color={colors.primary}
              />
            </View>

            <Text style={styles.menuLabel}>
              {item.label}
            </Text>

            <Feather
              name="chevron-right"
              size={18}
              color={colors.inactive}
            />
          </Pressable>
        ))}
      </View>

      {/* Аккаунттан шығу */}
      <Pressable
        style={styles.logout}
        onPress={onLogout}
      >
        <Feather
          name="log-out"
          size={18}
          color={colors.danger}
        />

        <Text style={styles.logoutText}>
          Шығу
        </Text>
      </Pressable>
    </ScrollView>
  );
}

// Стильдер
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  content: {
    paddingTop: TOP_PADDING,
    paddingHorizontal: 20,
    paddingBottom: 110,
    gap: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.ink,
  },

  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 20,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  userInfo: {
    flex: 1,
    gap: 4,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
  },

  meta: {
    fontSize: 13,
    color: colors.muted,
  },

  metaSmall: {
    fontSize: 12,
    color: colors.muted,
  },

  menu: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    overflow: 'hidden',
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },

  menuBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },

  logout: {
    height: 52,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#C9D2E6',
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.danger,
  },
});
