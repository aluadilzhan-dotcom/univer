
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { colors, TOP_PADDING } from '../theme';

type Notification = {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: keyof typeof Feather.glyphMap;
  read: boolean;
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: 'Новое расписание',
    description: 'Расписание занятий на следующую неделю обновлено.',
    time: 'Сегодня, 09:30',
    icon: 'calendar',
    read: false,
  },
  {
    id: 2,
    title: 'Новая оценка',
    description: 'Ваша оценка по предмету обновлена.',
    time: 'Сегодня, 08:15',
    icon: 'award',
    read: false,
  },
  {
    id: 3,
    title: 'Уведомление университета',
    description: 'На этой неделе состоится студенческое мероприятие.',
    time: 'Вчера, 14:20',
    icon: 'bell',
    read: true,
  },
  {
    id: 4,
    title: 'Учебные материалы',
    description: 'Преподаватель добавил новые учебные материалы.',
    time: '12 ноября, 11:00',
    icon: 'book-open',
    read: true,
  },
  {
    id: 5,
    title: 'Напоминание',
    description: 'Не забудьте проверить своё расписание.',
    time: '11 ноября, 16:40',
    icon: 'clock',
    read: true,
  },
];

export default function Notifications() {
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, read: true }
          : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        read: true,
      }))
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Уведомления</Text>
          <Text style={styles.subtitle}>
            Все важные новости университета
          </Text>
        </View>

        <View style={styles.bell}>
          <Feather
            name="bell"
            size={23}
            color={colors.primary}
          />
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryIcon}>
          <Feather
            name="mail"
            size={22}
            color={colors.primary}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.summaryTitle}>
            Непрочитанные сообщения
          </Text>
          <Text style={styles.summaryDescription}>
            У вас {unreadCount} новых уведомлений
          </Text>
        </View>

        <Text style={styles.count}>{unreadCount}</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Последние уведомления
        </Text>

        <Pressable onPress={markAllAsRead}>
          <Text style={styles.readAll}>
            Прочитать все
          </Text>
        </Pressable>
      </View>

      {notifications.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => markAsRead(item.id)}
          style={[
            styles.notification,
            !item.read && styles.unreadNotification,
          ]}
        >
          <View style={styles.notificationIcon}>
            <Feather
              name={item.icon}
              size={22}
              color={colors.primary}
            />
          </View>

          <View style={styles.notificationInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.notificationTitle}>
                {item.title}
              </Text>

              {!item.read && (
                <View style={styles.unreadDot} />
              )}
            </View>

            <Text style={styles.description}>
              {item.description}
            </Text>

            <Text style={styles.time}>
              {item.time}
            </Text>
          </View>
        </Pressable>
      ))}

      {notifications.length === 0 && (
        <View style={styles.empty}>
          <Feather
            name="bell-off"
            size={40}
            color={colors.muted}
          />
          <Text style={styles.emptyText}>
            Нет уведомлений
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  content: {
    paddingTop: TOP_PADDING,
    paddingHorizontal: 20,
    paddingBottom: 120,
    gap: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.ink,
  },

  subtitle: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 6,
  },

  bell: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.tint,
    justifyContent: 'center',
    alignItems: 'center',
  },

  badge: {
    position: 'absolute',
    right: -4,
    top: -4,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },

  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 17,
    backgroundColor: colors.tint,
    borderRadius: 20,
  },

  summaryIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },

  summaryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },

  summaryDescription: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 4,
  },

  count: {
    fontSize: 23,
    fontWeight: '700',
    color: colors.primary,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
  },

  readAll: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },

  notification: {
    flexDirection: 'row',
    gap: 13,
    padding: 16,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },

  unreadNotification: {
    borderColor: colors.primary,
    backgroundColor: colors.tint,
  },

  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.tint,
    justifyContent: 'center',
    alignItems: 'center',
  },

  notificationInfo: {
    flex: 1,
    gap: 7,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  notificationTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
    flex: 1,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },

  description: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.muted,
  },

  time: {
    fontSize: 11,
    color: colors.muted,
  },

  empty: {
    alignItems: 'center',
    padding: 40,
    gap: 12,
  },

  emptyText: {
    color: colors.muted,
    fontSize: 14,
  },
});
