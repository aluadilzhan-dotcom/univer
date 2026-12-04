
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useLanguage, Language } from '../context/LanguageContext';
import { colors } from '../theme';

export default function LanguageSettings({
  onBack,
}: {
  onBack: () => void;
}) {
  const { language, setLanguage, t } = useLanguage();

  const options: {
    code: Language;
    label: string;
  }[] = [
    { code: 'kk', label: 'Қазақша' },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
  ];

  return (
    <View style={styles.container}>
      <Pressable style={styles.back} onPress={onBack}>
        <Feather name="arrow-left" size={23} color={colors.ink} />
        <Text style={styles.title}>{t('changeLanguage')}</Text>
      </Pressable>

      {options.map((item) => (
        <Pressable
          key={item.code}
          style={styles.item}
          onPress={() => setLanguage(item.code)}
        >
          <Text style={styles.label}>{item.label}</Text>

          {language === item.code && (
            <Feather
              name="check-circle"
              size={22}
              color={colors.primary}
            />
          )}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 20,
    paddingTop: 55,
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 25,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: colors.ink,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 19,
    borderRadius: 14,
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    color: colors.ink,
    fontWeight: '600',
  },
});
