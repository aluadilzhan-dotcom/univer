
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, TabKey } from '../theme';

const tabs: {
  key: TabKey;
  label: string;
  icon: keyof typeof Feather.glyphMap;
}[] = [
  { key: 'home', label: 'Басты бет', icon: 'home' },
  { key: 'schedule', label: 'Кесте', icon: 'calendar' },
  { key: 'grades', label: 'Бағалар', icon: 'book' },
  { key: 'profile', label: 'Профиль', icon: 'user' },
];

type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

export default function BottomNav({ active, onChange }: Props) {
  return (
    <View style={styles.bar}>
      {tabs.map((item) => {
        const selected = item.key === active;
        const color = selected ? colors.primary : colors.inactive;

        return (
          <Pressable
            key={item.key}
            style={styles.item}
            onPress={() => onChange(item.key)}
          >
            <Feather name={item.icon} size={23} color={color} />
            <Text style={[styles.label, { color }]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 84,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 20,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
  },
});
