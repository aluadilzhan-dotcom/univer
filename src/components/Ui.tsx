import React, { useState } from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../theme';

export function AuthHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.header}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>ALT</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  icon: keyof typeof Feather.glyphMap;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words';
};

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  secure,
  keyboardType,
  autoCapitalize = 'none',
}: FieldProps) {
  const [hidden, setHidden] = useState(!!secure);

  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputBox}>
        <Feather name={icon} size={20} color={colors.inactive} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.inactive}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
        {secure && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Feather name={hidden ? 'eye' : 'eye-off'} size={20} color={colors.inactive} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

export function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function FormMessage({ text, kind }: { text: string; kind: 'error' | 'success' }) {
  if (!text) return null;
  const isError = kind === 'error';
  return (
    <View style={[styles.msg, { backgroundColor: isError ? '#FDECEA' : colors.tint }]}>
      <Text style={{ color: isError ? colors.danger : colors.primary, fontSize: 13, fontWeight: '500' }}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: 8, marginBottom: 8 },
  logo: {
    width: 64, height: 64, borderRadius: 20, backgroundColor: colors.navy,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  logoText: { color: '#fff', fontSize: 22, fontWeight: '700', letterSpacing: 0.5 },
  title: { fontSize: 26, fontWeight: '700', color: colors.ink, textAlign: 'center' },
  subtitle: { fontSize: 14, color: colors.muted, textAlign: 'center', lineHeight: 20 },

  label: { fontSize: 13, fontWeight: '600', color: colors.ink },
  inputBox: {
    flexDirection: 'row', alignItems: 'center', gap: 10, height: 54,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
    borderRadius: 16, paddingHorizontal: 14,
  },
  input: { flex: 1, fontSize: 15, color: colors.ink, height: '100%' },

  button: {
    height: 54, borderRadius: 16, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  msg: { borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14 },
});
